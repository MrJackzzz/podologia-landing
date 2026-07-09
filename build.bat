@echo off
title Poderia Landing - Build Production
echo ============================================
echo  Generando build de produccion...
echo ============================================
echo.
call npm run build
echo.
echo  Build completado en la carpeta dist/
echo ============================================
pause