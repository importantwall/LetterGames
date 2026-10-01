# Letter Games API

## Desenvolvimento local

Na raiz do repositório:

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r src/api/requirements-dev.txt
uvicorn application.main:app --reload --app-dir src/api --env-file src/api/.env.local
```

A documentação interativa ficará disponível em `http://127.0.0.1:8000/docs`.

## Deploy na Vercel

Ao importar este repositório na Vercel, configure:

- **Root Directory:** `src/api`
- **Framework Preset:** FastAPI, ou deixe a detecção automática
- **Build Command:** vazio
- **Output Directory:** vazio

Cadastre estas variáveis em **Settings > Environment Variables** para Production
e Preview:

- `DATABASE_CONNECTION_STRING`
- `JWT_SECRET_KEY`
- `ACCESS_TOKEN_EXPIRE_MINUTES`
- `CORS_ORIGINS`

O arquivo `index.py` exporta a instância ASGI `app` reconhecida pela Vercel. A versão
do Python está fixada em 3.12 e `requirements.txt` contém apenas dependências de
produção.

Também é possível fazer o deploy pelo terminal a partir da pasta da API:

```powershell
cd src/api
vercel link
vercel env add DATABASE_CONNECTION_STRING production --sensitive
vercel env add JWT_SECRET_KEY production --sensitive
vercel env add ACCESS_TOKEN_EXPIRE_MINUTES production
vercel env add CORS_ORIGINS production
vercel --prod
```

Repita o cadastro para o ambiente `preview` caso use Preview Deployments.
