param(
    [string]$Stage = "prod",
    [string]$Region = "us-east-1",
    [string]$FrontendUrl = $(if (Test-Path .\.frontend_url) { Get-Content .\.frontend_url -Raw } else { $null }),
    [string]$Profile = "default",
    [string]$RoleName = "vanaaai-lambda-role",
    [string]$FunctionName = "vanaaai-api"
)

if (-not $FrontendUrl) {
    Write-Host "No FRONTEND_URL provided and .frontend_url not found. Please provide -FrontendUrl or run the frontend deploy script first."
    exit 1
}

$FrontendUrl = $FrontendUrl.Trim()

Write-Host "Deploying backend directly using AWS CLI (no Serverless)"
Write-Host "Region: $Region, Profile: $Profile, Stage: $Stage"
Write-Host "Frontend URL: $FrontendUrl"

# 1) Build lambda artifact (if not already done)
Write-Host "`nBuilding lambda artifact..."
if (-not (Test-Path ".\dist\lambda.js")) {
    node .\scripts\build-lambda.js --lambda
    if ($LASTEXITCODE -ne 0) { throw "Failed to build lambda" }
}

# 2) Create a zip file with lambda.js
Write-Host "Creating lambda deployment package..."
if (Test-Path ".\lambda.zip") { Remove-Item ".\lambda.zip" }

Write-Host "Using PowerShell compression..."
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zipPath = Join-Path (Get-Location) "lambda.zip"
$zip = [System.IO.Compression.ZipFile]::Open($zipPath, 'Create')
[System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, (Join-Path (Get-Location) "dist\lambda.js"), "lambda.js") | Out-Null
$zip.Dispose()

if (-not (Test-Path ".\lambda.zip") -or (Get-Item ".\lambda.zip").Length -eq 0) { 
    throw "Failed to create lambda zip" 
}
Write-Host "Lambda package created: lambda.zip (size: $((Get-Item .\lambda.zip).Length) bytes)"

# 3) Create IAM execution role (if it doesn't exist)
Write-Host "`nChecking IAM execution role..."
$roleArn = $null
try {
    $roleInfo = aws iam get-role --role-name $RoleName --profile $Profile 2>$null
    if ($LASTEXITCODE -eq 0) {
        $roleObj = $roleInfo | ConvertFrom-Json
        $roleArn = $roleObj.Role.Arn
        Write-Host "Role exists: $roleArn"
    }
} catch { }

if (-not $roleArn) {
    Write-Host "Creating new IAM role: $RoleName"
    $trustPolicy = @{
        Version = '2012-10-17'
        Statement = @(
            @{
                Effect = 'Allow'
                Principal = @{ Service = 'lambda.amazonaws.com' }
                Action = 'sts:AssumeRole'
            }
        )
    } | ConvertTo-Json -Depth 5
    
    $trustPolicy | Set-Content -Path .\tmp-trust-policy.json -Encoding ascii
    
    $roleResp = aws iam create-role --role-name $RoleName --assume-role-policy-document file://tmp-trust-policy.json --profile $Profile
    if ($LASTEXITCODE -ne 0) { throw "Failed to create IAM role" }
    $roleObj = $roleResp | ConvertFrom-Json
    $roleArn = $roleObj.Role.Arn
    Write-Host "Role created: $roleArn"
    
    Remove-Item .\tmp-trust-policy.json -ErrorAction SilentlyContinue
    
    # Add inline DynamoDB policy
    Write-Host "Adding DynamoDB permissions to role..."
    $policy = @{
        Version = '2012-10-17'
        Statement = @(
            @{
                Effect = 'Allow'
                Action = @(
                    'dynamodb:PutItem',
                    'dynamodb:GetItem',
                    'dynamodb:Scan',
                    'dynamodb:Query',
                    'dynamodb:UpdateItem',
                    'dynamodb:DeleteItem'
                )
                Resource = "arn:aws:dynamodb:$Region`:*:table/vanaaai-api-*"
            },
            @{
                Effect = 'Allow'
                Action = @(
                    'logs:CreateLogGroup',
                    'logs:CreateLogStream',
                    'logs:PutLogEvents'
                )
                Resource = "arn:aws:logs:$Region`:*:*"
            }
        )
    } | ConvertTo-Json -Depth 5
    
    $policy | Set-Content -Path .\tmp-inline-policy.json -Encoding ascii
    aws iam put-role-policy --role-name $RoleName --policy-name DynamoDBAccess --policy-document file://tmp-inline-policy.json --profile $Profile
    if ($LASTEXITCODE -ne 0) { throw "Failed to add DynamoDB policy" }
    Remove-Item .\tmp-inline-policy.json -ErrorAction SilentlyContinue
    
    # Wait a bit for role to be propagated
    Write-Host "Waiting for IAM role to be ready..."
    Start-Sleep -Seconds 3
}

# 4) Create DynamoDB tables (if they don't exist)
Write-Host "`nCreating DynamoDB tables..."
@('contacts', 'users') | ForEach-Object {
    $tableName = "vanaaai-api-$_-$Stage"
    try {
        $tableInfo = aws dynamodb describe-table --table-name $tableName --region $Region --profile $Profile 2>$null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "Table $tableName already exists"
        }
    } catch { }
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Creating table: $tableName"
        aws dynamodb create-table `
            --table-name $tableName `
            --attribute-definitions AttributeName=id,AttributeType=S `
            --key-schema AttributeName=id,KeyType=HASH `
            --billing-mode PAY_PER_REQUEST `
            --region $Region `
            --profile $Profile
        if ($LASTEXITCODE -ne 0) { throw "Failed to create table $tableName" }
        Write-Host "Waiting for table to be active..."
        Start-Sleep -Seconds 5
    }
}

# 5) Create or update Lambda function
Write-Host "`nCreating/updating Lambda function: $FunctionName"
$functionExists = aws lambda get-function --function-name $FunctionName --region $Region --profile $Profile 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "Updating existing Lambda function..."
    aws lambda update-function-code `
        --function-name $FunctionName `
        --zip-file fileb://./lambda.zip `
        --region $Region `
        --profile $Profile
    if ($LASTEXITCODE -ne 0) { throw "Failed to update Lambda function" }
} else {
    Write-Host "Creating new Lambda function..."
    aws lambda create-function `
        --function-name $FunctionName `
        --runtime nodejs20.x `
        --role $roleArn `
        --handler lambda.handler `
        --zip-file fileb://./lambda.zip `
        --timeout 30 `
        --memory-size 512 `
        --environment "Variables={FRONTEND_URL=$FrontendUrl,CONTACTS_TABLE=vanaaai-api-contacts-$Stage,USERS_TABLE=vanaaai-api-users-$Stage}" `
        --region $Region `
        --profile $Profile
    if ($LASTEXITCODE -ne 0) { throw "Failed to create Lambda function" }
}

# Update environment variables
Write-Host "Updating Lambda environment variables..."
aws lambda update-function-configuration `
    --function-name $FunctionName `
    --environment "Variables={FRONTEND_URL=$FrontendUrl,CONTACTS_TABLE=vanaaai-api-contacts-$Stage,USERS_TABLE=vanaaai-api-users-$Stage}" `
    --region $Region `
    --profile $Profile

Write-Host "Waiting for Lambda function to be ready..."
Start-Sleep -Seconds 2

# 6) Create API Gateway HTTP API (if it doesn't exist)
Write-Host "`nSetting up API Gateway..."
$apiName = "vanaaai-api-$Stage"
$apiInfo = aws apigatewayv2 get-apis --region $Region --profile $Profile | ConvertFrom-Json
$api = $apiInfo.Items | Where-Object { $_.Name -eq $apiName } | Select-Object -First 1

if (-not $api) {
    Write-Host "Creating API Gateway HTTP API: $apiName"
    $apiResp = aws apigatewayv2 create-api `
        --name $apiName `
        --protocol-type HTTP `
        --target "arn:aws:lambda:$Region`:$((aws sts get-caller-identity --profile $Profile | ConvertFrom-Json).Account):function:$FunctionName" `
        --cors-configuration "AllowOrigins=$FrontendUrl,AllowMethods=*,AllowHeaders=*" `
        --region $Region `
        --profile $Profile
    
    if ($LASTEXITCODE -ne 0) { throw "Failed to create API Gateway" }
    $api = $apiResp | ConvertFrom-Json
}

$apiId = $api.ApiId
Write-Host "API Gateway ID: $apiId"

# 7) Create default stage (if it doesn't exist)
$stageInfo = aws apigatewayv2 get-stages --api-id $apiId --region $Region --profile $Profile 2>$null
if ($LASTEXITCODE -ne 0 -or -not $stageInfo) {
    Write-Host "Creating API stage: $Stage"
    aws apigatewayv2 create-stage `
        --api-id $apiId `
        --stage-name $Stage `
        --auto-deploy `
        --region $Region `
        --profile $Profile
    if ($LASTEXITCODE -ne 0) { throw "Failed to create API stage" }
    Start-Sleep -Seconds 2
}

# 8) Grant API Gateway permission to invoke Lambda
Write-Host "Granting API Gateway permission to invoke Lambda..."
aws lambda add-permission `
    --function-name $FunctionName `
    --statement-id apigateway-access `
    --action lambda:InvokeFunction `
    --principal apigateway.amazonaws.com `
    --source-arn "arn:aws:execute-api:$Region`:$((aws sts get-caller-identity --profile $Profile | ConvertFrom-Json).Account):$apiId/*/*" `
    --region $Region `
    --profile $Profile 2>$null

# 9) Get the API endpoint
Write-Host "`nFetching API endpoint..."
$apiDetails = aws apigatewayv2 get-api --api-id $apiId --region $Region --profile $Profile | ConvertFrom-Json
$apiEndpoint = $apiDetails.ApiEndpoint

Write-Host "`n========== DEPLOYMENT COMPLETE =========="
Write-Host "Frontend URL: $FrontendUrl"
Write-Host "API Endpoint: $apiEndpoint"
Write-Host "Lambda Function: $FunctionName"
Write-Host "DynamoDB Tables:"
Write-Host "  - vanaaai-api-contacts-$Stage"
Write-Host "  - vanaaai-api-users-$Stage"
Write-Host ""
Write-Host "Test the API:"
Write-Host "  Health check: curl $apiEndpoint/api/health"
Write-Host "  Contact form: curl -X POST $apiEndpoint/api/contact -H 'Content-Type: application/json' -d '{...}'"
Write-Host "=========================================="

# Cleanup
Remove-Item .\lambda.zip -ErrorAction SilentlyContinue
