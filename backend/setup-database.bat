@echo off
echo Setting up database for catalog system...
echo.

echo Step 1: Creating database schema...
psql -h localhost -p 5433 -U myuser -d myprojectdb -f src/database/schema.sql

echo.
echo Step 2: Seeding database with sample data...
npm run seed

echo.
echo Database setup complete!
echo You can now start the backend server with: npm run dev
pause 