from datetime import datetime, timedelta, timezone
from typing import Annotated

import jwt
from fastapi import Depends, HTTPException, Security, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jwt.exceptions import InvalidTokenError
from pwdlib import PasswordHash

from application.config import get_access_token_expire_minutes, get_jwt_secret_key
from application.database import get_db
from application.schemas import UsuarioNoBanco


ALGORITHM = "HS256"
password_hash = PasswordHash.recommended()
dummy_password_hash = password_hash.hash("senha-usada-somente-contra-timing-attacks")
bearer_scheme = HTTPBearer(auto_error=False)


def criar_hash_senha(senha: str) -> str:
    return password_hash.hash(senha)


def verificar_senha(senha: str, senha_hash: str) -> bool:
    return password_hash.verify(senha, senha_hash)


def verificar_senha_dummy(senha: str) -> None:
    password_hash.verify(senha, dummy_password_hash)


def criar_token_acesso(usuario_id: int) -> tuple[str, int]:
    expire_minutes = get_access_token_expire_minutes()
    now = datetime.now(timezone.utc)
    payload = {
        "sub": str(usuario_id),
        "type": "access",
        "iat": now,
        "exp": now + timedelta(minutes=expire_minutes),
    }
    token = jwt.encode(payload, get_jwt_secret_key(), algorithm=ALGORITHM)
    return token, expire_minutes * 60


def _credenciais_invalidas() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Não foi possível validar as credenciais.",
        headers={"WWW-Authenticate": "Bearer"},
    )


def _usuario_da_linha(row) -> UsuarioNoBanco:
    return UsuarioNoBanco(
        id=row[0],
        nome=row[1],
        email=row[2],
        senha_hash=row[3],
        ativo=bool(row[4]),
        criado_em=row[5],
        atualizado_em=row[6],
    )


def obter_usuario_atual(
    credentials: Annotated[
        HTTPAuthorizationCredentials | None,
        Security(bearer_scheme),
    ],
    connection=Depends(get_db),
) -> UsuarioNoBanco:
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise _credenciais_invalidas()

    try:
        payload = jwt.decode(
            credentials.credentials,
            get_jwt_secret_key(),
            algorithms=[ALGORITHM],
        )
        if payload.get("type") != "access":
            raise _credenciais_invalidas()
        usuario_id = int(payload["sub"])
    except (InvalidTokenError, KeyError, TypeError, ValueError):
        raise _credenciais_invalidas()

    cursor = connection.cursor()
    try:
        cursor.execute(
            """
            SELECT Id, Nome, Email, SenhaHash, Ativo, CriadoEm, AtualizadoEm
            FROM dbo.LG_Usuarios
            WHERE Id = ?
            """,
            (usuario_id,),
        )
        row = cursor.fetchone()
    finally:
        cursor.close()

    if row is None or not bool(row[4]):
        raise _credenciais_invalidas()
    return _usuario_da_linha(row)
