@echo off
chcp 65001 >nul
title INTICHA - Instalar y abrir el proyecto
cd /d "%~dp0"
echo.
echo ==== 1/4  Node.js ====
where node >nul 2>nul && (echo Node.js ya esta instalado.) || winget install -e --id OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
echo.
echo ==== 2/4  Git ====
where git >nul 2>nul && (echo Git ya esta instalado.) || winget install -e --id Git.Git --accept-package-agreements --accept-source-agreements
echo.
echo ==== Claude Code ====
where claude >nul 2>nul && (echo Claude Code ya esta instalado.) || powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://claude.ai/install.ps1 | iex"
set "PATH=%PATH%;%USERPROFILE%\.local\bin;C:\Program Files\nodejs;C:\Program Files\Git\cmd;%LOCALAPPDATA%\Programs\Microsoft VS Code\bin"
echo.
echo ==== 3/4  Dependencias del proyecto (npm install) ====
call npm install
if errorlevel 1 (
  echo.
  echo Algo fallo al instalar las dependencias. Cierra esta ventana y vuelve a abrir este archivo.
  pause
  exit /b 1
)
echo.
echo ==== 4/4  Abriendo Visual Studio Code y la pagina ====
start "" code .
echo La pagina se abrira en el navegador: http://localhost:5173
echo Para detenerla, cierra esta ventana.
call npm run dev -- --open
pause
