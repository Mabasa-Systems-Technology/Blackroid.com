@echo off
title Blackroid local preview
cd /d "C:\Blackroid\mst-web"
set "NEXT_DEV_DIST_DIR=.next-local"
echo Blackroid preview: http://localhost:3001
echo Keep this window open while using the preview.
echo.
npm run dev -- --webpack --port 3001
echo.
echo The development server stopped. Press any key to close this window.
pause >nul
