# AWS Serverless Hosting Guide

This guide explains how to host your NexaTech website on AWS using serverless architecture with S3 and CloudFront.

## Architecture Overview

**Recommended Stack:**
- **Amazon S3** - Private bucket for static file storage
- **CloudFront** - Global CDN for fast content delivery
- **Route 53** - DNS management (optional, for custom domains)
- **ACM** - Free SSL/TLS certificates

## Prerequisites

1. AWS Account with appropriate permissions
2. AWS CLI installed and configured
3. Node.js installed locally
4. A custom domain (optional)

## Step 1: Build Your Website

First, build your website for production:

```bash
npm run build
```

This creates optimized static files in the `dist/public` directory.

## Step 2: Create S3 Bucket

### Using AWS CLI:

```bash
# Create the bucket (replace 'my-nexatech-website' with your bucket name)
aws s3 mb s3://my-nexatech-website --region us-east-1

# Enable versioning (recommended)
aws s3api put-bucket-versioning \
  --bucket my-nexatech-website \
  --versioning-configuration Status=Enabled

# Block all public access (CloudFront will handle access)
aws s3api put-public-access-block \
  --bucket my-nexatech-website \
  --public-access-block-configuration \
    "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"
```

### Using AWS Console:

1. Go to S3 in AWS Console
2. Click "Create bucket"
3. Enter a unique bucket name (e.g., `my-nexatech-website`)
4. Select region `us-east-1` (required for CloudFront)
5. Keep "Block all public access" enabled
6. Enable bucket versioning
7. Click "Create bucket"

## Step 3: Upload Website Files

```bash
# Upload all built files to S3
aws s3 sync ./dist/public s3://my-nexatech-website \
  --delete \
  --cache-control "max-age=31536000,public" \
  --exclude "index.html"

# Upload index.html with shorter cache
aws s3 cp ./dist/public/index.html s3://my-nexatech-website/index.html \
  --cache-control "max-age=300,public"
```

## Step 4: Create CloudFront Distribution

### Option A: Using AWS Console (Recommended for First-Time Setup)

1. Go to CloudFront in AWS Console
2. Click "Create Distribution"
3. Configure Origin:
   - **Origin domain**: Select your S3 bucket
   - **Origin access**: Select "Origin access control settings (recommended)"
   - **Create new OAC**: Click "Create control setting"
   - **Name**: `my-nexatech-oac`
   - **Signing behavior**: Sign requests (recommended)
4. Configure Default Cache Behavior:
   - **Viewer protocol policy**: Redirect HTTP to HTTPS
   - **Allowed HTTP methods**: GET, HEAD
   - **Cache policy**: CachingOptimized
5. Configure Settings:
   - **Default root object**: `index.html`
   - **HTTP/2**: Enabled
   - **HTTP/3**: Enabled
6. Click "Create distribution"
7. **Important**: Copy the S3 bucket policy shown and apply it to your bucket

### Option B: Using CloudFormation

Create a file `cloudformation-template.yaml`:

```yaml
AWSTemplateFormatVersion: '2010-09-09'
Description: 'Static website hosting with S3 and CloudFront'

Parameters:
  BucketName:
    Type: String
    Description: 'S3 bucket name for website files'

Resources:
  WebsiteBucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: !Ref BucketName
      PublicAccessBlockConfiguration:
        BlockPublicAcls: true
        BlockPublicPolicy: true
        IgnorePublicAcls: true
        RestrictPublicBuckets: true
      VersioningConfiguration:
        Status: Enabled

  CloudFrontOAC:
    Type: AWS::CloudFront::OriginAccessControl
    Properties:
      OriginAccessControlConfig:
        Name: !Sub '${BucketName}-oac'
        OriginAccessControlOriginType: s3
        SigningBehavior: always
        SigningProtocol: sigv4

  CloudFrontDistribution:
    Type: AWS::CloudFront::Distribution
    Properties:
      DistributionConfig:
        Origins:
          - Id: S3Origin
            DomainName: !GetAtt WebsiteBucket.RegionalDomainName
            OriginAccessControlId: !Ref CloudFrontOAC
            S3OriginConfig:
              OriginAccessIdentity: ''
        Enabled: true
        DefaultRootObject: index.html
        HttpVersion: http2and3
        DefaultCacheBehavior:
          TargetOriginId: S3Origin
          ViewerProtocolPolicy: redirect-to-https
          AllowedMethods:
            - GET
            - HEAD
          CachedMethods:
            - GET
            - HEAD
          ForwardedValues:
            QueryString: false
            Cookies:
              Forward: none
          Compress: true
        CustomErrorResponses:
          - ErrorCode: 404
            ResponseCode: 200
            ResponsePagePath: /index.html
          - ErrorCode: 403
            ResponseCode: 200
            ResponsePagePath: /index.html
        PriceClass: PriceClass_100

  BucketPolicy:
    Type: AWS::S3::BucketPolicy
    Properties:
      Bucket: !Ref WebsiteBucket
      PolicyDocument:
        Version: '2012-10-17'
        Statement:
          - Sid: AllowCloudFrontServicePrincipal
            Effect: Allow
            Principal:
              Service: cloudfront.amazonaws.com
            Action: s3:GetObject
            Resource: !Sub '${WebsiteBucket.Arn}/*'
            Condition:
              StringEquals:
                'AWS:SourceArn': !Sub 'arn:aws:cloudfront::${AWS::AccountId}:distribution/${CloudFrontDistribution}'

Outputs:
  CloudFrontURL:
    Description: 'CloudFront Distribution URL'
    Value: !GetAtt CloudFrontDistribution.DomainName
  BucketName:
    Description: 'S3 Bucket Name'
    Value: !Ref WebsiteBucket
```

Deploy the stack:

```bash
aws cloudformation deploy \
  --template-file cloudformation-template.yaml \
  --stack-name nexatech-website \
  --parameter-overrides BucketName=my-nexatech-website \
  --region us-east-1
```

## Step 5: Update S3 Bucket Policy

After creating the CloudFront distribution, update your S3 bucket policy:

```json
{
  "Version": "2012-10-17",
  "Statement": {
    "Sid": "AllowCloudFrontServicePrincipal",
    "Effect": "Allow",
    "Principal": {
      "Service": "cloudfront.amazonaws.com"
    },
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::my-nexatech-website/*",
    "Condition": {
      "StringEquals": {
        "AWS:SourceArn": "arn:aws:cloudfront::YOUR-ACCOUNT-ID:distribution/YOUR-DISTRIBUTION-ID"
      }
    }
  }
}
```

Apply the policy:

```bash
aws s3api put-bucket-policy \
  --bucket my-nexatech-website \
  --policy file://bucket-policy.json
```

## Step 6: Configure Custom Domain (Optional)

### Request SSL Certificate:

```bash
# Request certificate (must be in us-east-1 for CloudFront)
aws acm request-certificate \
  --domain-name yourdomain.com \
  --subject-alternative-names "*.yourdomain.com" \
  --validation-method DNS \
  --region us-east-1
```

### Update Route 53:

1. Go to Route 53 in AWS Console
2. Select your hosted zone
3. Create an A record:
   - **Record name**: www (or leave blank for apex)
   - **Record type**: A
   - **Alias**: Yes
   - **Route traffic to**: CloudFront distribution
   - **Choose distribution**: Select your distribution

## Step 7: Set Up CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to AWS

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build website
        run: npm run build
        
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
          
      - name: Deploy to S3
        run: |
          aws s3 sync ./dist/public s3://my-nexatech-website \
            --delete \
            --cache-control "max-age=31536000,public" \
            --exclude "index.html"
          aws s3 cp ./dist/public/index.html s3://my-nexatech-website/index.html \
            --cache-control "max-age=300,public"
            
      - name: Invalidate CloudFront cache
        run: |
          aws cloudfront create-invalidation \
            --distribution-id YOUR-DISTRIBUTION-ID \
            --paths "/*"
```

## Cost Estimation

For a typical static website with moderate traffic:

| Service | Estimated Monthly Cost |
|---------|----------------------|
| S3 Storage (1GB) | ~$0.02 |
| S3 Requests | ~$0.01 |
| CloudFront (10GB transfer) | ~$0.85 |
| Route 53 (hosted zone) | $0.50 |
| **Total** | **~$1.40/month** |

*Costs may vary based on actual usage and region.*

## Best Practices

1. **Enable HTTP/2 and HTTP/3** for faster loading
2. **Use aggressive caching** for static assets
3. **Set short cache** for index.html (5 minutes)
4. **Enable gzip/Brotli compression** in CloudFront
5. **Monitor with CloudWatch** for performance insights
6. **Set up AWS WAF** for additional security (optional)

## Troubleshooting

### 403 Forbidden Error
- Check S3 bucket policy includes CloudFront distribution ARN
- Verify OAC is correctly configured
- Ensure bucket has files uploaded

### 404 Not Found
- Verify `index.html` exists at root
- Check CloudFront default root object is set to `index.html`
- For SPA routing, add custom error response (404 → index.html)

### Cache Issues
- Create CloudFront invalidation after deployments
- Check Cache-Control headers on files

## Alternative: AWS Amplify Hosting

For simpler deployments, consider AWS Amplify:

1. Go to AWS Amplify Console
2. Connect your GitHub repository
3. Amplify auto-detects build settings
4. Deploy automatically on every push

Amplify provides:
- Automatic HTTPS
- Built-in CI/CD
- Preview deployments
- Custom domain setup in one click

## Resources

- [AWS CloudFront Documentation](https://docs.aws.amazon.com/cloudfront/)
- [AWS S3 Static Website Hosting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)
- [CloudFormation Template Examples](https://github.com/aws-samples/amazon-cloudfront-secure-static-site)
