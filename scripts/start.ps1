# Orbital Control - Script de inicializacao (Windows PowerShell)
Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Orbital Control - Iniciando projeto" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$projectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $projectRoot

if (-not (Test-Path ".env")) {
    Write-Host "[1/4] Criando arquivo .env..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
} else {
    Write-Host "[1/4] Arquivo .env ja existe." -ForegroundColor Green
}

if (-not (Test-Path "backend\Dockerfile")) {
    Write-Host "ERRO: Pasta backend/ nao encontrada!" -ForegroundColor Red
    Write-Host "O projeto deve conter a pasta backend/ com a API completa."
    exit 1
}
Write-Host "[2/4] Backend encontrado em ./backend" -ForegroundColor Green

Write-Host "[3/4] Subindo containers Docker..." -ForegroundColor Yellow
docker compose up --build -d

if ($LASTEXITCODE -ne 0) {
    Write-Host "ERRO ao subir containers. Consulte README.md" -ForegroundColor Red
    exit 1
}

Write-Host "[4/4] Aguardando API..." -ForegroundColor Yellow
Start-Sleep -Seconds 8

try {
    $health = Invoke-RestMethod -Uri "http://localhost:3000/health" -TimeoutSec 10
    Write-Host "API online: $($health.status)" -ForegroundColor Green
} catch {
    Write-Host "API ainda iniciando... aguarde alguns segundos." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Projeto iniciado!" -ForegroundColor Green
Write-Host " Frontend: http://localhost:8080" -ForegroundColor White
Write-Host " API:      http://localhost:3000" -ForegroundColor White
Write-Host " Swagger:  http://localhost:3000/api-docs" -ForegroundColor White
Write-Host "========================================" -ForegroundColor Cyan
