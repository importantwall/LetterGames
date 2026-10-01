from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


def _validar_senha_forte(value: str) -> str:
    if not any(character.isalpha() for character in value):
        raise ValueError("A senha deve conter ao menos uma letra.")
    if not any(character.isdigit() for character in value):
        raise ValueError("A senha deve conter ao menos um número.")
    return value


class UsuarioBase(BaseModel):
    nome: str = Field(min_length=1, max_length=150)
    email: EmailStr = Field(max_length=254)

    @field_validator("nome")
    @classmethod
    def normalizar_nome(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("O nome não pode conter somente espaços.")
        return value

    @field_validator("email")
    @classmethod
    def normalizar_email(cls, value: EmailStr) -> str:
        return str(value).strip().lower()


class UsuarioCriacao(UsuarioBase):
    senha: str = Field(min_length=8, max_length=128)

    @field_validator("senha")
    @classmethod
    def validar_senha(cls, value: str) -> str:
        return _validar_senha_forte(value)


class UsuarioResposta(UsuarioBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    ativo: bool
    criado_em: datetime
    atualizado_em: datetime | None = None


class UsuarioNoBanco(UsuarioResposta):
    senha_hash: str


class LoginEntrada(BaseModel):
    email: EmailStr = Field(max_length=254)
    senha: str = Field(min_length=1, max_length=128)

    @field_validator("email")
    @classmethod
    def normalizar_email(cls, value: EmailStr) -> str:
        return str(value).strip().lower()


class TokenResposta(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int
    usuario: UsuarioResposta


class AlteracaoSenha(BaseModel):
    senha_atual: str = Field(min_length=1, max_length=128)
    nova_senha: str = Field(min_length=8, max_length=128)

    @field_validator("nova_senha")
    @classmethod
    def validar_nova_senha(cls, value: str) -> str:
        return _validar_senha_forte(value)


class MensagemResposta(BaseModel):
    mensagem: str
