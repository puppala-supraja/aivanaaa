# AWS Console (UI) Deployment Guide - VANAA AI Technologies

This guide walks you through deploying the website using the AWS web console instead of command line tools.

---

## Prerequisites

1. AWS Account - Sign up at https://aws.amazon.com if you don't have one
2. Your custom domain (optional but recommended)

---

## Part 1: Deploy the Backend (Lambda + API Gateway + DynamoDB)

### Step 1: Create DynamoDB Tables

1. Go to **AWS Console** → Search for "DynamoDB" → Click **DynamoDB**
2. Click **Create table**
3. Create the Contacts table:
   - Table name: `vanaaai-api-contacts-prod`
   - Partition key: `id` (String)
   - Leave other settings as default (On-demand capacity)
   - Click **Create table**
4. Repeat to create Users table:
   - Table name: `vanaaai-api-users-prod`
   - Partition key: `id` (String)
   - Click **Create table**

### Step 2: Create IAM Role for Lambda

1. Go to **AWS Console** → Search for "IAM" → Click **IAM**
2. Click **Roles** in left sidebar → **Create role**
3. Select:
   - Trusted entity type: **AWS service**
   - Use case: **Lambda**
   - Click **Next**
4. Add permissions - search and select:
   - `AWSLambdaBasicExecutionRole`
   - `AmazonDynamoDBFullAccess`
   - Click **Next**
5. Role name: `vanaaai-lambda-role`
6. Click **Create role**

### Step 3: Build the Lambda Package Locally

On your computer, run these commands:

```bash
# Install dependencies
npm install

# Build the Lambda function
node scripts/build-lambda.js --lambda

# Create a zip file
cd dist
zip -r lambda.zip lambda.js
```

This creates `dist/lambda.zip` - download this file.

### Step 4: Create Lambda Function

1. Go to **AWS Console** → Search for "Lambda" → Click **Lambda**
2. Click **Create function**
3. Configure:
   - Function name: `vanaaai-api`
   - Runtime: **Node.js 20.x**
   - Architecture: **x86_64**
   - Expand "Change default execution role"
   - Select **Use an existing role**
   - Choose: `vanaaai-lambda-role`
4. Click **Create function**
5. In the function page, scroll to **Code source**
6. Click **Upload from** → **.zip file**
7. Upload the `lambda.zip` file you created
8. Click **Save**

### Step 5: Configure Lambda Environment Variables

1. In your Lambda function, click **Configuration** tab
2. Click **Environment variables** → **Edit**
3. Add these variables:
   | Key | Value |
   |-----|-------|
   | CONTACTS_TABLE | vanaaai-api-contacts-prod |
   | USERS_TABLE | vanaaai-api-users-prod |
   | FRONTEND_URL | https://www.your-domain.com |
4. Click **Save**

### Step 6: Update Lambda Handler

1. In **Configuration** → **General configuration** → **Edit**
2. Change Handler to: `lambda.handler`
3. Increase Timeout to: **30 seconds**
4. Increase Memory to: **512 MB**
5. Click **Save**

### Step 7: Create API Gateway

1. Go to **AWS Console** → Search for "API Gateway" → Click **API Gateway**
2. Click **Create API**
3. Choose **REST API** (not private) → **Build**
4. Configure:
   - API name: `vanaaai-api`
   - API endpoint type: **Regional**
5. Click **Create API**

### Step 8: Configure API Gateway Routes

1. In your API, click **Actions** → **Create Resource**
2. Check **Configure as proxy resource**
3. Resource path: `{proxy+}`
4. Click **Create Resource**
5. For the ANY method that appears:
   - Integration type: **Lambda Function**
   - Lambda Region: your region (e.g., us-east-1)
   - Lambda Function: `vanaaai-api`
   - Click **Save**
   - Click **OK** when prompted about permissions

### Step 9: Add Root Route

1. Click on the `/` (root) resource
2. Click **Actions** → **Create Method** → Select **ANY** → Click checkmark
3. Configure:
   - Integration type: **Lambda Function**
   - Lambda Function: `vanaaai-api`
   - Click **Save** → **OK**

### Step 10: Enable CORS

1. Click on `/{proxy+}` resource
2. Click **Actions** → **Enable CORS**
3. Configure:
   - Access-Control-Allow-Origin: `https://www.your-domain.com`
   - Access-Control-Allow-Headers: `Content-Type,X-Amz-Date,Authorization,X-Api-Key`
4. Click **Enable CORS and replace existing CORS headers**
5. Repeat for the `/` root resource

### Step 11: Deploy API

1. Click **Actions** → **Deploy API**
2. Deployment stage: **[New Stage]**
3. Stage name: `prod`
4. Click **Deploy**
5. **Copy the Invoke URL** - you'll need this for the frontend!
   - Example: `https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod`

---

## Part 2: Deploy the Frontend (S3 + CloudFront)

### Step 12: Build the Frontend

On your computer:

1. Create a file `.env.production` in the project root:
```
VITE_API_URL=https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod
```
(Use your actual API Gateway URL from Step 11)

2. Build the frontend:
```bash
npm run build
```

This creates `dist/public/` folder with all frontend files.

### Step 13: Create S3 Bucket

1. Go to **AWS Console** → Search for "S3" → Click **S3**
2. Click **Create bucket**
3. Configure:
   - Bucket name: `www.your-domain.com` (or any unique name)
   - Region: **US East (N. Virginia)** recommended
   - Uncheck **Block all public access**
   - Acknowledge the warning
4. Click **Create bucket**

### Step 14: Enable Static Website Hosting

1. Click on your bucket name
2. Go to **Properties** tab
3. Scroll to **Static website hosting** → **Edit**
4. Enable static website hosting
5. Index document: `index.html`
6. Error document: `index.html`
7. Click **Save changes**
8. Note the **Bucket website endpoint** URL

### Step 15: Set Bucket Policy

1. Go to **Permissions** tab
2. Scroll to **Bucket policy** → **Edit**
3. Paste this policy (replace YOUR-BUCKET-NAME):

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
        }
    ]
}
```

4. Click **Save changes**

### Step 16: Upload Frontend Files

1. Go to **Objects** tab
2. Click **Upload**
3. Click **Add files** and **Add folder**
4. Select all contents from your `dist/public/` folder
5. Click **Upload**
6. Wait for upload to complete

### Step 17: Request SSL Certificate (Required for HTTPS)

1. Go to **AWS Console** → Search for "Certificate Manager" → Click **Certificate Manager**
2. **Important**: Make sure you're in **US East (N. Virginia)** region for CloudFront
3. Click **Request a certificate**
4. Choose **Request a public certificate** → **Next**
5. Domain names:
   - `your-domain.com`
   - `*.your-domain.com`
6. Validation method: **DNS validation**
7. Click **Request**
8. Click on the certificate → **Create records in Route 53** (or add CNAME to your DNS manually)
9. Wait for status to become **Issued** (5-30 minutes)

### Step 18: Create CloudFront Distribution

1. Go to **AWS Console** → Search for "CloudFront" → Click **CloudFront**
2. Click **Create distribution**
3. Configure Origin:
   - Origin domain: Select your S3 bucket (choose the website endpoint, not the bucket)
   - If using S3 website endpoint: Enter it manually like `www.your-domain.com.s3-website-us-east-1.amazonaws.com`
4. Default cache behavior:
   - Viewer protocol policy: **Redirect HTTP to HTTPS**
   - Allowed HTTP methods: **GET, HEAD**
5. Settings:
   - Alternate domain name (CNAME): `www.your-domain.com`
   - Custom SSL certificate: Select your certificate from Step 17
   - Default root object: `index.html`
6. Click **Create distribution**
7. Wait for status to become **Deployed** (15-30 minutes)

### Step 19: Configure Error Pages for SPA

1. Click on your CloudFront distribution
2. Go to **Error pages** tab
3. Click **Create custom error response**
4. Configure:
   - HTTP error code: **403**
   - Customize error response: **Yes**
   - Response page path: `/index.html`
   - HTTP response code: **200**
5. Click **Create**
6. Repeat for error code **404**

### Step 20: Update DNS Records

**If using Route 53:**
1. Go to Route 53 → Hosted zones → Your domain
2. Create record:
   - Record name: `www`
   - Record type: **A**
   - Alias: **Yes**
   - Route traffic to: **Alias to CloudFront distribution**
   - Choose your distribution
3. Click **Create records**

**If using external DNS (GoDaddy, Namecheap, etc.):**
1. Add a CNAME record:
   - Name: `www`
   - Value: Your CloudFront distribution domain (e.g., `d1234abcd.cloudfront.net`)

---

## Part 3: Final Configuration

### Step 21: Update Lambda CORS with Final Domain

1. Go back to **Lambda** → Your function → **Configuration** → **Environment variables**
2. Update FRONTEND_URL to your final domain: `https://www.your-domain.com`
3. Click **Save**

### Step 22: Test Your Site

1. Wait 10-15 minutes for DNS propagation
2. Visit `https://www.your-domain.com`
3. Test the contact form to verify the backend connection

---

## Troubleshooting

### Contact form not submitting?
- Check API Gateway URL in `.env.production` is correct
- Rebuild and re-upload frontend files
- Check Lambda function logs in CloudWatch

### CORS errors?
- Verify FRONTEND_URL in Lambda matches your domain exactly
- Re-enable CORS in API Gateway and redeploy

### 403 Forbidden on S3?
- Check bucket policy allows public read
- Verify Block Public Access is disabled

### SSL certificate pending?
- Make sure DNS validation records are added
- Wait up to 30 minutes for validation

### Page not loading after domain change?
- Create CloudFront invalidation: Distribution → Invalidations → Create → `/*`

---

## Cost Summary

| Service | Monthly Cost (Low Traffic) |
|---------|---------------------------|
| Lambda | Free tier / $0.20 |
| API Gateway | Free tier / $1.00 |
| DynamoDB | Free tier / $0.25 |
| S3 | $0.02 |
| CloudFront | $0.85 |
| Route 53 | $0.50 |
| **Total** | **~$3-5/month** |

AWS Free Tier includes generous allowances for the first 12 months!
