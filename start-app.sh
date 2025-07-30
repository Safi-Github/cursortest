#!/bin/bash

# User Card Application Startup Script

echo "🚀 Starting User Card Application..."
echo "=================================="

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check for required tools
echo "📋 Checking prerequisites..."

if ! command_exists java; then
    echo "❌ Java is not installed. Please install Java 17 or higher."
    exit 1
fi

if ! command_exists mvn; then
    echo "❌ Maven is not installed. Please install Maven 3.6 or higher."
    exit 1
fi

if ! command_exists node; then
    echo "❌ Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

if ! command_exists npm; then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

echo "✅ All prerequisites are installed!"

# Start backend
echo ""
echo "🔧 Starting Spring Boot backend..."
cd backend

# Check if maven wrapper exists, otherwise use system maven
if [ -f "./mvnw" ]; then
    echo "Using Maven wrapper..."
    chmod +x ./mvnw
    ./mvnw clean spring-boot:run &
else
    echo "Using system Maven..."
    mvn clean spring-boot:run &
fi

BACKEND_PID=$!
echo "Backend started with PID: $BACKEND_PID"
echo "Backend will be available at: http://localhost:8080"

cd ..

# Wait a bit for backend to start
echo "⏳ Waiting for backend to start..."
sleep 10

# Start frontend
echo ""
echo "🎨 Setting up React frontend..."
cd frontend

if [ ! -d "node_modules" ]; then
    echo "Installing npm dependencies..."
    npm install
fi

echo "Starting React development server..."
npm start &
FRONTEND_PID=$!

echo "Frontend started with PID: $FRONTEND_PID"
echo "Frontend will be available at: http://localhost:3000"

cd ..

echo ""
echo "🎉 Application started successfully!"
echo "=================================="
echo "📊 Backend API: http://localhost:8080"
echo "🌐 Frontend UI: http://localhost:3000"
echo "🛠️  H2 Console: http://localhost:8080/h2-console"
echo ""
echo "🔍 To scan QR codes, make sure to:"
echo "   1. Allow camera access in your browser"
echo "   2. Use HTTPS or localhost (required for camera access)"
echo ""
echo "📝 Application logs:"
echo "   - Backend logs will appear above"
echo "   - Frontend will open in your browser"
echo ""
echo "⏹️  To stop the application:"
echo "   - Press Ctrl+C in this terminal"
echo "   - Or kill processes: kill $BACKEND_PID $FRONTEND_PID"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Shutting down applications..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "Applications stopped."
    exit 0
}

# Trap Ctrl+C
trap cleanup INT

# Wait for processes
wait