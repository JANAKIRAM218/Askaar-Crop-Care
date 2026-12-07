# 🚀 Render Deployment - Essential Environment Variables

## ✅ Required Environment Variables (Minimum for deployment)

Add these environment variables in Render dashboard:

### 1. Database
```
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/askaar?retryWrites=true&w=majority
```
**Where to get:** MongoDB Atlas Dashboard → Database → Connect → Connect your application

### 2. JWT Security
```
JWT_ACCESS_SECRET=your_random_32_character_secret_here
JWT_REFRESH_SECRET=different_random_32_character_secret
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
```
**How to generate secrets:**
```powershell
# Windows PowerShell
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | % {[char]$_})
```

### 3. Server Configuration
```
API_PORT=4000
NODE_ENV=production
```

### 4. CORS - Frontend URLs (Add after deploying frontend)
```
FRONTEND_URL=https://your-app.vercel.app
ADMIN_URL=https://your-admin.vercel.app
```
**Note:** You can add these later after deploying to Vercel

---

## ❌ NOT Required (Translation features disabled)

The following are **NOT needed** for deployment:
- ❌ `OPENAI_API_KEY` - Translation disabled
- ❌ `GOOGLE_API_KEY` - Translation disabled
- ❌ `GEMINI_API_KEY` - Translation disabled

The app will work perfectly without these! Translation features will simply be disabled.

---

## 📋 Copy-Paste Ready Format

```env
MONGODB_URI=mongodb+srv://...your-connection-string...
JWT_ACCESS_SECRET=your_generated_secret_32_chars
JWT_REFRESH_SECRET=different_generated_secret_32
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
API_PORT=4000
NODE_ENV=production
FRONTEND_URL=https://your-app.vercel.app
ADMIN_URL=https://your-admin.vercel.app
```

---

## 🔧 Optional Environment Variables

### Email (Only if you want email functionality)
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@askaar.com
```

### File Storage (Only if using AWS S3)
```env
S3_ENDPOINT=
S3_BUCKET=askaar-uploads
S3_KEY=
S3_SECRET=
S3_REGION=us-east-1
```

### WhatsApp (Only if using WhatsApp integration)
```env
WA_NUMBER=919812345678
```

---

## 🎯 Render Deployment Steps

1. **Fill Basic Info:**
   - Name: `askaar-api`
   - Language: Node
   - Branch: main
   - Region: Singapore

2. **Set Root Directory:**
   ```
   api
   ```

3. **Build Command:**
   ```
   npm run build
   ```
   *(This will install dependencies and compile TypeScript)*

4. **Start Command:**
   ```
   npm start
   ```

5. **Add Environment Variables:**
   - Click "Add Environment Variable"
   - Add each variable from the "Required" list above
   - Skip the "NOT Required" ones

6. **Choose Instance Type:**
   - Free ($0) - For testing
   - Starter ($7) - For production

7. **Deploy!**

---

## ✅ What Works Without Translation API Keys

- ✅ All product pages
- ✅ Testimonials
- ✅ Contact forms
- ✅ Admin panel
- ✅ Dealer inquiries
- ✅ Authentication
- ✅ Database operations
- ✅ File uploads
- ✅ All core functionality

## ❌ What Doesn't Work (Not critical)

- ❌ AI-powered translation (manual translations still work via JSON files)
- ❌ Dynamic language switching using AI

**Note:** Your app has static translations in JSON files (`en.json`, `te.json`, `hi.json`, `kn.json`), so language switching still works! Only the AI-powered dynamic translation is disabled.

---

## 🔍 Verification

After deployment, check the Render logs. You should see:
```
✓ Server started successfully
✓ MongoDB connected
⚠ Translation features disabled (no API key)
```

This is **normal and expected**! Your app will work perfectly.

---

## 💡 Pro Tips

1. **MongoDB Atlas IP Whitelist:**
   - Go to MongoDB Atlas → Network Access
   - Add IP: `0.0.0.0/0` (Allow from anywhere)
   - Or add Render's IP addresses

2. **Generate Strong Secrets:**
   - Use different secrets for ACCESS and REFRESH
   - Never reuse secrets across environments
   - Keep them at least 32 characters

3. **Test Locally First:**
   - Copy `.env.example` to `.env`
   - Fill in your values
   - Run `npm start` in the `api` folder
   - Verify it works before deploying

4. **After Deployment:**
   - Copy the Render URL (e.g., `https://askaar-api.onrender.com`)
   - Add to Vercel as `NEXT_PUBLIC_API_URL`
   - Update `FRONTEND_URL` in Render after Vercel deployment

---

## 🆘 Troubleshooting

**"MongoDB connection failed"**
- Check connection string is correct
- Verify IP whitelist in MongoDB Atlas
- Ensure database user has read/write permissions

**"JWT secret missing"**
- Make sure JWT_ACCESS_SECRET and JWT_REFRESH_SECRET are set
- They should be different values

**"Port already in use"**
- Don't set PORT variable (Render sets this automatically)
- Use API_PORT=4000 instead

---

**Ready to deploy?** You only need 8 environment variables to get started! 🚀
