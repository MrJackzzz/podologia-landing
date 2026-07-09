@echo off
title Poderia Landing - Deploy
echo ============================================
echo  Subiendo cambios a GitHub + Vercel
echo ============================================
echo.
call git add .
call git commit -m "auto-deploy %date% %time%"
call git push origin main
echo.
echo ============================================
echo  OK - Vercel deploy automatico en progreso
echo ============================================
echo.
pause