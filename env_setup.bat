@echo off
setlocal
cd /d "%~dp0"

echo ================================================
echo  Environment Setup - Playwright + OpenCart
echo ================================================

echo.
echo [1/9] Installing dotenv...
call npm install dotenv
if errorlevel 1 goto :error

echo.
echo [2/9] Installing Faker test data package...
call npm install @faker-js/faker
if errorlevel 1 goto :error

echo.
echo [3/9] Installing Luxon date/time package...
call npm install luxon
if errorlevel 1 goto :error

echo.
echo [4/9] Installing API and data validation packages...
call npm install ajv csv-parse xlsx
if errorlevel 1 goto :error

echo.
echo [5/9] Installing accessibility testing (WCAG)...
call npm install @axe-core/playwright
if errorlevel 1 goto :error

echo.
echo [6/9] Installing Allure reporting...
call npm install allure-playwright
if errorlevel 1 goto :error

echo.
echo [7/9] Installing Node.js TypeScript definitions...
call npm install -D @types/node
if errorlevel 1 goto :error

echo.
echo [8/9] Installing Playwright browsers...
call npx playwright install
if errorlevel 1 goto :error

echo.
echo [9/9] Installing MySQL database package...
call npm install mysql2
if errorlevel 1 goto :error

echo.
echo ================================================
echo  Environment setup completed successfully!
echo ================================================
pause
endlocal
exit /b 0

:error
echo.
echo ================================================
echo  Environment setup failed!
echo  Review the error message above.
echo ================================================
pause
endlocal
exit /b 1