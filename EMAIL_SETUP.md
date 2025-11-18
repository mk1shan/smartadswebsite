# Email Setup Guide

The contact form now sends emails directly through your website! Here's how to configure it for `info@smartadsglobal.com`.

## 📧 Setup Instructions

### Step 1: Find Your Email Hosting Provider

First, you need to know who hosts your email (`info@smartadsglobal.com`). Common providers:
- **Google Workspace** (Gmail for business)
- **Microsoft 365** (Outlook for business)
- **cPanel/WHM** (common with web hosting)
- **Zoho Mail**
- **Other email hosting services**

### Step 2: Get SMTP Settings

Contact your email hosting provider or check their documentation for SMTP settings. Common settings:

**For Google Workspace (Gmail for Business):**
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=info@smartadsglobal.com
SMTP_PASS=your-app-password
SMTP_FROM=info@smartadsglobal.com
SMTP_SECURE=false
```

**For Microsoft 365 (Outlook for Business):**
```env
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_USER=info@smartadsglobal.com
SMTP_PASS=your-password
SMTP_FROM=info@smartadsglobal.com
SMTP_SECURE=false
```

**For cPanel/WHM (Most Web Hosting):**
```env
SMTP_HOST=mail.smartadsglobal.com
SMTP_PORT=587
SMTP_USER=info@smartadsglobal.com
SMTP_PASS=your-email-password
SMTP_FROM=info@smartadsglobal.com
SMTP_SECURE=false
```

**For Zoho Mail:**
```env
SMTP_HOST=smtp.zoho.com
SMTP_PORT=587
SMTP_USER=info@smartadsglobal.com
SMTP_PASS=your-password
SMTP_FROM=info@smartadsglobal.com
SMTP_SECURE=false
```

### Step 3: Create a `.env.local` file

Create a file named `.env.local` in the root directory with your SMTP settings:

```env
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=info@smartadsglobal.com
SMTP_PASS=your-email-password
SMTP_FROM=info@smartadsglobal.com
SMTP_SECURE=false
```

### Step 4: Get App Password (if using Google Workspace/Gmail)

1. Go to your [Google Account](https://myaccount.google.com/)
2. Click **Security** in the left sidebar
3. Enable **2-Step Verification** if not already enabled
4. Go to **App Passwords** (under 2-Step Verification)
5. Select **Mail** and **Other (Custom name)**
6. Enter "Smart Ads Website" as the name
7. Click **Generate**
8. Copy the 16-character password
9. Use this password in `SMTP_PASS` (not your regular Gmail password)

### Step 5: How to Find Your SMTP Settings

You can use other email services by changing the SMTP settings:

**If you don't know your SMTP settings:**

1. **Check with your web hosting provider** - They usually provide email hosting
2. **Check your domain registrar** - They might host your email
3. **Check your email client settings** - If you use Outlook/Thunderbird, check the account settings
4. **Contact your IT/admin** - If someone else manages your email

**Common SMTP host formats:**
- `mail.yourdomain.com`
- `smtp.yourdomain.com`
- `mail.smartadsglobal.com`
- `smtp.smartadsglobal.com`

### Step 6: Test the Form

1. Start your development server: `npm run dev`
2. Fill out the contact form on your website
3. Submit the form
4. Check `info@smartadsglobal.com` for the email

## ✅ What Happens Now

- When users submit the contact form, emails are sent directly to `info@smartadsglobal.com`
- No need to open email clients - everything happens on your website
- Users see a success message after submission
- Form automatically resets after successful submission

## 🔒 Security Notes

- Never commit `.env.local` to git (it's already in `.gitignore`)
- Use App Passwords, not your regular email password
- Keep your SMTP credentials secure

## 🐛 Troubleshooting

**Email not sending?**
- Check that all environment variables are set correctly
- Verify your SMTP credentials are correct
- Check your email service's security settings
- Look at the browser console and server logs for errors

**Getting authentication errors?**
- Make sure you're using an App Password (for Gmail)
- Verify 2-Step Verification is enabled
- Check that SMTP_USER and SMTP_PASS are correct

