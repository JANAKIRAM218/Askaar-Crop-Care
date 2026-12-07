# 📋 Deployment Checklist for Askaar Crop Care

Use this checklist to ensure a smooth deployment process.

## Pre-Deployment

### Code Preparation
- [ ] All features tested locally
- [ ] No console errors in browser
- [ ] All TypeScript errors resolved
- [ ] Code committed to Git
- [ ] Code pushed to GitHub/GitLab

### Environment Setup
- [ ] MongoDB Atlas account created
- [ ] MongoDB cluster created and running
- [ ] Database user created with read/write permissions
- [ ] Network access configured (IP whitelist or 0.0.0.0/0)
- [ ] Connection string obtained

### Security
- [ ] `.env` file in `.gitignore`
- [ ] No sensitive data in code
- [ ] JWT secrets generated (use: `openssl rand -base64 32`)
- [ ] CORS origins configured properly
- [ ] API rate limiting configured

### Build Test
- [ ] Production build tested locally
  ```powershell
  .\scripts\build-production.ps1
  ```
- [ ] No build errors
- [ ] Application runs with `npm start`
- [ ] All pages load correctly
- [ ] API endpoints working

---

## API Deployment (Railway/Render/Heroku)

### Railway Deployment
- [ ] Railway account created
- [ ] New project created from GitHub repo
- [ ] Root directory set to `api`
- [ ] Environment variables added:
  - [ ] `MONGODB_URI`
  - [ ] `JWT_ACCESS_SECRET`
  - [ ] `JWT_REFRESH_SECRET`
  - [ ] `JWT_ACCESS_EXPIRES`
  - [ ] `JWT_REFRESH_EXPIRES`
  - [ ] `API_PORT`
  - [ ] `FRONTEND_URL`
  - [ ] `ADMIN_URL`
  - [ ] `NODE_ENV=production`
- [ ] Deployment successful
- [ ] API URL copied (e.g., `https://askaar-api.up.railway.app`)
- [ ] Health check endpoint tested: `GET /api/v1/health`

### Alternative: Render Deployment
- [ ] Render account created
- [ ] New Web Service created
- [ ] GitHub repo connected
- [ ] Root directory set to `api`
- [ ] Build command: `npm install`
- [ ] Start command: `npm start`
- [ ] Environment variables added (same as Railway)
- [ ] Deployment successful

---

## Web App Deployment (Vercel)

### Vercel Setup
- [ ] Vercel account created
- [ ] GitHub connected to Vercel
- [ ] New project created
- [ ] Repository imported
- [ ] Framework detected as Next.js
- [ ] Root directory set to `apps/web`

### Environment Variables
- [ ] `NEXT_PUBLIC_API_URL` = `https://your-api-url/api/v1`
- [ ] `NEXT_PUBLIC_SITE_TITLE` = `Askaar Crop Care`
- [ ] Any other custom variables added

### Deployment
- [ ] Initial deployment successful
- [ ] Custom domain added (optional)
- [ ] SSL certificate active
- [ ] Deployment URL tested

---

## Post-Deployment Verification

### API Testing
- [ ] API is accessible at deployed URL
- [ ] Health endpoint responds: `GET /api/v1/health`
- [ ] Database connection working
- [ ] Authentication endpoints working
- [ ] CORS allows frontend domain
- [ ] Error handling working properly

### Web App Testing
- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Images load properly
- [ ] Forms submit successfully
- [ ] API calls working
- [ ] No console errors
- [ ] Mobile responsive design working
- [ ] All pages accessible

### Integration Testing
- [ ] Frontend can communicate with API
- [ ] User registration works
- [ ] User login works
- [ ] Protected routes working
- [ ] Data fetching from database works
- [ ] File uploads working (if applicable)

### Performance
- [ ] Page load time acceptable (< 3 seconds)
- [ ] Images optimized
- [ ] No memory leaks
- [ ] API response times acceptable

---

## Domain & SSL (Optional)

### Custom Domain Setup
- [ ] Domain purchased
- [ ] DNS records configured
- [ ] Domain added to Vercel
- [ ] SSL certificate issued
- [ ] HTTPS working
- [ ] HTTP redirects to HTTPS
- [ ] www redirects configured

### API Custom Domain (Optional)
- [ ] Subdomain created (e.g., api.yourdomain.com)
- [ ] DNS records configured
- [ ] Custom domain added to Railway/Render
- [ ] SSL certificate active

---

## Monitoring & Maintenance

### Monitoring Setup
- [ ] Error tracking configured (Sentry, optional)
- [ ] Uptime monitoring (UptimeRobot, optional)
- [ ] Analytics configured (Google Analytics, optional)
- [ ] Log aggregation setup

### Backups
- [ ] Database backup strategy in place
- [ ] MongoDB Atlas automated backups enabled
- [ ] Code backed up on GitHub

### Documentation
- [ ] Deployment process documented
- [ ] Environment variables documented
- [ ] API endpoints documented
- [ ] Team members have access

---

## Continuous Deployment (Optional)

### GitHub Actions
- [ ] `.github/workflows/deploy.yml` configured
- [ ] Vercel token added to GitHub secrets
- [ ] Railway token added to GitHub secrets
- [ ] Auto-deployment on push to main working
- [ ] Build status badge added to README

---

## Troubleshooting Checklist

If deployment fails, check:

### Build Failures
- [ ] Node.js version compatibility (20.x)
- [ ] All dependencies in `package.json`
- [ ] No TypeScript errors
- [ ] Build logs reviewed

### Runtime Errors
- [ ] Environment variables set correctly
- [ ] API URL correct in frontend
- [ ] Database connection string valid
- [ ] CORS configured properly

### Connection Issues
- [ ] API is running and accessible
- [ ] Firewall/security groups configured
- [ ] SSL certificates valid
- [ ] DNS propagated (can take 24-48 hours)

---

## Final Steps

- [ ] Test all functionality in production
- [ ] Notify team of deployment
- [ ] Update documentation with production URLs
- [ ] Monitor logs for first 24 hours
- [ ] Create rollback plan
- [ ] Celebrate successful deployment! 🎉

---

## Quick Reference

### Important URLs
- **Production Web**: https://your-app.vercel.app
- **Production API**: https://your-api.railway.app
- **MongoDB Atlas**: https://cloud.mongodb.com
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Railway Dashboard**: https://railway.app/dashboard

### Emergency Contacts
- Platform Support: Check respective platform docs
- Database Issues: MongoDB Atlas support
- DNS Issues: Domain registrar support

---

## Notes

Use this space to track deployment-specific information:

**Deployment Date**: _________________

**Deployed By**: _________________

**Production URLs**:
- Web: _________________
- API: _________________

**Issues Encountered**: 
_________________
_________________

**Resolution**:
_________________
_________________

---

**Remember**: Always test in a staging environment before deploying to production!
