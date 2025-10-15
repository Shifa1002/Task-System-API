@echo off
echo Starting Task Management System...
echo.
echo Building backend...
call npm run build
echo.
echo Starting server...
echo The application will be available at:
echo - Frontend: http://localhost:3000
echo - API Explorer: http://localhost:3000/explorer
echo - OpenAPI Spec: http://localhost:3000/openapi.json
echo.
call npm start
pause
