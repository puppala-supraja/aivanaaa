param(
    [string]$DomainName = "vanaaai.com",
    [string]$CloudFrontDistributionId = "E32XF4HBTK5ZQ1",
    [string]$CloudFrontDomain = "d3h6gienc5te14.cloudfront.net",
    [string]$HostedZoneName = "vanaaai.com",
    [string]$Profile = "default",
    [string]$Region = "us-east-1",
    [string]$CertificateArn = ""
)

Write-Host "Setting up custom domain: $DomainName"
Write-Host "CloudFront Distribution ID: $CloudFrontDistributionId"
Write-Host "CloudFront Domain: $CloudFrontDomain"

# 1) Find the Route53 hosted zone ID
Write-Host "`nFinding Route53 hosted zone for $HostedZoneName..."
$hostedZones = aws route53 list-hosted-zones-by-name --dns-name $HostedZoneName --profile $Profile --region $Region
$hostedZone = ($hostedZones | ConvertFrom-Json).HostedZones | Where-Object { $_.Name -eq "$HostedZoneName." } | Select-Object -First 1

if ($null -eq $hostedZone) {
    Write-Host "ERROR: Hosted zone for $HostedZoneName not found"
    exit 1
}

$hostedZoneId = $hostedZone.Id.Split("/")[-1]
Write-Host "Found hosted zone: $hostedZoneId"

# 2) Get current CloudFront distribution details
Write-Host "`nGetting CloudFront distribution details..."
$cfResponse = aws cloudfront get-distribution --id $CloudFrontDistributionId --profile $Profile
$cfJson = $cfResponse | ConvertFrom-Json
$distConfig = $cfJson.Distribution.DistributionConfig
$eTag = $cfJson.ETag

Write-Host "Current alternate domain names: $($distConfig.Aliases.Items -join ', ')"

# 3) Add custom domain to CloudFront alternate domain names (if not already present)
if ($distConfig.Aliases.Items -notcontains $DomainName) {
    Write-Host "Adding $DomainName to CloudFront alternate domain names..."
    
    # Add domain to the list
    $domains = $distConfig.Aliases.Items + @($DomainName)
    $distConfig.Aliases.Items = $domains
    $distConfig.Aliases.Quantity = $domains.Count
    
    # If certificate ARN provided, update ViewerCertificate
    if ($CertificateArn) {
        Write-Host "Using certificate: $CertificateArn"
        $distConfig.ViewerCertificate = @{
            ACMCertificateArn = $CertificateArn
            SSLSupportMethod = "sni-only"
            MinimumProtocolVersion = "TLSv1.2_2021"
            CloudFrontDefaultCertificate = $false
        }
    }
    
    # Save updated config to temp file
    $distConfig | ConvertTo-Json -Depth 15 | Set-Content -Path .\tmp-cf-config.json -Encoding ascii
    
    Write-Host "Updating CloudFront distribution..."
    aws cloudfront update-distribution --id $CloudFrontDistributionId --distribution-config file://tmp-cf-config.json --if-match $eTag --profile $Profile | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Failed to update CloudFront distribution" }
    
    Write-Host "CloudFront distribution updated successfully"
    Remove-Item .\tmp-cf-config.json -ErrorAction SilentlyContinue
} else {
    Write-Host "$DomainName is already in CloudFront alternate domain names"
}

# 4) Create Route53 alias record
Write-Host "`nCreating Route53 alias record from $DomainName to CloudFront..."

$recordSet = @{
    Changes = @(
        @{
            Action = "UPSERT"
            ResourceRecordSet = @{
                Name = $DomainName
                Type = "A"
                AliasTarget = @{
                    HostedZoneId = "Z2FDTNDATAQYW2"  # CloudFront's hosted zone ID (global)
                    DNSName = $CloudFrontDomain
                    EvaluateTargetHealth = $false
                }
            }
        }
    )
} | ConvertTo-Json -Depth 10

$recordSet | Set-Content -Path .\tmp-route53.json -Encoding ascii

Write-Host "Creating A record for $DomainName..."
aws route53 change-resource-record-sets --hosted-zone-id $hostedZoneId --change-batch file://tmp-route53.json --profile $Profile | Out-Null
if ($LASTEXITCODE -ne 0) { throw "Failed to create Route53 record" }

Write-Host "Route53 alias record created successfully"
Remove-Item .\tmp-route53.json -ErrorAction SilentlyContinue

# 5) Optionally create www alias
Write-Host "`nCreating www alias ($('www.' + $DomainName))..."
$wwwRecordSet = @{
    Changes = @(
        @{
            Action = "UPSERT"
            ResourceRecordSet = @{
                Name = "www.$DomainName"
                Type = "A"
                AliasTarget = @{
                    HostedZoneId = "Z2FDTNDATAQYW2"
                    DNSName = $CloudFrontDomain
                    EvaluateTargetHealth = $false
                }
            }
        }
    )
} | ConvertTo-Json -Depth 10

$wwwRecordSet | Set-Content -Path .\tmp-route53-www.json -Encoding ascii

aws route53 change-resource-record-sets --hosted-zone-id $hostedZoneId --change-batch file://tmp-route53-www.json --profile $Profile | Out-Null
if ($LASTEXITCODE -ne 0) { throw "Failed to create www Route53 record" }

Write-Host "www alias created successfully"
Remove-Item .\tmp-route53-www.json -ErrorAction SilentlyContinue

Write-Host "`n========== CUSTOM DOMAIN SETUP COMPLETE =========="
Write-Host "Domain: https://$DomainName"
Write-Host "www: https://www.$DomainName"
Write-Host "CloudFront Distribution: $CloudFrontDistributionId"
Write-Host ""
Write-Host "DNS propagation may take 5-15 minutes. You can check status with:"
Write-Host "  nslookup $DomainName"
Write-Host "  nslookup www.$DomainName"
Write-Host "============================================"
