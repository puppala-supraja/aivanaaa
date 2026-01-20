# AWS Lambda Deployment Guide - VANAA AI Technologies

This guide walks you through deploying the VANAA AI website to AWS Lambda with DynamoDB and a custom domain.

## Architecture

```
React Frontend → S3 + CloudFront → www.your-domain.com
Express API → Lambda + API Gateway → api.your-domain.com (or same domain)
Contact Data → DynamoDB
```

## Prerequisites

1. **AWS Account** with admin access
2. **AWS CLI** installed and configured
3. **Node.js 20+** installed
4. **Serverless Framework** installed globally

```bash
npm install -g serverless
```

4. **Your custom domain** registered (Route 53 or external registrar)

---

## Step 1: Configure AWS Credentials

```bash
# Configure AWS CLI with your credentials
aws configure

# Enter:
# - AWS Access Key ID
# - AWS Secret Access Key
# - Default region: us-east-1
# - Default output format: json
```

---

## Step 2: Build the Lambda Function

```bash
# Install dependencies
npm install

# Build the Lambda function
node scripts/build-lambda.js --lambda
```

This creates `dist/lambda.js` - the bundled Lambda handler.

---

## Step 3: Deploy Backend to AWS Lambda

```bash
# Deploy to AWS (creates Lambda, API Gateway, DynamoDB tables)
serverless deploy

# Note the API endpoint URL from the output, e.g.:
# https://abc123.execute-api.us-east-1.amazonaws.com/prod
```

Save the API Gateway URL - you'll need it for the frontend.

---

## Step 4: Build the Frontend

Create a `.env.production` file in the project root:

```env
VITE_API_URL=https://abc123.execute-api.us-east-1.amazonaws.com/prod
```

Replace with your actual API Gateway URL from Step 3.

Build the frontend:

```bash
npm run build
```

This creates `dist/public/` with the React app.

---

## Step 5: Create S3 Bucket for Frontend

```bash
# Create bucket (replace YOUR_DOMAIN with your domain)
aws s3 mb s3://www.your-domain.com --region us-east-1

# Enable static website hosting
aws s3 website s3://www.your-domain.com --index-document index.html --error-document index.html

# Set bucket policy for public access
aws s3api put-bucket-policy --bucket www.your-domain.com --policy '{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::www.your-domain.com/*"
    }
  ]
}'
```

---

## Step 6: Upload Frontend to S3

```bash
# Sync the built frontend to S3
aws s3 sync dist/public/ s3://www.your-domain.com --delete

# Verify files were uploaded
aws s3 ls s3://www.your-domain.com
```

---

## Step 7: Create CloudFront Distribution

1. Go to **AWS CloudFront Console** → Create Distribution
2. **Origin Settings**:
   - Origin Domain: `www.your-domain.com.s3.amazonaws.com`
   - S3 bucket access: Yes, use OAI
   - Create new OAI if needed
3. **Default Cache Behavior**:
   - Viewer Protocol Policy: Redirect HTTP to HTTPS
   - Allowed HTTP Methods: GET, HEAD
4. **Settings**:
   - Alternate Domain Names (CNAMEs): `www.your-domain.com`
   - Custom SSL Certificate: Request or import in ACM (see Step 8)
5. **Default Root Object**: `index.html`

**Important**: Create a custom error response for 403/404 → `/index.html` (status 200) for SPA routing.

---

## Step 8: Request SSL Certificate (ACM)

**Must be in us-east-1 region for CloudFront!**

1. Go to **AWS Certificate Manager** (in us-east-1)
2. Request a public certificate
3. Domain names: `your-domain.com` and `*.your-domain.com`
4. Validation method: DNS validation
5. Add the CNAME records to your DNS (Route 53 or external)
6. Wait for validation (usually 5-30 minutes)

---

## Step 9: Configure Custom Domain (Route 53)

### If domain is in Route 53:

Create these records in your hosted zone:

**For Frontend (CloudFront):**
- Type: A (Alias)
- Name: `www`
- Alias Target: Your CloudFront distribution

**For API (API Gateway):**
- Type: A (Alias) or CNAME
- Name: `api`
- Alias Target: Your API Gateway domain

### If domain is external (GoDaddy, Namecheap, etc.):

Add CNAME records pointing to:
- `www.your-domain.com` → CloudFront distribution domain
- `api.your-domain.com` → API Gateway domain

---

## Step 10: Update Frontend API URL

After setting up the custom API domain, update `.env.production`:

```env
VITE_API_URL=https://api.your-domain.com
```

Rebuild and redeploy:

```bash
npm run build
aws s3 sync dist/public/ s3://www.your-domain.com --delete
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

---

## Deployment Commands Summary

```bash
# First-time deployment
npm install
node scripts/build-lambda.js --lambda
serverless deploy

# Create .env.production with API URL, then:
npm run build
aws s3 sync dist/public/ s3://www.your-domain.com --delete

# Update backend
node scripts/build-lambda.js --lambda
serverless deploy

# Update frontend
npm run build
aws s3 sync dist/public/ s3://www.your-domain.com --delete
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

---

## Cost Estimates (Monthly)

| Service | Estimated Cost |
|---------|----------------|
| Lambda (1M requests) | $0.20 |
| API Gateway (1M requests) | $1.00 |
| DynamoDB (on-demand) | $0.25-1.00 |
| S3 (1GB storage) | $0.023 |
| CloudFront (10GB transfer) | $0.85 |
| Route 53 (1 hosted zone) | $0.50 |
| **Total** | **~$3-5/month** (low traffic) |

AWS Free Tier includes:
- 1M Lambda requests/month (first 12 months)
- 1M API Gateway requests/month (first 12 months)
- 25GB DynamoDB storage

---

## Troubleshooting

### CORS Errors
The Lambda function includes CORS headers. If issues persist, check:
- API Gateway CORS settings in serverless.yml
- Frontend is using correct API URL

### 502 Bad Gateway
Check Lambda function logs:
```bash
serverless logs -f api --tail
```

### Cold Start Latency
For faster response times, consider:
- Provisioned Concurrency (adds cost)
- Smaller Lambda package size

### SSL Certificate Issues
- Certificate must be in **us-east-1** for CloudFront
- Wait for DNS validation to complete
- Clear browser cache after certificate is active

---

## Environment Variables

### Lambda (set in serverless.yml or as environment variables)
- `CONTACTS_TABLE` - DynamoDB contacts table name (auto-set)
- `USERS_TABLE` - DynamoDB users table name (auto-set)
- `FRONTEND_URL` - Frontend URL for CORS (e.g., https://www.your-domain.com)

**Important**: Set FRONTEND_URL before deploying:
```bash
export FRONTEND_URL=https://www.your-domain.com
serverless deploy
```

### Frontend (set in .env.production)
- `VITE_API_URL` - API Gateway/Lambda URL

---

## Security Recommendations

1. **Enable AWS WAF** on API Gateway for DDoS protection
2. **Restrict CORS** to your specific domain in production
3. **Enable DynamoDB encryption** at rest
4. **Use AWS Secrets Manager** for any API keys
5. **Enable CloudWatch alarms** for monitoring
