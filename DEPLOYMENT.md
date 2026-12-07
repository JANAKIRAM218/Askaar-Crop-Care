# 🚀 Quick Deployment Guide

## Fastest Way to Deploy (Recommended)

### 1️⃣ Deploy API to Railway (5 minutes)

1. Go to [Railway.app](https://railway.app)
2. Sign in with GitHub
3. Click **"New Project"** → **"Deploy from GitHub repo"**
4. Select this repository
5. Click **"Add variables"** and add:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_ACCESS_SECRET=your_random_secret_key
   JWT_REFRESH_SECRET=your_random_secret_key
   FRONTEND_URL=https://your-app.vercel.app
   NODE_ENV=production
   ```
6. Railway will auto-deploy! Copy your API URL (e.g., `https://askaar-api.up.railway.app`)

### 2️⃣ Deploy Web App to Vercel (3 minutes)

1. Go to [Vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click **"Add New Project"** → Import this repository
4. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: `apps/web`
5. Add Environment Variables:
   ```
   NEXT_PUBLIC_API_URL=https://your-railway-api-url.up.railway.app/api/v1
   NEXT_PUBLIC_SITE_TITLE=Askaar Crop Care
   ```
6. Click **"Deploy"**! 🎉

### 3️⃣ Update CORS in API

After deployment, update your API's CORS settings to allow your Vercel domain.

---

## 📋 Pre-Deployment Checklist

- [ ] MongoDB Atlas account created and cluster set up
- [ ] All environment variables ready
- [ ] Code pushed to GitHub
- [ ] `.env` file NOT committed (check `.gitignore`)
- [ ] Production build tested locally: `npm run build`

---

## 🧪 Test Production Build Locally

### Windows:
```powershell
.\scripts\build-production.ps1
cd apps\web
npm start
```

### Linux/Mac:
```bash
chmod +x scripts/build-production.sh
./scripts/build-production.sh
cd apps/web
npm start
```

Then visit `http://localhost:3000`

---

## 🔧 Environment Variables Needed

### For API (Railway/Heroku):
```env
MONGODB_URI=mongodb+srv://...
JWT_ACCESS_SECRET=random_secret_here
JWT_REFRESH_SECRET=random_secret_here
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
API_PORT=4000
FRONTEND_URL=https://your-vercel-app.vercel.app
ADMIN_URL=https://your-admin-app.vercel.app
NODE_ENV=production
```

### For Web App (Vercel):
```env
NEXT_PUBLIC_API_URL=https://your-api-url.railway.app/api/v1
NEXT_PUBLIC_SITE_TITLE=Askaar Crop Care
```

---

## 🆘 Troubleshooting

### Build fails on Vercel
- Make sure Node version is 20.x
- Check `package.json` has all dependencies
- Review build logs in Vercel dashboard

### API not connecting
- Verify `NEXT_PUBLIC_API_URL` is correct
- Check CORS settings in API
- Ensure API is running (check Railway logs)

### Database connection error
- Verify MongoDB connection string
- Check IP whitelist (use `0.0.0.0/0` for all IPs)
- Ensure database user has read/write permissions

---

## 📚 Full Documentation

For detailed deployment instructions, see:
- [Complete Deployment Guide](.agent/workflows/deploy.md)
- Use command: `/deploy` to view the full workflow

---

## 💰 Cost Estimate

**Free Tier (Perfect for starting):**
- Vercel: Free
- Railway: $5 credit/month (Free tier)
- MongoDB Atlas: Free (512MB)
- **Total: $0-5/month**

**Production Ready:**
- Vercel Pro: $20/month
- Railway: $10-20/month  
- MongoDB Atlas: $9/month
- **Total: ~$40-50/month**

---

## 🎯 Quick Commands

```bash
# Build for production (Windows)
.\scripts\build-production.ps1

# Build for production (Linux/Mac)
./scripts/build-production.sh

# Deploy to Vercel (from apps/web)
vercel --prod

# View deployment guide
# Type: /deploy
```

---

## 📞 Support

If you encounter issues:
1. Check the [Full Deployment Guide](.agent/workflows/deploy.md)
2. Review platform documentation (Vercel/Railway)
3. Check deployment logs
4. Verify all environment variables are set correctly

---

**Ready to deploy? Start with Railway + Vercel combo above! 🚀**
