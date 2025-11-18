#!/bin/bash

# Smart Ads Website Deployment Script
# Run this script on your Hostinger VPS to deploy updates

echo "🚀 Starting deployment..."

# Navigate to app directory
cd /var/www/smart-ads || cd ~/smart-ads || {
    echo "❌ Error: App directory not found!"
    exit 1
}

# Pull latest changes from GitHub
echo "📥 Pulling latest changes from GitHub..."
git pull origin main || {
    echo "❌ Error: Failed to pull from GitHub!"
    exit 1
}

# Install dependencies (if package.json changed)
echo "📦 Installing dependencies..."
npm install || {
    echo "❌ Error: Failed to install dependencies!"
    exit 1
}

# Build the application
echo "🔨 Building Next.js application..."
npm run build || {
    echo "❌ Error: Build failed!"
    exit 1
}

# Restart the application with PM2
echo "🔄 Restarting application..."
pm2 restart smart-ads || pm2 start npm --name "smart-ads" -- start || {
    echo "❌ Error: Failed to restart application!"
    exit 1
}

# Save PM2 configuration
pm2 save

echo "✅ Deployment completed successfully!"
echo "🌐 Your website should be live now!"

# Show PM2 status
pm2 status

