# 🚀 Deployment Guide for Smart Ads Website

## ⚠️ Important: Your App Needs Node.js

Your website uses **Next.js API routes** (`/api/contact` for email sending), which means you **need Node.js hosting**. Regular shared hosting (PHP-based) won't work.

---

## 🎯 **BEST OPTIONS (Recommended)**

### **Option 1: Vercel (⭐ BEST - Made for Next.js)**
**Why it's best:**
- ✅ Made by Next.js creators - perfect integration
- ✅ **FREE tier** available (more than enough for your site)
- ✅ Automatic GitHub deployment
- ✅ Built-in SSL, CDN, and performance optimization
- ✅ Zero configuration needed
- ✅ Supports API routes perfectly

**Steps:**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Sign up with GitHub
4. Click "Import Project"
5. Select your repository
6. Add environment variables (SMTP settings)
7. Deploy! (Takes 2 minutes)

**Cost:** FREE (or $20/month for Pro if you need more)

---

### **Option 2: Netlify (⭐ Also Great)**
**Why it's good:**
- ✅ FREE tier available
- ✅ Easy GitHub integration
- ✅ Good Next.js support
- ✅ Built-in forms (can replace your API route)

**Steps:**
1. Push to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Sign up with GitHub
4. Click "New site from Git"
5. Select repository
6. Build command: `npm run build`
7. Publish directory: `.next`
8. Add environment variables
9. Deploy!

**Cost:** FREE (or $19/month for Pro)

---

## 🏢 **HOSTINGER OPTIONS**

### **Option 3: Hostinger VPS (If you want Hostinger)**
**Requirements:**
- ✅ Need VPS plan (not shared hosting)
- ✅ Need to install Node.js yourself
- ✅ More technical setup required

**Steps:**
1. Get Hostinger VPS plan
2. SSH into your server
3. Install Node.js 18+
4. Install PM2 (process manager)
5. Clone your GitHub repo
6. Install dependencies: `npm install`
7. Build: `npm run build`
8. Start with PM2: `pm2 start npm --name "smart-ads" -- start`
9. Configure Nginx as reverse proxy
10. Set up SSL with Let's Encrypt

**Cost:** ~$4-10/month for VPS

**⚠️ Note:** This is more complex and requires server management knowledge.

---

### **Option 4: Hostinger Shared Hosting (NOT Recommended)**
**Problem:**
- ❌ Shared hosting doesn't support Node.js
- ❌ Your API routes won't work
- ❌ Contact form won't function

**Workaround (Static Export):**
You can convert to static site, but you'll lose:
- ❌ Contact form functionality (API route)
- ❌ Server-side features

**Not recommended** unless you're okay with losing the contact form.

---

## 📦 **GITHUB + DEPLOYMENT (Recommended Workflow)**

### **Step 1: Push to GitHub**

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Smart Ads website"

# Add GitHub remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/smart-ads.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### **Step 2: Deploy to Vercel (Easiest)**

1. **Go to [vercel.com](https://vercel.com)**
2. **Sign up with GitHub** (one-click)
3. **Click "Add New Project"**
4. **Import your GitHub repository**
5. **Configure:**
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build` (auto)
   - Output Directory: `.next` (auto)
6. **Add Environment Variables:**
   ```
   SMTP_HOST=smtp.hostinger.com
   SMTP_PORT=465
   SMTP_USER=info@smartadsglobal.com
   SMTP_PASS=@Ishani1970
   SMTP_FROM=info@smartadsglobal.com
   SMTP_SECURE=true
   ```
7. **Click "Deploy"**
8. **Done!** Your site will be live in 2 minutes

**Your site will be at:** `https://smart-ads.vercel.app` (or custom domain)

---

## 🔧 **SETTING UP CUSTOM DOMAIN (smartadsglobal.com)**

### **On Vercel:**
1. Go to your project settings
2. Click "Domains"
3. Add `smartadsglobal.com`
4. Add DNS records as instructed:
   - Type: `A` or `CNAME`
   - Value: (provided by Vercel)
5. Wait for DNS propagation (5-30 minutes)

### **On Hostinger (if using Hostinger DNS):**
1. Go to Hostinger DNS settings
2. Add CNAME record:
   - Name: `@` or `www`
   - Value: `cname.vercel-dns.com`
3. Or add A record (if provided by Vercel)

---

## 📝 **ENVIRONMENT VARIABLES SETUP**

Create `.env.local` file (for local development):
```env
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=info@smartadsglobal.com
SMTP_PASS=@Ishani1970
SMTP_FROM=info@smartadsglobal.com
SMTP_SECURE=true
```

**⚠️ Important:** 
- Never commit `.env.local` to GitHub (it's in `.gitignore`)
- Add environment variables in Vercel/Netlify dashboard
- Use different passwords for production

---

## 🎯 **RECOMMENDATION**

### **Best Choice: Vercel + GitHub**

**Why:**
1. ✅ **FREE** - Perfect for your needs
2. ✅ **Zero configuration** - Works out of the box
3. ✅ **Automatic deployments** - Push to GitHub = auto-deploy
4. ✅ **Perfect for Next.js** - Made by Next.js creators
5. ✅ **Fast & reliable** - Global CDN included
6. ✅ **SSL included** - HTTPS automatically
7. ✅ **Easy custom domain** - Connect smartadsglobal.com easily

**Workflow:**
```
1. Code locally
2. Push to GitHub
3. Vercel auto-deploys
4. Site updates automatically
```

---

## 🔄 **AUTOMATIC DEPLOYMENTS**

Once set up with GitHub + Vercel:
- ✅ Every push to `main` branch = automatic deployment
- ✅ Preview deployments for pull requests
- ✅ Rollback to previous versions easily
- ✅ No manual deployment needed

---

## 📊 **COMPARISON TABLE**

| Feature | Vercel | Netlify | Hostinger VPS | Hostinger Shared |
|---------|--------|---------|---------------|------------------|
| **Cost** | FREE | FREE | $4-10/mo | $2-5/mo |
| **Node.js** | ✅ Yes | ✅ Yes | ✅ Yes | ❌ No |
| **API Routes** | ✅ Yes | ✅ Yes | ✅ Yes | ❌ No |
| **Setup Time** | 2 min | 5 min | 30+ min | N/A |
| **GitHub Integration** | ✅ Yes | ✅ Yes | Manual | N/A |
| **SSL/HTTPS** | ✅ Auto | ✅ Auto | Manual | ✅ Yes |
| **CDN** | ✅ Global | ✅ Global | Manual | Limited |
| **Ease of Use** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ |

---

## 🚀 **QUICK START (Recommended)**

1. **Push code to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel:**
   - Go to vercel.com
   - Sign up with GitHub
   - Import repository
   - Add environment variables
   - Deploy!

3. **Connect domain:**
   - Add `smartadsglobal.com` in Vercel
   - Update DNS records
   - Wait 5-30 minutes

4. **Done!** 🎉

---

## ❓ **FAQ**

**Q: Can I use Hostinger shared hosting?**
A: No, it doesn't support Node.js. Your API routes won't work.

**Q: Is Vercel free forever?**
A: Yes, for personal/small business sites. Free tier includes:
- 100GB bandwidth/month
- Unlimited requests
- Automatic SSL
- Custom domains

**Q: What if I need more than free tier?**
A: Vercel Pro is $20/month and includes more bandwidth and features.

**Q: Can I switch from Vercel to Hostinger later?**
A: Yes, but you'd need VPS, not shared hosting.

**Q: Will my contact form work on Vercel?**
A: Yes! API routes work perfectly on Vercel.

---

## 📞 **NEED HELP?**

If you need help with deployment:
1. Check Vercel documentation: https://vercel.com/docs
2. Check Next.js deployment: https://nextjs.org/docs/deployment
3. Contact support if needed

---

## ✅ **CHECKLIST**

Before deploying:
- [ ] Code pushed to GitHub
- [ ] Environment variables ready
- [ ] Domain DNS access ready
- [ ] Test contact form locally
- [ ] Build works: `npm run build`

After deploying:
- [ ] Site loads correctly
- [ ] Contact form works
- [ ] SSL/HTTPS enabled
- [ ] Custom domain connected
- [ ] Test on mobile devices

---

**🎯 My Recommendation: Use Vercel + GitHub. It's the easiest, fastest, and best option for Next.js!**

