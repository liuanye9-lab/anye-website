<#
.SYNOPSIS
  Build and deploy Anye Space (anye.space) to an Aliyun Linux server (ECS / Lightweight).
.EXAMPLE
  .\deploy\deploy-aliyun.ps1 -ServerHost "1.2.3.4" -User "root"
  .\deploy\deploy-aliyun.ps1 -ServerHost "1.2.3.4" -User "root" -KeyPath "$env:USERPROFILE\.ssh\aliyun.pem"
#>
param(
  [Parameter(Mandatory = $true)]
  [string]$ServerHost,
  [string]$User = "root",
  [int]$Port = 22,
  [string]$KeyPath = "",
  [string]$RemoteDir = "/var/www/anye-space",
  [switch]$SetupNginx
)

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectRoot

Write-Host "[1/4] Building production bundle..." -ForegroundColor Green
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw "Build failed." }

$sshArgs = @("-p", "$Port", "-o", "StrictHostKeyChecking=accept-new")
$scpArgs = @("-P", "$Port", "-o", "StrictHostKeyChecking=accept-new")
if ($KeyPath -and (Test-Path $KeyPath)) {
  $sshArgs += @("-i", $KeyPath)
  $scpArgs += @("-i", $KeyPath)
}

$target = "${User}@${ServerHost}"
$archive = Join-Path $env:TEMP "anye-space-dist.tar.gz"
if (Test-Path $archive) { Remove-Item $archive -Force }

Write-Host "[2/4] Packing dist/..." -ForegroundColor Green
tar -czf $archive -C (Join-Path $ProjectRoot "dist") .

Write-Host "[3/4] Uploading & extracting to ${target}:${RemoteDir}..." -ForegroundColor Green
& ssh @sshArgs $target "mkdir -p $RemoteDir"
& scp @scpArgs $archive "${target}:/tmp/anye-space-dist.tar.gz"
& ssh @sshArgs $target "rm -rf ${RemoteDir}/* && tar -xzf /tmp/anye-space-dist.tar.gz -C ${RemoteDir} && rm -f /tmp/anye-space-dist.tar.gz"

if ($SetupNginx) {
  Write-Host "[4/4] Installing Nginx site config for anye.space..." -ForegroundColor Green
  $nginxLocal = Join-Path $PSScriptRoot "nginx-anye.space.conf"
  & scp @scpArgs $nginxLocal "${target}:/tmp/anye.space.conf"
  $remoteSetup = @"
if [ -d /etc/nginx/sites-available ]; then
  mv /tmp/anye.space.conf /etc/nginx/sites-available/anye.space
  ln -sf /etc/nginx/sites-available/anye.space /etc/nginx/sites-enabled/anye.space
  rm -f /etc/nginx/sites-enabled/default
elif [ -d /etc/nginx/conf.d ]; then
  mv /tmp/anye.space.conf /etc/nginx/conf.d/anye.space.conf
fi
nginx -t && systemctl reload nginx
"@
  & ssh @sshArgs $target $remoteSetup
} else {
  Write-Host "[4/4] Files updated at ${RemoteDir} (pass -SetupNginx on first deploy to configure Nginx)." -ForegroundColor Cyan
}

Remove-Item $archive -Force -ErrorAction SilentlyContinue
Write-Host "Done! Verify http://${ServerHost} or https://anye.space" -ForegroundColor Green
