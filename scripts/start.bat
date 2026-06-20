@echo off
echo ========================================
echo  Orbital Control - Iniciando projeto
echo ========================================
echo.

if not exist ".env" (
    echo [1/3] Criando arquivo .env...
    copy .env.example .env >nul
) else (
    echo [1/3] Arquivo .env ja existe.
)

echo [2/3] Verificando pasta backend...
if not exist "backend\Dockerfile" (
    echo ERRO: Pasta backend nao encontrada!
    echo Baixe o projeto completo com a pasta backend.
    pause
    exit /b 1
)

echo [3/3] Subindo containers Docker...
docker compose up --build -d

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo  Projeto iniciado com sucesso!
    echo ========================================
    echo  Frontend: http://localhost:8080
    echo  API:      http://localhost:3000
    echo  Swagger:  http://localhost:3000/api-docs
    echo.
    echo  Crie o admin com:
    echo  powershell -Command "Invoke-RestMethod -Uri 'http://localhost:3000/api/auth/register' -Method Post -ContentType 'application/json' -Body '{\"name\":\"Admin\",\"email\":\"admin@satelite.com\",\"password\":\"Admin123\",\"role\":\"admin\"}'"
    echo ========================================
) else (
    echo.
    echo ERRO ao subir containers. Veja o README.md secao "Solucao de problemas".
)

pause
