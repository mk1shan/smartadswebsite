# ⚡ Quick Start: Deploy to Hostinger with GitHub

## 🎯 **Simple 3-Step Process**

### **Step 1: Push to GitHub** (One-time setup)

```bash
# In your project folder
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/smart-ads-website.git
git push -u origin main
```

### **Step 2: Set Up VPS** (One-time setup)

1. **SSH into your Hostinger VPS:**
   ```bash
   ssh root@YOUR_VPS_IP
   ```

2. **Install Node.js:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
   apt install -y nodejs
   npm install -g pm2
   ```

3. **Clone and set up:**
   ```bash
   mkdir -p /var/www/smart-ads
   cd /var/www/smart-ads
   git clone https://github.com/YOUR_USERNAME/smart-ads-website.git .
   npm install
   ```

4. **Create .env file:**
   ```bash
   nano .env.production
   ```
   Add your SMTP settings (see HOSTINGER_DEPLOYMENT.md)

5. **Build and start:**
   ```bash
   npm run build
   pm2 start npm --name "smart-ads" -- start
   pm2 save
   ```

6. **Set up Nginx and SSL** (see full guide)

### **Step 3: Update Website** (Every time you make changes)

**On your computer:**
```bash
git add .
git commit -m "Your update"
git push origin main
```

**On your VPS (SSH):**
```bash
cd /var/www/smart-ads
git pull origin main
npm install
npm run build
pm2 restart smart-ads
```

**Or use the deploy script:**
```bash
cd /var/www/smart-ads
chmod +x deploy.sh
./deploy.sh
```

---

## 📋 **What You Need**

- ✅ Hostinger VPS (not shared hosting)
- ✅ GitHub account
- ✅ Domain name (smartadsglobal.com)
- ✅ SSH access to VPS

---

## 🆘 **Need Help?**

See `HOSTINGER_DEPLOYMENT.md` for detailed step-by-step instructions.

