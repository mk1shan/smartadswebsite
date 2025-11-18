# 🚀 Deploy Smart Ads to Hostinger with GitHub

This guide will help you deploy your Next.js website to Hostinger and set up GitHub for easy updates.

---

## 📋 **STEP 1: Check Your Hostinger Plan**

### **Option A: Hostinger VPS (Recommended)**
- ✅ Full Node.js support
- ✅ API routes will work
- ✅ Contact form will function
- ✅ More control

### **Option B: Hostinger Shared Hosting**
- ⚠️ May not support Node.js
- ❌ API routes might not work
- ⚠️ Contact form may need alternative solution

**Check your plan:** Log into Hostinger → Check if you have "VPS" or "Shared Hosting"

---

## 🔧 **STEP 2: Set Up GitHub Repository**

### **2.1 Initialize Git (if not done)**

```bash
# In your project folder
git init
git add .
git commit -m "Initial commit - Smart Ads website"
```

### **2.2 Create GitHub Repository**

1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Name it: `smart-ads-website`
4. Make it **Private** (or Public)
5. **Don't** initialize with README
6. Click "Create repository"

### **2.3 Push to GitHub**

```bash
# Add your GitHub repository (replace with your username)
git remote add origin https://github.com/YOUR_USERNAME/smart-ads-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🖥️ **STEP 3: Deploy to Hostinger VPS**

### **3.1 Connect to Your VPS via SSH**

**Windows (PowerShell):**
```powershell
ssh root@YOUR_VPS_IP
```

**Or use PuTTY:**
- Download PuTTY
- Enter your VPS IP
- Port: 22
- Connect

### **3.2 Install Node.js on VPS**

```bash
# Update system
apt update && apt upgrade -y

# Install Node.js 18 (LTS)
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# Verify installation
node --version  # Should show v18.x.x
npm --version
```

### **3.3 Install PM2 (Process Manager)**

```bash
npm install -g pm2
```

### **3.4 Install Nginx (Web Server)**

```bash
apt install -y nginx
systemctl start nginx
systemctl enable nginx
```

### **3.5 Clone Your GitHub Repository**

```bash
# Create app directory
mkdir -p /var/www/smart-ads
cd /var/www/smart-ads

# Clone your repository
git clone https://github.com/YOUR_USERNAME/smart-ads-website.git .

# Install dependencies
npm install
```

### **3.6 Set Up Environment Variables**

```bash
# Create .env file
nano .env.production
```

**Add your SMTP settings:**
```env
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=info@smartadsglobal.com
SMTP_PASS=@Ishani1970
SMTP_FROM=info@smartadsglobal.com
SMTP_SECURE=true
```

**Save:** `Ctrl + X`, then `Y`, then `Enter`

### **3.7 Build and Start Your App**

```bash
# Build the Next.js app
npm run build

# Start with PM2
pm2 start npm --name "smart-ads" -- start

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
# (Follow the instructions it shows)
```

### **3.8 Configure Nginx Reverse Proxy**

```bash
# Create Nginx config
nano /etc/nginx/sites-available/smart-ads
```

**Add this configuration:**
```nginx
server {
    listen 80;
    server_name smartadsglobal.com www.smartadsglobal.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**Save and enable:**
```bash
# Create symlink
ln -s /etc/nginx/sites-available/smart-ads /etc/nginx/sites-enabled/

# Test Nginx config
nginx -t

# Reload Nginx
systemctl reload nginx
```

### **3.9 Set Up SSL (HTTPS) with Let's Encrypt**

```bash
# Install Certbot
apt install -y certbot python3-certbot-nginx

# Get SSL certificate
certbot --nginx -d smartadsglobal.com -d www.smartadsglobal.com

# Follow the prompts:
# - Enter your email
# - Agree to terms
# - Choose to redirect HTTP to HTTPS
```

**Auto-renewal (already set up by Certbot):**
```bash
# Test renewal
certbot renew --dry-run
```

---

## 🔄 **STEP 4: Set Up GitHub Auto-Deployment**

### **4.1 Create Deployment Script**

On your VPS, create a deployment script:

```bash
nano /var/www/smart-ads/deploy.sh
```

**Add this script:**
```bash
#!/bin/bash

# Navigate to app directory
cd /var/www/smart-ads

# Pull latest changes from GitHub
git pull origin main

# Install dependencies (if package.json changed)
npm install

# Build the application
npm run build

# Restart the application with PM2
pm2 restart smart-ads

echo "Deployment completed successfully!"
```

**Make it executable:**
```bash
chmod +x /var/www/smart-ads/deploy.sh
```

### **4.2 Set Up GitHub Webhook (Optional - Advanced)**

For automatic deployment on every push:

1. **Install webhook receiver on VPS:**
```bash
npm install -g github-webhook-handler
```

2. **Create webhook server:**
```bash
nano /var/www/smart-ads/webhook.js
```

**Add this code:**
```javascript
var http = require('http')
var spawn = require('child_process').spawn
var createHandler = require('github-webhook-handler')
var handler = createHandler({ path: '/webhook', secret: 'YOUR_SECRET_KEY' })

http.createServer(function (req, res) {
  handler(req, res, function (err) {
    res.statusCode = 404
    res.end('no such location')
  })
}).listen(7777)

handler.on('push', function (event) {
  console.log('Received a push event for %s to %s',
    event.payload.repository.name,
    event.payload.ref)
  
  var deploy = spawn('sh', ['/var/www/smart-ads/deploy.sh'])
  deploy.stdout.on('data', function (data) {
    console.log('' + data)
  })
  deploy.stderr.on('data', function (data) {
    console.log('' + data)
  })
})
```

3. **Start webhook server with PM2:**
```bash
pm2 start /var/www/smart-ads/webhook.js --name "webhook"
pm2 save
```

4. **Configure Nginx for webhook:**
```bash
nano /etc/nginx/sites-available/smart-ads
```

**Add to server block:**
```nginx
location /webhook {
    proxy_pass http://localhost:7777;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}
```

5. **Add webhook in GitHub:**
   - Go to your GitHub repository
   - Settings → Webhooks → Add webhook
   - Payload URL: `http://YOUR_VPS_IP/webhook`
   - Content type: `application/json`
   - Secret: `YOUR_SECRET_KEY` (same as in webhook.js)
   - Events: Just the `push` event
   - Click "Add webhook"

---

## 📝 **STEP 5: Manual Deployment (Simple Method)**

If you don't want to set up webhooks, you can manually deploy:

### **On Your Local Computer:**

```bash
# Make changes to your code
# ...

# Commit changes
git add .
git commit -m "Update website"

# Push to GitHub
git push origin main
```

### **On Your VPS:**

```bash
# SSH into your VPS
ssh root@YOUR_VPS_IP

# Run deployment script
cd /var/www/smart-ads
./deploy.sh
```

**Or manually:**
```bash
cd /var/www/smart-ads
git pull origin main
npm install
npm run build
pm2 restart smart-ads
```

---

## 🔐 **STEP 6: Configure Domain DNS**

### **In Hostinger DNS Settings:**

1. Log into Hostinger
2. Go to **Domains** → **DNS Zone Editor**
3. Add/Update these records:

**A Record:**
- Name: `@`
- Value: `YOUR_VPS_IP`
- TTL: `3600`

**A Record (for www):**
- Name: `www`
- Value: `YOUR_VPS_IP`
- TTL: `3600`

**Wait 5-30 minutes** for DNS propagation.

---

## ✅ **STEP 7: Verify Everything Works**

1. **Check if app is running:**
   ```bash
   pm2 status
   pm2 logs smart-ads
   ```

2. **Test your website:**
   - Visit: `http://smartadsglobal.com`
   - Should redirect to HTTPS
   - Test contact form

3. **Check Nginx:**
   ```bash
   systemctl status nginx
   nginx -t
   ```

---

## 🔄 **UPDATING YOUR WEBSITE (Easy Method)**

### **Every time you want to update:**

1. **On your local computer:**
   ```bash
   # Make your changes
   # ...
   
   # Commit and push
   git add .
   git commit -m "Your update message"
   git push origin main
   ```

2. **On your VPS (SSH):**
   ```bash
   ssh root@YOUR_VPS_IP
   cd /var/www/smart-ads
   ./deploy.sh
   ```

**That's it!** Your website will update in 1-2 minutes.

---

## 🛠️ **TROUBLESHOOTING**

### **App not starting:**
```bash
pm2 logs smart-ads
pm2 restart smart-ads
```

### **Nginx errors:**
```bash
nginx -t
systemctl status nginx
tail -f /var/log/nginx/error.log
```

### **Port 3000 not accessible:**
```bash
# Check if app is running
pm2 status

# Check if port is open
netstat -tulpn | grep 3000
```

### **SSL certificate issues:**
```bash
certbot certificates
certbot renew
```

---

## 📊 **USEFUL COMMANDS**

```bash
# View app logs
pm2 logs smart-ads

# Restart app
pm2 restart smart-ads

# Stop app
pm2 stop smart-ads

# View app status
pm2 status

# View Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log

# Check disk space
df -h

# Check memory usage
free -h
```

---

## 🎯 **QUICK REFERENCE**

**Deploy updates:**
```bash
git push origin main  # On local
ssh root@VPS_IP       # Connect to VPS
cd /var/www/smart-ads
./deploy.sh           # Deploy
```

**Check app status:**
```bash
pm2 status
pm2 logs smart-ads
```

**Restart app:**
```bash
pm2 restart smart-ads
```

---

## ✅ **CHECKLIST**

- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] VPS access (SSH)
- [ ] Node.js installed on VPS
- [ ] PM2 installed
- [ ] Nginx installed and configured
- [ ] App cloned from GitHub
- [ ] Environment variables set
- [ ] App built and running
- [ ] SSL certificate installed
- [ ] Domain DNS configured
- [ ] Website accessible
- [ ] Contact form working
- [ ] Deployment script created

---

**🎉 Your website is now live on Hostinger with GitHub integration!**

**To update:** Just push to GitHub and run `./deploy.sh` on your VPS!

