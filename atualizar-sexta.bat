@echo off
chcp 65001 >nul
cd /d "%~dp0"
node "%~dp0scripts\atualizar-sexta.js"
echo.
pause
