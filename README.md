# Orbital Control — Rastreamento de Satélites

**Projeto monorepo autocontido** — frontend, backend e bancos de dados em um único repositório. Não depende de pastas externas.

```
satelitep2/          ← tudo fica aqui
├── backend/         ← API Node.js completa
├── src/             ← Frontend React
├── docker-compose.yml
└── .env.example
```

---

## Índice

1. [O que este projeto contém](#1-o-que-este-projeto-contém)
2. [Pré-requisitos](#2-pré-requisitos)
3. [Estrutura de pastas](#3-estrutura-de-pastas)
4. [Passo a passo — Windows](#4-passo-a-passo--windows)
5. [Passo a passo — Linux / Mac](#5-passo-a-passo--linux--mac)
6. [Criar usuário administrador](#6-criar-usuário-administrador)
7. [Acessar e testar a aplicação](#7-acessar-e-testar-a-aplicação)
8. [Parar, reiniciar e remover](#8-parar-reiniciar-e-remover)
9. [Variáveis de ambiente](#9-variáveis-de-ambiente)
10. [Solução de problemas](#10-solução-de-problemas)
11. [Desenvolvimento local (opcional)](#11-desenvolvimento-local-opcional)

---

## 1. O que este projeto contém

| Componente | Tecnologia | Porta no PC |
|------------|------------|-------------|
| Frontend   | React + Vite + Tailwind + Nginx | **8080** |
| API        | Node.js + Express + JWT         | **3000** |
| Banco SQL  | PostgreSQL (usuários)           | interna* |
| Banco NoSQL| MongoDB (satélites)             | interna* |

\* PostgreSQL e MongoDB **não expõem portas no seu computador**. Eles ficam apenas na rede interna do Docker e são acessados pela API.

**Funcionalidades:**
- Login com JWT
- CRUD de satélites por categoria (Comunicação, Navegação, Observação da Terra, Ciência, Militar)
- CRUD de usuários (somente administradores)
- 12 satélites pré-cadastrados automaticamente na primeira execução

---

## 2. Pré-requisitos

Antes de começar, verifique:

- [ ] **Docker Desktop** instalado → [https://www.docker.com/products/docker-desktop/](https://www.docker.com/products/docker-desktop/)
- [ ] Docker Desktop **aberto e rodando** (ícone da baleia na bandeja do sistema)
- [ ] Pasta do projeto **completa**, incluindo a subpasta `backend/`

### Como confirmar que o Docker está funcionando

Abra o terminal e execute:

```powershell
docker --version
docker compose version
```

Se ambos retornarem a versão, está pronto.

---

## 3. Estrutura de pastas

```
satelitep2/                    ← RAIZ DO PROJETO (tudo aqui)
├── backend/                   ← API COMPLETA (obrigatório)
│   ├── src/
│   │   ├── config/            # postgres, mongo, swagger, seed
│   │   ├── controllers/       # auth, users, satellites, crud
│   │   ├── data/              # satelliteSeed.js (12 satélites)
│   │   ├── middlewares/       # JWT, validação, erros
│   │   ├── models/            # User, Satellite, Car, etc.
│   │   ├── routes/            # /api/auth, /api/satellites, etc.
│   │   └── validators/
│   ├── tests/                 # Testes de integração
│   ├── Dockerfile
│   ├── Dockerfile.test
│   └── package.json
├── public/images/             # Imagens da interface
├── scripts/                   # Scripts de inicialização rápida
│   ├── start.ps1              # Windows PowerShell
│   ├── start.bat              # Windows CMD
│   └── start.sh               # Linux/Mac
├── src/                       # Frontend React
├── Dockerfile                 # Build frontend (Nginx)
├── docker-compose.yml         # Orquestra TUDO
├── .env.example
└── README.md
```

### Checklist antes de rodar

- [ ] Pasta `backend/` existe com `backend/Dockerfile`
- [ ] Pasta `backend/src/` existe com `server.js` e `app.js`
- [ ] Docker Desktop está aberto e rodando
- [ ] Arquivo `.env` criado a partir de `.env.example`

> **Não é necessário** ter outro projeto, pasta `satelite t2` ou instalar Node/npm para rodar com Docker.

---

## 4. Passo a passo — Windows

Siga cada etapa na ordem. Use o **PowerShell** ou o **Terminal do VS Code**.

### Passo 1 — Abrir a pasta do projeto

```powershell
cd "C:\caminho\para\satelitep2"
```

Exemplo real:

```powershell
cd "C:\Users\Marlon Machado\Downloads\satelitep2"
```

### Passo 2 — Criar o arquivo de configuração `.env`

**Opção A — Manual (PowerShell):**

```powershell
Copy-Item .env.example .env
```

**Opção B — Script automático:**

```powershell
.\scripts\start.ps1
```

(O script cria o `.env`, valida o `backend/` e sobe o Docker automaticamente.)

### Passo 3 — (Opcional) Conferir o `.env`

Abra o arquivo `.env` e confirme que contém:

```env
VITE_API_URL=http://localhost:3000
FRONTEND_PORT=8080
API_PORT=3000
```

> Só altere essas portas se já tiver outro programa usando 3000 ou 8080 (veja [Solução de problemas](#10-solução-de-problemas)).

### Passo 4 — Subir todos os containers

```powershell
docker compose up --build -d
```

O que este comando faz:
1. Baixa imagens do PostgreSQL, MongoDB, Node e Nginx (na primeira vez)
2. Compila o **backend** (`backend/`)
3. Compila o **frontend** (React → build estático → Nginx)
4. Sobe 4 containers: `postgres`, `mongo`, `api`, `frontend`

**Tempo estimado:** 2 a 5 minutos na primeira execução.

### Passo 5 — Aguardar os containers ficarem prontos

```powershell
docker compose ps
```

Resultado esperado (todos com status `running`):

```
NAME                  STATUS
satelitep2_postgres   running (healthy)
satelitep2_mongo      running (healthy)
satelitep2_api        running
satelitep2_frontend   running
```

### Passo 6 — Verificar se a API respondeu

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/health"
```

Resposta esperada:

```json
{ "status": "ok", "timestamp": "..." }
```

### Passo 7 — Criar o usuário administrador

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register" -Method Post -ContentType "application/json" -Body '{"name":"Admin","email":"admin@satelite.com","password":"Admin123","role":"admin"}'
```

> Se retornar erro `409 Email ja cadastrado`, o usuário já existe — pode pular para o Passo 8.

### Passo 8 — Abrir a aplicação no navegador

Acesse: **http://localhost:8080**

Faça login com:

| Campo  | Valor |
|--------|-------|
| E-mail | `admin@satelite.com` |
| Senha  | `Admin123` |

---

## 5. Passo a passo — Linux / Mac

```bash
# 1. Entrar na pasta
cd ~/Downloads/satelitep2

# 2. Criar o .env
cp .env.example .env

# 3. Subir os containers
docker compose up --build -d

# 4. Verificar status
docker compose ps

# 5. Testar API
curl http://localhost:3000/health

# 6. Criar admin
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@satelite.com","password":"Admin123","role":"admin"}'

# 7. Abrir no navegador
# http://localhost:8080
```

---

## 6. Criar usuário administrador

### Credenciais padrão (criadas automaticamente)

Na **primeira execução**, a API cria o admin automaticamente:

| Campo  | Valor |
|--------|-------|
| E-mail | `admin@satelite.com` |
| Senha  | `Admin123` |

> Após `docker compose up`, aguarde ~15 segundos para a API criar o usuário e os satélites.

### Se o login retornar "Credenciais inválidas"

**Opção 1 — Criar o admin manualmente (PowerShell):**

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register" -Method Post -ContentType "application/json" -Body '{"name":"Admin","email":"admin@satelite.com","password":"Admin123","role":"admin"}'
```

- Se retornar `Email ja cadastrado` → o usuário existe; confira se a senha é exatamente `Admin123` (A maiúsculo, números 123).
- Se retornar sucesso → faça login novamente em http://localhost:8080

**Opção 2 — Reiniciar a API com o seed atualizado:**

```powershell
docker compose up --build -d api
docker compose logs api
```

Procure: `Seed: usuario admin criado (admin@satelite.com / Admin123).`

**Opção 3 — Banco zerado (apaga todos os dados):**

```powershell
docker compose down -v
docker compose up --build -d
```

A senha deve ter no mínimo 8 caracteres, com letras e números.

---

## 7. Acessar e testar a aplicação

### URLs

| Serviço | URL | Descrição |
|---------|-----|-----------|
| Frontend | http://localhost:8080 | Interface web principal |
| API | http://localhost:3000 | Backend REST |
| Swagger | http://localhost:3000/api-docs | Documentação interativa da API |
| Health | http://localhost:3000/health | Verificação de status |

### Fluxo de teste recomendado

1. **Login** → http://localhost:8080/login
2. **Satélites** → Verifique as 5 categorias e os 12 satélites pré-cadastrados
3. **Cadastrar** → Clique em "+ Novo Satélite", preencha e salve
4. **Editar/Remover** → Teste as ações nos cards
5. **Usuários** → Menu "Usuários" (somente admin) → CRUD de operadores

### Categorias de satélites

| Categoria | Exemplos incluídos |
|-----------|-------------------|
| Comunicação | Starlink, SGO, Intelsat |
| Navegação | GPS, Galileo, GLONASS |
| Observação da Terra | GOES-16, CBERS-04A, Landsat 9 |
| Ciência | ISS, Telescópio Hubble |
| Militar | Satélite de Reconhecimento |

---

## 8. Parar, reiniciar e remover

### Parar os containers (mantém os dados)

```powershell
docker compose down
```

### Subir novamente (sem rebuild)

```powershell
docker compose up -d
```

### Subir forçando rebuild (após alterar código)

```powershell
docker compose up --build -d
```

### Remover tudo, incluindo dados dos bancos

```powershell
docker compose down -v
```

> **Cuidado:** `-v` apaga os volumes. Os satélites e usuários cadastrados serão perdidos.

### Ver logs em tempo real

```powershell
# Todos os serviços
docker compose logs -f

# Apenas a API
docker compose logs -f api

# Apenas o frontend
docker compose logs -f frontend
```

---

## 9. Variáveis de ambiente

Arquivo `.env` (copiado de `.env.example`):

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `VITE_API_URL` | `http://localhost:3000` | URL da API vista pelo **navegador** |
| `FRONTEND_PORT` | `8080` | Porta do frontend no PC |
| `API_PORT` | `3000` | Porta da API no PC |
| `JWT_SECRET` | (texto padrão) | Chave de assinatura do token JWT |
| `JWT_EXPIRES_IN` | `1h` | Tempo de expiração do token |
| `POSTGRES_DB` | `satelite_db` | Nome do banco PostgreSQL |
| `POSTGRES_USER` | `satelite_user` | Usuário do PostgreSQL |
| `POSTGRES_PASSWORD` | `satelite_pass` | Senha do PostgreSQL |
| `MONGO_URI` | `mongodb://mongo:27017/satelite_nosql` | Conexão MongoDB (rede Docker) |

### Por que `VITE_API_URL` não pode ser `http://api:3000`?

O frontend roda no **navegador do usuário**, não dentro do container. O navegador não conhece nomes internos do Docker (`api`, `mongo`, `postgres`). Por isso a URL deve ser `http://localhost:3000`.

---

## 10. Solução de problemas

### Erro: `path "...satelite t2" not found`

**Causa:** Versão antiga do projeto apontava para pasta externa `../satelite t2`.

**Solução:** Use a versão atual. O backend está em `./backend` dentro de `satelitep2/`. Confirme:

```powershell
Test-Path backend\Dockerfile   # deve retornar True
```

---

### Erro: `port is already allocated` (porta já em uso)

**Causa:** Outro programa ou container já usa a porta (comum: 3000, 8080).

**Solução passo a passo:**

```powershell
# 1. Pare o projeto atual
docker compose down

# 2. Liste containers rodando
docker ps

# 3. Pare containers conflitantes (se existirem)
docker stop satelitep2_api satelitep2_frontend satelitep2_mongo satelitep2_postgres
docker stop satelite_api satelite_mongo satelite_postgres

# 4. Tente subir novamente
docker compose up --build -d
```

**Se 3000 ou 8080 ainda estiverem ocupadas**, edite o `.env`:

```env
API_PORT=3001
FRONTEND_PORT=8081
VITE_API_URL=http://localhost:3001
```

Depois:

```powershell
docker compose up --build -d
```

Acesse o frontend em **http://localhost:8081**.

---

### Erro: `cp` não é reconhecido (Windows)

**Causa:** `cp` é comando Linux/Mac.

**Solução:**

```powershell
Copy-Item .env.example .env
```

---

### Erro: `unable to prepare context` / pasta não encontrada

**Causa:** Pasta `backend/` ausente ou projeto incompleto.

**Solução:** Verifique se existe `satelitep2/backend/Dockerfile`. Se não existir, baixe o projeto completo novamente.

---

### Frontend abre, mas login falha / "Erro de conexão"

**Verificações:**

```powershell
# A API está rodando?
Invoke-RestMethod http://localhost:3000/health

# Containers estão up?
docker compose ps

# Veja os logs da API
docker compose logs api
```

**Causas comuns:**
- API ainda iniciando (aguarde 30 segundos após `docker compose up`)
- `VITE_API_URL` incorreta no `.env` (deve ser `http://localhost:PORTA_DA_API`)
- Após alterar `VITE_API_URL`, é necessário rebuild: `docker compose up --build -d`

---

### Erro 401 / "Token inválido" após login

**Solução:** Faça logout, limpe o cache do navegador (ou aba anônima) e faça login novamente.

---

### Satélites não aparecem

Os 12 satélites são inseridos automaticamente quando a API inicia. Se a lista estiver vazia:

```powershell
docker compose restart api
docker compose logs api
```

Procure a mensagem: `Seed: 12 satelites sincronizados por categoria.`

---

## 11. Desenvolvimento local (opcional)

Para editar o frontend sem Docker (hot-reload):

```powershell
# Na pasta satelitep2
npm install
npm run dev
```

Acesse http://localhost:5173

> A API precisa estar rodando em http://localhost:3000 (via `docker compose up -d` ou só os serviços necessários).

Para build de produção manual:

```powershell
npm run build
```

---

## Arquitetura Docker

```
┌─────────────────────────────────────────────────────────┐
│  Seu computador (host)                                  │
│                                                         │
│   Navegador ──► localhost:8080 ──► [frontend] Nginx     │
│                      │                                  │
│                      └──► localhost:3000 ──► [api]      │
│                                                   │     │
│                                    ┌──────────────┤     │
│                                    ▼              ▼     │
│                              [postgres]      [mongo]    │
│                              (rede interna Docker)      │
└─────────────────────────────────────────────────────────┘
```

---

## Stack tecnológica

- **Frontend:** React, Vite, Tailwind CSS, Axios, React Router DOM
- **Backend:** Node.js, Express, JWT, Sequelize (PostgreSQL), Mongoose (MongoDB)
- **Infra:** Docker, Docker Compose, Nginx (multi-stage build)

---

## Contato / Entrega

Projeto de atividade acadêmica — Frontend e Integração com Backend.

Para rodar em qualquer máquina, basta ter Docker instalado e seguir o [Passo a passo — Windows](#4-passo-a-passo--windows) ou [Linux / Mac](#5-passo-a-passo--linux--mac).
