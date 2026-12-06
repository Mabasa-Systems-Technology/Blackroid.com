@echo off
set "NEXT_DEV_DIST_DIR=.next-serve"
cd /d "%~dp0"
"C:\nvm4w\nodejs\node.exe" "%~dp0node_modules\next\dist\bin\next" dev --webpack --port 3001
