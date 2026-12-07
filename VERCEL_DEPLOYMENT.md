# Vercel Deployment Configuration for Askaar Crop Care

## Important: Monorepo Setup

This project is a **monorepo** with multiple apps. When deploying to Vercel, you need to configure it properly.

## Option 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Import Project
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New Project"**
3. Import your GitHub repository

### Step 2: Configure Root Directory
**IMPORTANT**: Set the **Root Directory** to `apps/web`

This tells Vercel to build only the web app, not the entire monorepo.

### Step 3: Framework Detection
Vercel should auto-detect **Next.js**. If not, select it manually.

### Step 4: Build Settings
Leave these as default (Vercel will auto-detect):
- **Build Command**: `npm run build` (auto-detected)
- **Output Directory**: `.next` (auto-detected)
- **Install Command**: `npm install` (auto-detected)

### 4. Configure Environment Variables
1. Go to **Settings** > **Environment Variables**.
2. Add the following variable:
   - **Key**: `NEXT_PUBLIC_API_URL`
   - **Value**: `https://askaar-crop-care.onrender.com/api/v1` (Production)
     *Use `http://localhost:4000/api/v1` for development*
3. Add the following variable:
   - **Key**: `NEXT_PUBLIC_SITE_TITLE`
   - **Value**: `Askaar Crop Care`

### Step 5: Deploy
Click **"Deploy"** and wait for the build to complete!

---

## Option 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Navigate to Web App
```bash
cd apps/web
```

### Step 3: Login
```bash
vercel login
```

### Step 4: Deploy
```bash
vercel
```

Follow the prompts:
- **Set up and deploy**: Yes
- **Which scope**: Select your account
- **Link to existing project**: No (first time) or Yes (subsequent deploys)
- **Project name**: askaar-web (or your preferred name)
- **Directory**: `./` (you're already in apps/web)

### Step 5: Deploy to Production
```bash
vercel --prod
```

---

## Common Issues & Solutions

### Issue 1: "Command exited with 1"
**Cause**: Vercel is trying to build from root directory instead of `apps/web`

**Solution**: 
- In Vercel Dashboard → Project Settings → General
- Set **Root Directory** to `apps/web`
- Redeploy

### Issue 2: Build fails with module not found
**Cause**: Dependencies not installed correctly

**Solution**:
- Check that all dependencies are in `apps/web/package.json`
- Ensure `node_modules` is not in `.gitignore` (it should be)
- Clear Vercel cache and redeploy

### Issue 3: Environment variables not working
**Cause**: Variables not set or incorrect prefix

**Solution**:
- Client-side variables MUST start with `NEXT_PUBLIC_`
- Set variables in Vercel Dashboard → Project Settings → Environment Variables
- Redeploy after adding variables

### Issue 4: Chunk loading errors
**Cause**: Dynamic imports or webpack configuration issues

**Solution**:
- Already fixed in `apps/web/next.config.js`
- Ensure latest code is pushed to GitHub
- Clear browser cache

---

## Vercel Project Settings Checklist

Go to your project in Vercel Dashboard → Settings:

### General
- [x] **Root Directory**: `apps/web`
- [x] **Framework Preset**: Next.js
- [x] **Node.js Version**: 20.x (auto-detected)

### Environment Variables
- [x] `NEXT_PUBLIC_API_URL` = Your API URL
- [x] `NEXT_PUBLIC_SITE_TITLE` = Askaar Crop Care

### Git
- [x] **Production Branch**: main
- [x] **Auto-deploy**: Enabled

### Build & Development Settings
- [x] **Build Command**: `npm run build` (auto)
- [x] **Output Directory**: `.next` (auto)
- [x] **Install Command**: `npm install` (auto)

---

## Deployment Workflow

1. **Make changes locally**
2. **Test build**: `npm run build` in `apps/web`
3. **Commit changes**: `git commit -am "Your message"`
4. **Push to GitHub**: `git push`
5. **Vercel auto-deploys** (if auto-deploy enabled)
6. **Monitor deployment** in Vercel Dashboard

---

## Manual Redeploy

If you need to manually trigger a deployment:

### Via Dashboard
1. Go to Vercel Dashboard
2. Select your project
3. Click **"Deployments"** tab
4. Click **"Redeploy"** on the latest deployment

### Via CLI
```bash
cd apps/web
vercel --prod
```

---

## Troubleshooting Build Errors

### Step 1: Check Build Logs
- Go to Vercel Dashboard → Deployments
- Click on the failed deployment
- Read the build logs carefully

### Step 2: Test Locally
```bash
cd apps/web
npm run build
```

If it fails locally, fix the errors before pushing.

### Step 3: Check Dependencies
```bash
cd apps/web
npm install
```

### Step 4: Clear Vercel Cache
In Vercel Dashboard:
- Settings → General
- Scroll to "Build & Development Settings"
- Click "Clear Cache"
- Redeploy

---

## Success Indicators

✅ Build completes without errors
✅ Deployment shows "Ready" status
✅ Preview URL loads correctly
✅ Production URL works
✅ No console errors in browser
✅ All pages accessible
✅ API calls working (if API is deployed)

---

## Next Steps After Successful Deployment

1. **Test the deployment** thoroughly
2. **Add custom domain** (optional)
3. **Set up SSL** (automatic with Vercel)
4. **Configure redirects** if needed
5. **Monitor analytics** in Vercel Dashboard

---

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Support](https://vercel.com/support)
