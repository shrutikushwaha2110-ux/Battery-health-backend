#!/usr/bin/env powershell
# Test script to verify backend and frontend

Write-Host "🔋 Battery Health System - Connection Test" -ForegroundColor Cyan
Write-Host "=" * 50 -ForegroundColor Cyan
Write-Host ""

# Test Backend
Write-Host "Testing Backend Connection..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:4000/health" -Method GET -TimeoutSec 5
    Write-Host "✓ Backend Health Check: OK" -ForegroundColor Green
    Write-Host "  Response: " + ($response.Content | ConvertFrom-Json | ConvertTo-Json) -ForegroundColor Green
} catch {
    Write-Host "✗ Backend Health Check: FAILED" -ForegroundColor Red
    Write-Host "  Error: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "📝 Make sure backend is running:" -ForegroundColor Yellow
    Write-Host "   cd battery-health-backend" -ForegroundColor Cyan
    Write-Host "   npm start" -ForegroundColor Cyan
}

Write-Host ""

# Test Frontend
Write-Host "Testing Frontend Connection..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000" -Method GET -TimeoutSec 5
    Write-Host "✓ Frontend: OK" -ForegroundColor Green
    Write-Host "  URL: http://localhost:3000" -ForegroundColor Green
} catch {
    Write-Host "✗ Frontend: FAILED" -ForegroundColor Red
    Write-Host "  Error: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "📝 Make sure frontend is running:" -ForegroundColor Yellow
    Write-Host "   cd frontend" -ForegroundColor Cyan
    Write-Host "   python -m http.server 3000" -ForegroundColor Cyan
}

Write-Host ""

# Login checks are optional and never print credentials or tokens.
if ($env:BATTERY_TEST_USER -and $env:BATTERY_TEST_PASSWORD) {
    $loginData = @{ username = $env:BATTERY_TEST_USER; password = $env:BATTERY_TEST_PASSWORD } | ConvertTo-Json
    $result = Invoke-RestMethod -Uri "http://localhost:4000/api/auth/login" -Method POST -ContentType "application/json" -Body $loginData -TimeoutSec 5
    if (-not $result.token) { throw "Login failed" }
    Write-Host "Login successful"
}

Write-Host "=" * 50 -ForegroundColor Cyan
Write-Host "✨ If all tests passed, go to: http://localhost:3000" -ForegroundColor Green
Write-Host ""
