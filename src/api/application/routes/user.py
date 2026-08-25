from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status

from application.database import get_db
from application.schemas import (
    AlteracaoSenha,
    LoginEntrada,
    MensagemResposta,
    TokenResposta,
    UsuarioCriacao,
    UsuarioNoBanco,
    UsuarioResposta,
)
from application.security import (
    criar_hash_senha,
    criar_token_acesso,
    obter_usuario_atual,
    verificar_senha,
    verificar_senha_dummy,
)

router = APIRouter(
    prefix="/user",
    tags=["User"],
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


def _erro_email_duplicado(exc: Exception) -> bool:
    error_text = str(exc).lower()
    return any(
        marker in error_text
        for marker in ("uq_usuarios_email", "duplicate", "duplicada", "2601", "2627")
    )


@router.post(
    "",
    response_model=UsuarioResposta,
    status_code=status.HTTP_201_CREATED,
    summary="Criar usuário",
)
def criar_usuario(payload: UsuarioCriacao, connection=Depends(get_db)):
    cursor = connection.cursor()
    try:
        cursor.execute(
            "SELECT 1 FROM dbo.LG_Usuarios WHERE Email = ?",
            (str(payload.email),),
        )
        if cursor.fetchone() is not None:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Já existe um usuário com este e-mail.",
            )

        cursor.execute(
            """
            INSERT INTO dbo.LG_Usuarios (Nome, Email, SenhaHash, Ativo)
            OUTPUT
                INSERTED.Id,
                INSERTED.Nome,
                INSERTED.Email,
                INSERTED.SenhaHash,
                INSERTED.Ativo,
                INSERTED.CriadoEm,
                INSERTED.AtualizadoEm
            VALUES (?, ?, ?, 1)
            """,
            (payload.nome, str(payload.email), criar_hash_senha(payload.senha)),
        )
        usuario = _usuario_da_linha(cursor.fetchone())
        connection.commit()
        return usuario
    except HTTPException:
        raise
    except Exception as exc:
        connection.rollback()
        if _erro_email_duplicado(exc):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Já existe um usuário com este e-mail.",
            ) from exc
        raise
    finally:
        cursor.close()


@router.post(
    "/login",
    response_model=TokenResposta,
    summary="Autenticar usuário",
    responses={status.HTTP_401_UNAUTHORIZED: {"description": "Credenciais inválidas"}},
)
def login(payload: LoginEntrada, connection=Depends(get_db)):
    cursor = connection.cursor()
    try:
        cursor.execute(
            """
            SELECT Id, Nome, Email, SenhaHash, Ativo, CriadoEm, AtualizadoEm
            FROM dbo.LG_Usuarios
            WHERE Email = ?
            """,
            (str(payload.email),),
        )
        row = cursor.fetchone()
    finally:
        cursor.close()

    if row is None:
        verificar_senha_dummy(payload.senha)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="E-mail ou senha inválidos.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    usuario = _usuario_da_linha(row)
    senha_valida = verificar_senha(payload.senha, usuario.senha_hash)
    if not usuario.ativo or not senha_valida:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="E-mail ou senha inválidos.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token, expires_in = criar_token_acesso(usuario.id)
    return TokenResposta(
        access_token=token,
        expires_in=expires_in,
        usuario=usuario,
    )


@router.patch(
    "/password",
    response_model=MensagemResposta,
    summary="Alterar senha do usuário autenticado",
)
def alterar_senha(
    payload: AlteracaoSenha,
    usuario_atual: Annotated[UsuarioNoBanco, Depends(obter_usuario_atual)],
    connection=Depends(get_db),
):
    if not verificar_senha(payload.senha_atual, usuario_atual.senha_hash):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A senha atual está incorreta.",
        )
    if verificar_senha(payload.nova_senha, usuario_atual.senha_hash):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A nova senha deve ser diferente da senha atual.",
        )

    cursor = connection.cursor()
    try:
        cursor.execute(
            """
            UPDATE dbo.LG_Usuarios
            SET SenhaHash = ?, AtualizadoEm = SYSUTCDATETIME()
            WHERE Id = ? AND Ativo = 1
            """,
            (criar_hash_senha(payload.nova_senha), usuario_atual.id),
        )
        if cursor.rowcount != 1:
            connection.rollback()
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Usuário ativo não encontrado.",
            )
        connection.commit()
    except HTTPException:
        raise
    except Exception:
        connection.rollback()
        raise
    finally:
        cursor.close()

    return MensagemResposta(mensagem="Senha alterada com sucesso.")
