param(
    [Parameter(Mandatory = $true)]
    [string]$Script
)

$root = Split-Path $PSScriptRoot -Parent
Set-Location $root

if (!(Test-Path "reports")) {
    New-Item -ItemType Directory -Path "reports" | Out-Null
}

$timestamp = Get-Date -Format "yyyy-MM-dd_HH-mm-ss"
$env:K6_WEB_DASHBOARD = "true"
$env:K6_WEB_DASHBOARD_EXPORT = "reports\dashboard-$timestamp.html"

k6 run $Script