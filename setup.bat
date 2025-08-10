@echo off
echo 🚀 Setting up Catalog System with Variants ^& Add-ons
echo ==================================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js v16 or higher.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm.
    pause
    exit /b 1
)

echo ✅ Node.js and npm are installed

REM Install root dependencies
echo 📦 Installing root dependencies...
call npm install

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
cd ..

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
cd ..

echo.
echo ✅ Dependencies installed successfully!
echo.
echo 📋 Next steps:
echo 1. Set up PostgreSQL database:
echo    - Create database: CREATE DATABASE catalog_db;
echo    - Copy environment file: copy backend\env.example backend\.env
echo    - Update backend\.env with your database credentials
echo.
echo 2. Run database migration:
echo    cd backend ^&^& npm run db:migrate
echo.
echo 3. (Optional) Seed sample data:
echo    cd backend ^&^& npx ts-node src\database\seed.ts
echo.
echo 4. Start the application:
echo    npm run dev
echo.
echo 🌐 The application will be available at:
echo    - Frontend: http://localhost:3000
echo    - Backend API: http://localhost:3001
echo.
echo 📚 For more information, see README.md
pause 