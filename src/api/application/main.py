from fastapi import FastAPI
from application.routes import health, user #adicione as rotas conforme necessário

app_api = FastAPI()

# registrando as rotas
app_api.include_router(health.router)
app_api.include_router(user.router)
