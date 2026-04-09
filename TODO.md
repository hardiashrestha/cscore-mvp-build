# Render Deployment TODO

## Current Status
✅ **Frontend fully analyzed and Render-ready** (Next.js scripts perfect, no code changes needed)

## Deployment Steps

### 1. GitHub Pre-requisite [COMPLETED]
- [x] Git initialized
- [x] Files staged
- [x] Initial commit (master → rename to main)
- [x] .env.example created
- [ ] **MANUAL:** Create GitHub repo (e.g., cscore-mvp-frontend)
  - New repo on github.com (public)
  - `git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git`
  - `git branch -M main`
  - `git push -u origin main`

### 2. Environment Setup [COMPLETED]
- [x] .env.example created: NEXT_PUBLIC_API_URL placeholder
- [ ] Note: Add real backend URL post-deploy if available

### 3. Render Deployment [PENDING]
```
1. Go to https://render.com → New → Web Service
2. Connect GitHub repo
3. Node environment
4. Build: npm install && npm run build
5. Start: npm start
6. Deploy!
```

### 4. Post-Deploy [PENDING]
- [ ] Test all pages: /, /login, /upload, /dashboard, /results/1
- [ ] Add env vars if backend ready
- [ ] Custom domain (optional)

### 5. Backend (Separate) [FUTURE]
- Deploy FastAPI backend repo to Render (Python)
- Update NEXT_PUBLIC_API_URL
- Integrate real APIs

**Estimated time: 10-15 minutes**
