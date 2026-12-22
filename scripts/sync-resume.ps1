param(
  [Parameter(Mandatory = $false)]
  [string]$SourcePdf = ""
)

$RepoRoot = Split-Path -Parent $PSScriptRoot
$RootTarget = Join-Path $RepoRoot "Ahmed_Ibrahim_Resume.pdf"
$PublicTarget = Join-Path $RepoRoot "public\Ahmed_Ibrahim_Resume.pdf"

if ($SourcePdf -ne "") {
  if (-not (Test-Path $SourcePdf)) {
    Write-Error "Source PDF not found: $SourcePdf"
    exit 1
  }
  Copy-Item -Path $SourcePdf -Destination $RootTarget -Force
  Write-Host "Copied $SourcePdf -> $RootTarget" -ForegroundColor Green
}

if (-not (Test-Path $RootTarget)) {
  Write-Error "No Ahmed_Ibrahim_Resume.pdf found in project root ($RootTarget)."
  exit 1
}

Copy-Item -Path $RootTarget -Destination $PublicTarget -Force
Write-Host "Synced Ahmed_Ibrahim_Resume.pdf -> public\Ahmed_Ibrahim_Resume.pdf" -ForegroundColor Cyan
