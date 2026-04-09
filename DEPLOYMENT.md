# CScore MVP Deployment Guide

This guide walks you through deploying the CScore MVP to production.

## 📋 Pre-Deployment Checklist

Before deploying, ensure you have:

- [ ] Tested all pages and features locally
- [ ] Verified responsive design on mobile, tablet, and desktop
- [ ] Set up your FastAPI backend (if integrating)
- [ ] Configured environment variables
- [ ] Set up your database (PostgreSQL recommended)
- [ ] Prepared your AI models (IndicBERT)
- [ ] Domain name purchased (optional)
- [ ] SSL certificate configured (automatic on Vercel/Render)

## 🚀 Deployment Options

### Option 1: Vercel (Recommended for Frontend)

Vercel is the recommended platform for Next.js applications.

#### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure project:
     - Framework Preset: Next.js
     - Root Directory: ./
     - Build Command: `npm run build`
     - Output Directory: .next

3. **Environment Variables** (if needed)
   ```
   NEXT_PUBLIC_API_URL=https://your-api.com
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is now live!

#### Custom Domain (Optional):
1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. SSL is automatic

---

### Option 2: Render (Full-Stack Deployment)

Render can host both your Next.js frontend and FastAPI backend.

#### Frontend Deployment:

1. **Create Web Service**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository

2. **Configure Service**
   ```
   Name: cscore-frontend
   Environment: Node
   Build Command: npm install && npm run build
   Start Command: npm start
   ```

3. **Environment Variables**
   ```
   NODE_ENV=production
   NEXT_PUBLIC_API_URL=https://your-api.onrender.com
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment

#### Backend Deployment (FastAPI):

1. **Create Web Service**
   - Click "New +" → "Web Service"
   - Connect your backend repository

2. **Configure Service**
   ```
   Name: cscore-backend
   Environment: Python 3
   Build Command: pip install -r requirements.txt
   Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT
   ```

3. **Environment Variables**
   ```
   DATABASE_URL=postgresql://...
   AWS_ACCESS_KEY_ID=...
   AWS_SECRET_ACCESS_KEY=...
   SAGEMAKER_ENDPOINT=...
   ```

---

### Option 3: AWS (Enterprise Deployment)

For production-grade deployment with your existing AWS infrastructure.

#### Frontend (AWS Amplify):

1. **Install AWS Amplify CLI**
   ```bash
   npm install -g @aws-amplify/cli
   amplify configure
   ```

2. **Initialize Amplify**
   ```bash
   amplify init
   amplify add hosting
   amplify publish
   ```

#### Backend (AWS ECS/Fargate):

1. **Containerize FastAPI**
   Create `Dockerfile`:
   ```dockerfile
   FROM python:3.9
   WORKDIR /app
   COPY requirements.txt .
   RUN pip install -r requirements.txt
   COPY . .
   CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
   ```

2. **Deploy to ECS**
   - Create ECR repository
   - Build and push Docker image
   - Create ECS service with Fargate
   - Configure load balancer

#### Database (AWS RDS):

1. Create PostgreSQL instance
2. Configure security groups
3. Update DATABASE_URL in environment

#### AI Models (AWS SageMaker):

1. Deploy IndicBERT model to SageMaker endpoint
2. Configure IAM roles and permissions
3. Update SAGEMAKER_ENDPOINT in environment

---

## 🔧 Backend Integration Steps

### 1. Set Up FastAPI Backend

Create your FastAPI application structure:

```python
# main.py
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-frontend-url.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/upload")
async def upload_document(file: UploadFile = File(...)):
    # Process PDF and trigger AI analysis
    # Return analysis ID for polling
    pass

@app.get("/api/analysis/{analysis_id}")
async def get_analysis(analysis_id: str):
    # Return analysis results
    pass

@app.post("/api/auth/register")
async def register(user_data: dict):
    # Create user account
    pass

@app.post("/api/auth/login")
async def login(credentials: dict):
    # Authenticate and return JWT token
    pass
```

### 2. Update Frontend API Calls

In your Next.js app, create an API client:

```typescript
// lib/api.ts
const API_URL = process.env.NEXT_PUBLIC_API_URL

export async function uploadDocument(file: File, token: string) {
  const formData = new FormData()
  formData.append('file', file)
  
  const response = await fetch(`${API_URL}/api/upload`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  })
  
  return response.json()
}

export async function getAnalysis(analysisId: string, token: string) {
  const response = await fetch(`${API_URL}/api/analysis/${analysisId}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
  
  return response.json()
}
```

### 3. Database Setup

```sql
-- Create users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    company VARCHAR(255),
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create analyses table
CREATE TABLE analyses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    file_name VARCHAR(255),
    file_url TEXT,
    status VARCHAR(50),
    score INTEGER,
    risk_level VARCHAR(50),
    risk_flags JSONB,
    created_at TIMESTAMP DEFAULT NOW(),
    completed_at TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_user_id ON analyses(user_id);
CREATE INDEX idx_status ON analyses(status);
```

---

## 🔐 Security Best Practices

### Environment Variables

**Never commit these to Git:**

```env
# .env.local (Next.js)
NEXT_PUBLIC_API_URL=https://api.cscore.com
DATABASE_URL=postgresql://user:password@host:5432/cscore
JWT_SECRET=your-super-secret-key
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
SAGEMAKER_ENDPOINT=your-sagemaker-endpoint
```

### Authentication

1. **Use JWT tokens** with short expiration (1 hour)
2. **Implement refresh tokens** for extended sessions
3. **Hash passwords** with bcrypt (cost factor >= 12)
4. **Enable HTTPS** everywhere (automatic on Vercel/Render)
5. **Implement rate limiting** to prevent abuse

### File Upload Security

1. **Validate file types** (only PDF)
2. **Limit file size** (max 50MB)
3. **Scan for malware** before processing
4. **Store in secure S3 bucket** with encryption
5. **Generate unique filenames** to prevent overwrites

---

## 📊 Monitoring & Analytics

### Vercel Analytics (Automatic)

- Page views
- Performance metrics
- Web vitals

### Custom Monitoring

Add to your backend:

```python
# monitoring.py
import sentry_sdk
from sentry_sdk.integrations.fastapi import FastApiIntegration

sentry_sdk.init(
    dsn="your-sentry-dsn",
    integrations=[FastApiIntegration()],
    traces_sample_rate=1.0,
)
```

### Logging

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

logger = logging.getLogger(__name__)
```

---

## 🧪 Testing Before Production

### 1. Frontend Tests

```bash
# Run build
npm run build

# Test production build locally
npm start

# Check for build errors
npm run lint
```

### 2. Backend Tests

```bash
# Run pytest
pytest tests/

# Check API endpoints
curl https://your-api.com/health
```

### 3. Load Testing

Use tools like:
- Apache Bench
- k6
- Artillery

Example:
```bash
ab -n 1000 -c 10 https://your-api.com/api/upload
```

---

## 📱 Performance Optimization

### Next.js Optimizations

1. **Enable Image Optimization**
   - Use Next.js Image component
   - Configure image domains

2. **Enable Compression**
   ```javascript
   // next.config.js
   module.exports = {
     compress: true,
   }
   ```

3. **Configure Caching**
   - Set proper cache headers
   - Use ISR for static pages

### Database Optimization

1. **Add indexes** on frequently queried columns
2. **Use connection pooling**
3. **Enable query caching**
4. **Regular VACUUM** on PostgreSQL

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Install dependencies
        run: npm install
      - name: Build
        run: npm run build
      - name: Deploy to Vercel
        run: vercel --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

---

## 📝 Post-Deployment

### 1. Verify Deployment

- [ ] All pages load correctly
- [ ] Forms submit properly
- [ ] Authentication works
- [ ] File upload functions
- [ ] Results display correctly
- [ ] Mobile responsiveness
- [ ] SSL certificate active
- [ ] Analytics tracking

### 2. Monitor First 24 Hours

- Watch error logs
- Check performance metrics
- Monitor API response times
- Review user feedback

### 3. Set Up Backups

- Database: Daily automated backups
- Files: S3 versioning enabled
- Code: Git repository

---

## 🆘 Troubleshooting

### Common Issues

**Build Fails:**
- Check Node.js version (18+)
- Clear node_modules and reinstall
- Check for TypeScript errors

**API Connection Issues:**
- Verify CORS configuration
- Check environment variables
- Ensure HTTPS is used

**Database Connection Fails:**
- Verify DATABASE_URL format
- Check firewall rules
- Ensure SSL is configured

**Slow Performance:**
- Enable caching
- Optimize database queries
- Use CDN for static assets

---

## 📞 Support

For deployment assistance:
- Email: devops@cscore.com
- Slack: #deployment-help
- Docs: docs.cscore.com

---

**Good luck with your deployment! 🚀**
