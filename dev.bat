@echo off
title Podologia Landing - Dev Server
echo ============================================
echo  Iniciando servidor de desarrollo...
echo ============================================
echo.
echo  Abri http://localhost:5173 en tu navegador
echo  Presiona Ctrl + C para detener
echo ============================================
echo.
call npx vite --host 0.0.0.0 --port 5173
pause