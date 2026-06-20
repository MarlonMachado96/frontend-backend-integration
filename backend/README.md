# API Backend — Orbital Control

API Node.js autocontida dentro do monorepo `satelitep2/backend/`.

## Recursos

| Recurso | Banco | Rotas | Auth |
|---------|-------|-------|------|
| Autenticacao | - | `/api/auth` | Publico |
| Usuarios | PostgreSQL | `/api/users` | JWT + admin |
| Satelites | MongoDB | `/api/satellites` | JWT |
| Carros | MongoDB | `/api/cars` | JWT |
| Motos | MongoDB | `/api/motorcycles` | JWT |
| Marcas de roupa | MongoDB | `/api/clothing-brands` | JWT |

## Estrutura

```
backend/
├── src/
│   ├── config/       # postgres, mongo, swagger, seed
│   ├── controllers/
│   ├── data/         # satelliteSeed.js
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   └── validators/
├── tests/
├── Dockerfile
├── package.json
└── .env.example
```

## Execucao

A API **nao roda isolada** em producao — use o `docker-compose.yml` na raiz do projeto:

```powershell
# Na pasta satelitep2 (raiz)
docker compose up --build -d
```

Swagger: http://localhost:3000/api-docs

## Seed automatico

Na inicializacao, 12 satelites sao sincronizados por categoria (Comunicacao, Navegacao, etc.).

## Testes

```powershell
docker compose --profile test up --build --abort-on-container-exit test
```

## Desenvolvimento local da API (opcional)

```bash
cd backend
npm install
cp .env.example .env
# Ajuste POSTGRES_HOST e MONGO_URI para localhost se rodar DBs localmente
npm test
```
