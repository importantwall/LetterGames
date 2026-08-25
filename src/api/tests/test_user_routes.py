from datetime import datetime, timezone

import jwt
import pytest
from fastapi.testclient import TestClient

from application.database import get_db
from application.main import app_api


class FakeCursor:
    def __init__(self, connection):
        self.connection = connection
        self.result = None
        self.rowcount = -1
        self.closed = False

    def execute(self, query, parameters=()):
        normalized_query = " ".join(query.split()).upper()
        self.result = None
        self.rowcount = -1

        if normalized_query.startswith("SELECT 1"):
            email = parameters[0]
            self.result = (1,) if email in self.connection.users_by_email else None
            return self

        if normalized_query.startswith("INSERT INTO"):
            nome, email, senha_hash = parameters
            user_id = self.connection.next_id
            self.connection.next_id += 1
            user = {
                "id": user_id,
                "nome": nome,
                "email": email,
                "senha_hash": senha_hash,
                "ativo": True,
                "criado_em": datetime.now(timezone.utc),
                "atualizado_em": None,
            }
            self.connection.users_by_email[email] = user
            self.result = self._row(user)
            self.rowcount = 1
            return self

        if normalized_query.startswith("SELECT ID") and "WHERE EMAIL = ?" in normalized_query:
            self.result = self._optional_row(
                self.connection.users_by_email.get(parameters[0])
            )
            return self

        if normalized_query.startswith("SELECT ID") and "WHERE ID = ?" in normalized_query:
            user_id = parameters[0]
            user = next(
                (
                    item
                    for item in self.connection.users_by_email.values()
                    if item["id"] == user_id
                ),
                None,
            )
            self.result = self._optional_row(user)
            return self

        if normalized_query.startswith("UPDATE"):
            senha_hash, user_id = parameters
            user = next(
                (
                    item
                    for item in self.connection.users_by_email.values()
                    if item["id"] == user_id and item["ativo"]
                ),
                None,
            )
            if user is not None:
                user["senha_hash"] = senha_hash
                user["atualizado_em"] = datetime.now(timezone.utc)
                self.rowcount = 1
            else:
                self.rowcount = 0
            return self

        raise AssertionError(f"Consulta não simulada: {normalized_query}")

    def fetchone(self):
        return self.result

    def close(self):
        self.closed = True

    @staticmethod
    def _row(user):
        return (
            user["id"],
            user["nome"],
            user["email"],
            user["senha_hash"],
            user["ativo"],
            user["criado_em"],
            user["atualizado_em"],
        )

    def _optional_row(self, user):
        return self._row(user) if user is not None else None


class FakeConnection:
    def __init__(self):
        self.users_by_email = {}
        self.next_id = 1
        self.commits = 0
        self.rollbacks = 0

    def cursor(self):
        return FakeCursor(self)

    def commit(self):
        self.commits += 1

    def rollback(self):
        self.rollbacks += 1


@pytest.fixture
def api(monkeypatch):
    connection = FakeConnection()

    def override_get_db():
        yield connection

    monkeypatch.setenv(
        "JWT_SECRET_KEY",
        "chave-de-testes-com-mais-de-trinta-e-dois-caracteres",
    )
    monkeypatch.setenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30")
    app_api.dependency_overrides[get_db] = override_get_db

    with TestClient(app_api) as client:
        yield client, connection

    app_api.dependency_overrides.clear()


def _criar_usuario(client):
    return client.post(
        "/user",
        json={
            "nome": "  Maria Silva  ",
            "email": "Maria@Example.com",
            "senha": "Senha123",
        },
    )


def test_raiz_informa_status_e_documentacao(api):
    client, _ = api

    response = client.get("/")

    assert response.status_code == 200
    assert response.json() == {
        "service": "Letter Games API",
        "status": "ok",
        "docs": "/docs",
    }


def test_criar_usuario_normaliza_dados_e_nao_expoe_hash(api):
    client, connection = api

    response = _criar_usuario(client)

    assert response.status_code == 201
    assert response.json()["nome"] == "Maria Silva"
    assert response.json()["email"] == "maria@example.com"
    assert "senha" not in response.json()
    assert "senha_hash" not in response.json()
    assert connection.commits == 1
    assert connection.users_by_email["maria@example.com"]["senha_hash"].startswith(
        "$argon2"
    )


def test_criar_usuario_rejeita_email_duplicado(api):
    client, _ = api
    assert _criar_usuario(client).status_code == 201

    response = _criar_usuario(client)

    assert response.status_code == 409


def test_criar_usuario_rejeita_senha_fraca(api):
    client, _ = api

    response = client.post(
        "/user",
        json={"nome": "Maria", "email": "maria@example.com", "senha": "abcdefgh"},
    )

    assert response.status_code == 422


def test_login_emite_token_jwt_para_credenciais_validas(api):
    client, _ = api
    _criar_usuario(client)

    response = client.post(
        "/user/login",
        json={"email": "MARIA@example.com", "senha": "Senha123"},
    )

    assert response.status_code == 200
    body = response.json()
    assert body["token_type"] == "bearer"
    assert body["expires_in"] == 1800
    assert "senha_hash" not in body["usuario"]
    payload = jwt.decode(
        body["access_token"],
        "chave-de-testes-com-mais-de-trinta-e-dois-caracteres",
        algorithms=["HS256"],
    )
    assert payload["sub"] == "1"


@pytest.mark.parametrize(
    "email, senha",
    [
        ("maria@example.com", "SenhaErrada123"),
        ("ninguem@example.com", "SenhaErrada123"),
    ],
)
def test_login_rejeita_credenciais_invalidas(api, email, senha):
    client, _ = api
    _criar_usuario(client)

    response = client.post("/user/login", json={"email": email, "senha": senha})

    assert response.status_code == 401
    assert response.json() == {"detail": "E-mail ou senha inválidos."}


def test_alterar_senha_exige_token_e_senha_atual(api):
    client, _ = api
    _criar_usuario(client)
    login = client.post(
        "/user/login",
        json={"email": "maria@example.com", "senha": "Senha123"},
    )
    token = login.json()["access_token"]

    sem_token = client.patch(
        "/user/password",
        json={"senha_atual": "Senha123", "nova_senha": "NovaSenha456"},
    )
    senha_errada = client.patch(
        "/user/password",
        headers={"Authorization": f"Bearer {token}"},
        json={"senha_atual": "Errada123", "nova_senha": "NovaSenha456"},
    )
    sucesso = client.patch(
        "/user/password",
        headers={"Authorization": f"Bearer {token}"},
        json={"senha_atual": "Senha123", "nova_senha": "NovaSenha456"},
    )

    assert sem_token.status_code == 401
    assert senha_errada.status_code == 400
    assert sucesso.status_code == 200
    assert sucesso.json() == {"mensagem": "Senha alterada com sucesso."}
    assert client.post(
        "/user/login",
        json={"email": "maria@example.com", "senha": "NovaSenha456"},
    ).status_code == 200
