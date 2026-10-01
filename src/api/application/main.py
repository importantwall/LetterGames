from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from application.config import get_cors_origins
from application.routes import health, user

app = FastAPI(title="Letter Games API")

cors_origins = get_cors_origins()
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials="*" not in cors_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(user.router)


@app.get("/", include_in_schema=False)
def root():
    return {
        "service": "Letter Games API",
        "status": "ok",
        "docs": "/docs",
    }


# Mantém compatibilidade com o comando local e os testes existentes.
app_api = app
