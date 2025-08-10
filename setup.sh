#!/bin/bash

echo "🚀 Setting up Catalog System with Variants & Add-ons"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "✅ Dependencies installed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Set up PostgreSQL database:"
echo "   - Create database: CREATE DATABASE catalog_db;"
echo "   - Copy environment file: cp backend/env.example backend/.env"
echo "   - Update backend/.env with your database credentials"
echo ""
echo "2. Run database migration:"
echo "   cd backend && npm run db:migrate"
echo ""
echo "3. (Optional) Seed sample data:"
echo "   cd backend && npx ts-node src/database/seed.ts"
echo ""
echo "4. Start the application:"
echo "   npm run dev"
echo ""
echo "🌐 The application will be available at:"
echo "   - Frontend: http://localhost:3000"
echo "   - Backend API: http://localhost:3001"
echo ""
echo "📚 For more information, see README.md" 