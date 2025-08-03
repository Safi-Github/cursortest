@echo off
echo Starting Student Information Card Application...
echo.
echo This will start both the backend and frontend servers.
echo Backend will run on http://localhost:8080
echo Frontend will run on http://localhost:3000
echo.
echo Press any key to continue...
pause >nul

echo Starting Backend...
start "Backend Server" cmd /k "cd backend && mvn spring-boot:run"

echo Waiting for backend to start...
timeout /t 10 /nobreak >nul

echo Starting Frontend...
start "Frontend Server" cmd /k "cd frontend && npm install && npm start"

echo.
echo Application is starting...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo H2 Database Console: http://localhost:8080/h2-console
echo.
echo Demo Credentials:
echo Username: admin, Password: admin123
echo Username: user, Password: user123
echo.
pause 