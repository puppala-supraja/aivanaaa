param(
    [string]$BucketName = $(throw "Please provide -BucketName (must be globally unique)"),
    [string]$Region = "us-east-1",
    [switch]$CreateCloudFront = $true,
    [string]$CloudFrontComment = "CloudFront for Cloud-Solutions-Hub static site",
    [string]$Profile = "default"
)

Write-Host "Starting automated frontend deployment to S3 + CloudFront"

# 1) Build frontend
Write-Host "Building frontend (npm run build)..."
npm run build
if ($LASTEXITCODE -ne 0) { throw "npm run build failed" }

$distPath = Join-Path -Path (Get-Location) -ChildPath "dist\public"
if (-not (Test-Path $distPath)) { throw "Build output not found at $distPath" }

# 2) Create S3 bucket if missing
Write-Host "Ensuring S3 bucket '$BucketName' exists in region $Region..."
aws s3api head-bucket --bucket $BucketName --profile $Profile 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Bucket does not exist, creating..."
    if ($Region -eq 'us-east-1') {
        aws s3api create-bucket --bucket $BucketName --profile $Profile
    } else {
        aws s3api create-bucket --bucket $BucketName --region $Region --create-bucket-configuration LocationConstraint=$Region --profile $Profile
    }
    if ($LASTEXITCODE -ne 0) { throw "Failed to create bucket" }
} else {
    Write-Host "Bucket exists"
}

# 3) Configure public access block
Write-Host "Configuring bucket public access block..."
$blockJson = '{"BlockPublicAcls":true,"IgnorePublicAcls":true,"BlockPublicPolicy":false,"RestrictPublicBuckets":false}'
Set-Content -Path .\tmp-block.json -Value $blockJson -Encoding ascii
aws s3api put-public-access-block --bucket $BucketName --public-access-block-configuration file://tmp-block.json --profile $Profile
if ($LASTEXITCODE -ne 0) { throw "Failed to set public access block" }
Remove-Item .\tmp-block.json -ErrorAction SilentlyContinue

# 4) Sync files to S3 (objects will be private; CloudFront will use OAI to retrieve)
Write-Host "Syncing $distPath -> s3://$BucketName"
aws s3 sync $distPath "s3://$BucketName" --delete --profile $Profile --acl private
if ($LASTEXITCODE -ne 0) { throw "Failed to sync files to S3" }

if ($CreateCloudFront) {
    # 5) Create CloudFront Origin Access Identity (OAI)
    Write-Host "Creating Origin Access Identity (OAI) for CloudFront..."
    $callerRef = [int][double]::Parse((Get-Date -UFormat %s))
    $oaiJson = aws cloudfront create-cloud-front-origin-access-identity --cloud-front-origin-access-identity-config "CallerReference=$callerRef,Comment=$CloudFrontComment" --profile $Profile
    if ($LASTEXITCODE -ne 0) { throw "Failed to create OAI" }
    $oaiResp = $oaiJson | ConvertFrom-Json
    $oaiId = $oaiResp.CloudFrontOriginAccessIdentity.Id
    $s3Canonical = $oaiResp.CloudFrontOriginAccessIdentity.S3CanonicalUserId
    Write-Host "Created OAI: $oaiId"

    # 6) Update bucket policy so CloudFront OAI can GetObject
    Write-Host "Adding bucket policy to allow CloudFront OAI to GetObject..."
    $policy = @{
        Version = '2012-10-17'
        Statement = @(
            @{
                Sid = 'GrantCloudFrontAccess'
                Effect = 'Allow'
                Principal = @{ CanonicalUser = $s3Canonical }
                Action = 's3:GetObject'
                Resource = "arn:aws:s3:::$BucketName/*"
            }
        )
    } | ConvertTo-Json -Depth 5
    $policy | Set-Content -Path .\tmp-bucket-policy.json -Encoding ascii
    aws s3api put-bucket-policy --bucket $BucketName --policy file://tmp-bucket-policy.json --profile $Profile
    if ($LASTEXITCODE -ne 0) { throw "Failed to set bucket policy" }
    Remove-Item .\tmp-bucket-policy.json -ErrorAction SilentlyContinue

    # 7) Create CloudFront distribution with the S3 origin and OAI
    Write-Host "Creating CloudFront distribution pointing to s3://$BucketName ..."
    $distConfig = @{
        CallerReference = "cf-$callerRef"
        Comment = $CloudFrontComment
        Enabled = $true
        Origins = @{
            Quantity = 1
            Items = @(@{
                Id = "S3-$BucketName"
                DomainName = "$BucketName.s3.amazonaws.com"
                S3OriginConfig = @{ OriginAccessIdentity = "origin-access-identity/cloudfront/$oaiId" }
            })
        }
        DefaultCacheBehavior = @{
            TargetOriginId = "S3-$BucketName"
            ViewerProtocolPolicy = "redirect-to-https"
            AllowedMethods = @{ Quantity = 2; Items = @("GET","HEAD"); CachedMethods = @{ Quantity = 2; Items = @("GET","HEAD") } }
            ForwardedValues = @{ QueryString = $false; Cookies = @{ Forward = "none" } }
            MinTTL = 0
            DefaultTTL = 86400
            MaxTTL = 31536000
        }
        DefaultRootObject = "index.html"
        PriceClass = "PriceClass_100"
    } | ConvertTo-Json -Depth 10

    $distConfig | Set-Content -Path .\tmp-dist-config.json -Encoding ascii
    $createJson = aws cloudfront create-distribution --distribution-config file://tmp-dist-config.json --profile $Profile
    if ($LASTEXITCODE -ne 0) { throw "Failed to create CloudFront distribution" }
    $createResp = $createJson | ConvertFrom-Json
    Remove-Item .\tmp-dist-config.json -ErrorAction SilentlyContinue

    $distId = $createResp.Distribution.Id
    $distDomain = $createResp.Distribution.DomainName
    Write-Host "CloudFront distribution created: ID=$distId Domain=$distDomain"

    # 8) Output recommended FRONTEND_URL value
    $frontendUrl = "https://$distDomain"
    Write-Host "Use the following FRONTEND_URL when deploying backend: $frontendUrl"
    Set-Content -Path .\.frontend_url -Value $frontendUrl -Encoding ascii
    Write-Host "Saved frontend URL to .frontend_url"
}

Write-Host "Frontend deployment complete."
