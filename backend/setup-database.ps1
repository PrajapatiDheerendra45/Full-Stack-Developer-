Write-Host "Setting up database for catalog system..." -ForegroundColor Green
Write-Host ""

Write-Host "Step 1: Creating database schema..." -ForegroundColor Yellow
psql -h localhost -p 5433 -U myuser -d myprojectdb -f src/database/schema.sql

Write-Host ""
Write-Host "Step 2: Seeding database with sample data..." -ForegroundColor Yellow
npm run seed

Write-Host ""
Write-Host "Database setup complete!" -ForegroundColor Green
Write-Host "You can now start the backend server with: npm run dev" -ForegroundColor Cyan
Read-Host "Press Enter to continue" 