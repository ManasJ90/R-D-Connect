@echo off
title KSSEM Research & Development Portal Server
echo ========================================================
echo Starting KSSEM R&D Portal on http://localhost:3000 ...
echo ========================================================
cd /d "%~dp0"
call npm.cmd start
pause
