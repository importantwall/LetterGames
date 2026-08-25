import os


def get_database_connection_string() -> str:
    connection_string = os.getenv("DATABASE_CONNECTION_STRING")
    if not connection_string:
        raise RuntimeError(
            "A variável de ambiente DATABASE_CONNECTION_STRING não foi configurada."
        )
    return connection_string


def get_jwt_secret_key() -> str:
    secret_key = os.getenv("JWT_SECRET_KEY")
    if not secret_key or len(secret_key) < 32:
        raise RuntimeError(
            "JWT_SECRET_KEY deve ser configurada com pelo menos 32 caracteres."
        )
    return secret_key


def get_access_token_expire_minutes() -> int:
    raw_value = os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30")
    try:
        value = int(raw_value)
    except ValueError as exc:
        raise RuntimeError(
            "ACCESS_TOKEN_EXPIRE_MINUTES deve ser um número inteiro."
        ) from exc

    if value <= 0:
        raise RuntimeError("ACCESS_TOKEN_EXPIRE_MINUTES deve ser maior que zero.")
    return value


def get_cors_origins() -> list[str]:
    raw_value = os.getenv("CORS_ORIGINS", "*")
    origins = [origin.strip() for origin in raw_value.split(",") if origin.strip()]
    return origins or ["*"]
