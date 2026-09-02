# Git Push Script for Semantic Portfolio
Write-Host "=== Semantic Portfolio Git Push ===" -ForegroundColor Cyan
Write-Host ""

$projectPath = "c:\Users\Dharshan\Desktop\New Folder\semantic-portfolio"

# Check if project exists
if (Test-Path $projectPath) {
    Write-Host "✓ Project folder found" -ForegroundColor Green
} else {
    Write-Host "✗ Project folder not found!" -ForegroundColor Red
    Exit 1
}

# Navigate to project
Set-Location $projectPath
Write-Host "✓ Changed to project directory" -ForegroundColor Green

# Check git status
Write-Host ""
Write-Host "Git Status:" -ForegroundColor Yellow
git status
Write-Host ""

# Check git log
Write-Host "Recent Commits:" -ForegroundColor Yellow
git log --oneline -3
Write-Host ""

# Check remote
Write-Host "Remote Configuration:" -ForegroundColor Yellow
git remote -v
Write-Host ""

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
git push -u origin main -v

Write-Host ""
Write-Host "Push attempt completed!" -ForegroundColor Green
Write-Host "Repository: https://github.com/Darshan87354/HTML5-" -ForegroundColor Cyan

Read-Host "Press Enter to exit"
