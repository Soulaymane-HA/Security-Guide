# Automated Verification Gate for CompTIA Security+ (SY0-701) 28-Objective Platform
$ErrorActionPreference = "Stop"
$AppDir = Split-Path -Parent $PSScriptRoot
Set-Location $AppDir

Write-Host "=== 1. Checking zero Sparkles (AI-template icon) imports ===" -ForegroundColor Cyan
$sparklesHits = Get-ChildItem -Path "src" -Recurse -Include *.ts,*.tsx | Select-String -Pattern "Sparkles" -SimpleMatch
if ($sparklesHits) {
  Write-Error "FAIL: Found forbidden Sparkles icon usage:`n$($sparklesHits | Out-String)"
  exit 1
}

Write-Host "=== 2. Checking zero setInterval auto-animation in Level2DeepDiveModal ===" -ForegroundColor Cyan
$modalPath = Join-Path $AppDir "src\components\Level2DeepDiveModal.tsx"
if (Test-Path $modalPath) {
  $intervalHit = Select-String -Path $modalPath -Pattern "setInterval" -SimpleMatch
  if ($intervalHit) {
    Write-Error "FAIL: Found forbidden setInterval auto-play in Level2DeepDiveModal.tsx"
    exit 1
  }
}

Write-Host "=== 3. Checking zero empty (0-byte) source files in src/ ===" -ForegroundColor Cyan
$emptyFiles = Get-ChildItem -Path "src" -Recurse -File -Include *.ts,*.tsx,*.json | Where-Object { $_.Length -eq 0 }
if ($emptyFiles) {
  Write-Error "FAIL: Found 0-byte source files:`n$($emptyFiles.FullName | Out-String)"
  exit 1
}

Write-Host "=== 4. Checking all referenced /images/*.jpg exist in public/images ===" -ForegroundColor Cyan
$imgMatches = Get-ChildItem -Path "src\data" -Recurse -Include *.ts,*.tsx | Select-String -Pattern "/images/([A-Za-z0-9._-]+\.jpg)" -AllMatches
$missingImgs = @()
foreach ($m in $imgMatches) {
  foreach ($hit in $m.Matches) {
    $rel = $hit.Groups[1].Value
    $full = Join-Path $AppDir "public\images\$rel"
    if (!(Test-Path $full)) {
      $missingImgs += $rel
    }
  }
}
if ($missingImgs.Count -gt 0) {
  Write-Error "FAIL: Missing referenced images in public/images/: $($missingImgs -join ', ')"
  exit 1
}

Write-Host "=== 5. Running TypeScript check & Vite production build ===" -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) {
  Write-Error "FAIL: npm run build exited with code $LASTEXITCODE"
  exit 1
}

Write-Host "PLATFORM_VERIFIED_OK" -ForegroundColor Green
exit 0
