param(
    [string]$Stage = "prod",
    [string]$Region = "us-east-1",
    [string]$FrontendUrl = $(if (Test-Path .\.frontend_url) { Get-Content .\.frontend_url -Raw } else { $null }),
    [string]$Profile = "default"
)

if (-not $FrontendUrl) {
    Write-Host "No FRONTEND_URL provided and .frontend_url not found. Please provide -FrontendUrl or run the frontend deploy script first."
    exit 1
}

Write-Host "Building lambda artifact..."
node .\scripts\build-lambda.js --lambda
if ($LASTEXITCODE -ne 0) { throw "Failed to build lambda" }

Write-Host "Deploying backend with Serverless Framework (stage=$Stage region=$Region)..."
$env:FRONTEND_URL = $FrontendUrl
npx serverless deploy --stage $Stage --region $Region --aws-profile $Profile
if ($LASTEXITCODE -ne 0) { throw "Serverless deploy failed" }

Write-Host "Backend deployment finished. Serverless outputs should list the API Gateway endpoints and created resources."
Write-Host "If you need to re-run, ensure FRONTEND_URL is set to your frontend URL."
