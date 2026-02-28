# Automated AWS deployment (S3 + CloudFront + Lambda via Serverless)

This repository includes two PowerShell scripts that automate frontend hosting setup (S3 bucket + CloudFront) and backend deployment (Serverless -> Lambda + API Gateway + DynamoDB).

Prerequisites
- Node.js (LTS)
- npm
- AWS CLI v2 configured (`aws configure` or use named profiles)
- PowerShell (Windows) — these scripts are written for Windows PowerShell
- Serverless Framework (will be invoked via `npx serverless`)

Files added
- `scripts/deploy-frontend.ps1` — Builds the frontend (`npm run build`), creates an S3 bucket (if missing), syncs `dist/public`, creates a CloudFront Origin Access Identity (OAI), attaches a bucket policy allowing CloudFront to read objects, and creates a CloudFront distribution. Saves the CloudFront URL to `.frontend_url`.
- `scripts/deploy-backend.ps1` — Builds the lambda artifact and runs `npx serverless deploy`. Reads `FRONTEND_URL` from `.frontend_url` or from the `-FrontendUrl` parameter.

Quick usage
1) From repository root, install dependencies (one-time):
```powershell
npm ci
```

2) Deploy frontend (example):
```powershell
# replace with a globally-unique bucket name
.\scripts\deploy-frontend.ps1 -BucketName "my-unique-bucket-name-2026" -Region "us-east-1" -Profile "default"
```

The script will output the created CloudFront domain and save `https://<domain>` into `.frontend_url`.

3) Deploy backend (example):
```powershell
.\scripts\deploy-backend.ps1 -Stage "prod" -Region "us-east-1" -Profile "default"
```

Notes & caveats
- The scripts assume you're running in the repository root on Windows PowerShell.
- The CloudFront creation uses a minimal/default distribution configuration. Change `PriceClass`, cache TTLs or add custom domain/ACM certs as needed (not automated by these scripts).
- The scripts create and set an S3 bucket policy granting access to the CloudFront OAI; they do not modify DNS or request certificates.
- For production you should consider using Origin Access Control (OAC) and customizing security headers, TLS, and caching policies.

Security
- The frontend bucket is kept private and CloudFront is configured to retrieve objects via the created OAI. Keep your AWS credentials secure.

Next steps you may want
- Add a CI/CD pipeline (GitHub Actions) that runs these scripts on push to main.
- Automate ACM certificate creation and Route53 DNS validation to attach a custom domain to CloudFront.
