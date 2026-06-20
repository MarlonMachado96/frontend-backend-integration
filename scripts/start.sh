#!/usr/bin/env bash
set -e

echo "========================================"
echo " Orbital Control - Iniciando projeto"
echo "========================================"

cd "$(dirname "$0")/.."

if [ ! -f .env ]; then
  echo "[1/4] Criando arquivo .env..."
  cp .env.example .env
else
  echo "[1/4] Arquivo .env ja existe."
fi

if [ ! -f backend/Dockerfile ]; then
  echo "ERRO: Pasta backend/ nao encontrada!"
  exit 1
fi
echo "[2/4] Backend encontrado em ./backend"

echo "[3/4] Subindo containers Docker..."
docker compose up --build -d

echo "[4/4] Aguardando API..."
sleep 8
curl -sf http://localhost:3000/health || echo "API ainda iniciando..."

echo ""
echo "========================================"
echo " Projeto iniciado!"
echo " Frontend: http://localhost:8080"
echo " API:      http://localhost:3000"
echo " Swagger:  http://localhost:3000/api-docs"
echo "========================================"
