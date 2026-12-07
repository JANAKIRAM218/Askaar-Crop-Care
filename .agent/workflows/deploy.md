---
description: How to deploy the Askaar Crop Care application
---

# Deployment Guide for Askaar Crop Care

This guide covers deploying both the Next.js web application and the Node.js API.

## Overview

Your project structure:
- **Web App**: `apps/web` (Next.js 14)
- **Admin App**: `apps/admin` (Next.js)
- **API**: `api` (Node.js/Express with MongoDB)

---

## Option 1: Deploy to Vercel (Recommended for Next.js)

### Prerequisites
1. Create a Vercel account at https://vercel.com
2. Install Vercel CLI: `npm i -g vercel`

### Deploy Web App to Vercel

// turbo
1. Navigate to the web app directory:
```bash
cd apps/web
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. For production deployment:
```bash
vercel --prod
```

### Configure Environment Variables on Vercel

1. Go to your project on Vercel Dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add the following variables:
   - `NEXT_PUBLIC_API_URL` = Your deployed API URL (e.g., `https://your-api.herokuapp.com/api/v1`)
   - `NEXT_PUBLIC_SITE_TITLE` = "Askaar Crop Care"

### Important Vercel Configuration

Create `vercel.json` in `apps/web/`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "regions": ["bom1"]
}
```

---

## Option 2: Deploy API to Railway/Render

### Deploy to Railway (Recommended)

1. Go to https://railway.app and sign up
2. Click **New Project** → **Deploy from GitHub repo**
3. Select your repository
4. Configure the service:
   - **Root Directory**: `api`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

5. Add Environment Variables:
   - `MONGODB_URI` = Your MongoDB connection string
   - `JWT_ACCESS_SECRET` = Random secure string
   - `JWT_REFRESH_SECRET` = Random secure string
   - `JWT_ACCESS_EXPIRES` = 15m
   - `JWT_REFRESH_EXPIRES` = 7d
   - `API_PORT` = 4000
   - `FRONTEND_URL` = Your Vercel web app URL
   - `ADMIN_URL` = Your admin app URL
   - `NODE_ENV` = production

### Deploy to Render

1. Go to https://render.com and sign up
2. Click **New** → **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Name**: askaar-api
   - **Root Directory**: `api`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free or Starter

5. Add the same environment variables as above

---

## Option 3: Deploy to Heroku

### Deploy API to Heroku

// turbo
1. Install Heroku CLI:
```bash
npm install -g heroku
```

2. Login to Heroku:
```bash
heroku login
```

3. Create a new Heroku app:
```bash
heroku create askaar-api
```

4. Add MongoDB (using MongoDB Atlas):
```bash
heroku config:set MONGODB_URI="your_mongodb_connection_string"
```

5. Set other environment variables:
```bash
heroku config:set JWT_ACCESS_SECRET="your_secret_here"
heroku config:set JWT_REFRESH_SECRET="your_secret_here"
heroku config:set FRONTEND_URL="https://your-vercel-app.vercel.app"
```

6. Create a `Procfile` in the `api` directory:
```
web: npm start
```

7. Deploy:
```bash
git subtree push --prefix api heroku main
```

---

## Option 4: Deploy to VPS (DigitalOcean/AWS/Linode)

### Prerequisites
- A VPS with Ubuntu 20.04+
- SSH access to your server
- Domain name (optional but recommended)

### Setup Server

1. SSH into your server:
```bash
ssh root@your-server-ip
```

2. Update system:
```bash
apt update && apt upgrade -y
```

3. Install Node.js 20:
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs
```

4. Install PM2 (Process Manager):
```bash
npm install -g pm2
```

5. Install Nginx:
```bash
apt install -y nginx
```

### Deploy API

1. Clone your repository:
```bash
cd /var/www
git clone https://github.com/yourusername/askaar-crop-care.git
cd askaar-crop-care/api
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
nano .env
```
Add your production environment variables.

4. Start with PM2:
```bash
pm2 start npm --name "askaar-api" -- start
pm2 save
pm2 startup
```

### Deploy Next.js Web App

1. Navigate to web directory:
```bash
cd /var/www/askaar-crop-care/apps/web
```

2. Install dependencies and build:
```bash
npm install
npm run build
```

3. Start with PM2:
```bash
pm2 start npm --name "askaar-web" -- start
pm2 save
```

### Configure Nginx

1. Create Nginx config for API:
```bash
nano /etc/nginx/sites-available/askaar-api
```

Add:
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

2. Create Nginx config for Web App:
```bash
nano /etc/nginx/sites-available/askaar-web
```

Add:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

3. Enable sites:
```bash
ln -s /etc/nginx/sites-available/askaar-api /etc/nginx/sites-enabled/
ln -s /etc/nginx/sites-available/askaar-web /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

4. Setup SSL with Let's Encrypt:
```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d yourdomain.com -d www.yourdomain.com
certbot --nginx -d api.yourdomain.com
```

---

## MongoDB Setup

### Option 1: MongoDB Atlas (Recommended)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Create a database user
4. Whitelist your IP (or 0.0.0.0/0 for all IPs)
5. Get your connection string
6. Update `MONGODB_URI` in your environment variables

### Option 2: Self-hosted MongoDB

If using VPS, install MongoDB:
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-6.0.list
apt update
apt install -y mongodb-org
systemctl start mongod
systemctl enable mongod
```

---

## Pre-Deployment Checklist

### 1. Environment Variables
- [ ] Set all required environment variables
- [ ] Update API URLs to production URLs
- [ ] Generate secure JWT secrets
- [ ] Configure MongoDB connection

### 2. Security
- [ ] Enable CORS with specific origins (not *)
- [ ] Use HTTPS in production
- [ ] Secure API endpoints with authentication
- [ ] Rate limiting configured
- [ ] Environment variables not committed to Git

### 3. Performance
- [ ] Enable Next.js production optimizations
- [ ] Configure CDN for static assets (optional)
- [ ] Database indexes created
- [ ] Image optimization enabled

### 4. Testing
- [ ] Test API endpoints
- [ ] Test web app functionality
- [ ] Test admin panel
- [ ] Verify database connections
- [ ] Check error handling

---

## Quick Start: Vercel + Railway (Easiest)

This is the fastest way to deploy:

### Step 1: Deploy API to Railway
1. Go to https://railway.app
2. Click "Start a New Project" → "Deploy from GitHub repo"
3. Select your repo and set root directory to `api`
4. Add environment variables
5. Deploy!

### Step 2: Deploy Web to Vercel
1. Go to https://vercel.com
2. Click "Add New Project" → Import your GitHub repo
3. Set root directory to `apps/web`
4. Add environment variable: `NEXT_PUBLIC_API_URL` = Your Railway API URL
5. Deploy!

### Step 3: Update CORS
Update your API's CORS configuration to allow your Vercel domain.

---

## Troubleshooting

### Build Fails on Vercel
- Check Node.js version compatibility
- Ensure all dependencies are in `package.json`
- Check build logs for specific errors

### API Connection Issues
- Verify `NEXT_PUBLIC_API_URL` is correct
- Check CORS configuration
- Ensure API is running and accessible

### Database Connection Fails
- Verify MongoDB connection string
- Check IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions

### Environment Variables Not Working
- Restart the deployment after adding variables
- Prefix client-side variables with `NEXT_PUBLIC_`
- Check variable names match exactly

---

## Monitoring & Maintenance

### Vercel
- Check deployment logs in Vercel dashboard
- Monitor function execution times
- Set up alerts for errors

### Railway/Render
- Monitor resource usage
- Check application logs
- Set up health checks

### PM2 (VPS)
```bash
pm2 status          # Check status
pm2 logs            # View logs
pm2 restart all     # Restart all apps
pm2 monit           # Monitor resources
```

---

## Continuous Deployment

### GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-web:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: ./apps/web
```

---

## Cost Estimates

### Free Tier (Good for starting)
- **Vercel**: Free (Hobby plan)
- **Railway**: $5/month credit (Free tier available)
- **MongoDB Atlas**: Free (512MB)
- **Total**: ~$0-5/month

### Production Ready
- **Vercel Pro**: $20/month
- **Railway**: $10-20/month
- **MongoDB Atlas**: $9/month (Shared cluster)
- **Total**: ~$40-50/month

### Enterprise
- **VPS (DigitalOcean)**: $12-24/month
- **MongoDB Atlas**: $57/month (Dedicated)
- **CDN (Cloudflare)**: Free-$20/month
- **Total**: ~$70-100/month

---

## Support

For deployment issues:
1. Check the platform's documentation
2. Review deployment logs
3. Verify environment variables
4. Test locally with production build: `npm run build && npm start`
