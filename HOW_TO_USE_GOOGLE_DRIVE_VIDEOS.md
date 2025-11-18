# How to Use Google Drive Videos on Your Website

## ✅ Important: Make Video Public First!

**Before the video will work, you MUST make it publicly accessible:**

1. **Go to your Google Drive**
2. **Right-click on the video file**
3. **Select "Share"**
4. **Click "Change to anyone with the link"**
5. **Set permission to "Viewer"**
6. **Click "Done"**

⚠️ **Without this step, the video won't play on your website!**

---

## 🎯 How to Add Google Drive Video

### Step 1: Get the File ID

From your Google Drive sharing link:
```
https://drive.google.com/file/d/1gpDG3MLM-m2oJzM5sBJ6cB9IrY9bvT5e/view?usp=sharing
```

The **File ID** is: `1gpDG3MLM-m2oJzM5sBJ6cB9IrY9bvT5e` (the part between `/d/` and `/view`)

### Step 2: Add to Your Website

In `app/page.tsx`, add your video like this:

```tsx
{
  kpi: 'Your Video Title',
  metric: 'Video Description',
  thumbnail: '/images/videos/your-thumbnail.jpg', // Thumbnail image
  videoId: '1gpDG3MLM-m2oJzM5sBJ6cB9IrY9bvT5e', // Google Drive file ID
  platform: 'google-drive', // Important: use 'google-drive'
}
```

---

## 📝 Complete Example

```tsx
{
  kpi: 'My Campaign Video',
  metric: 'Product Launch Campaign',
  thumbnail: '/images/videos/campaign-thumbnail.jpg',
  videoId: '1gpDG3MLM-m2oJzM5sBJ6cB9IrY9bvT5e',
  platform: 'google-drive',
}
```

---

## 🖼️ Getting a Thumbnail

### Option 1: Use a Screenshot
1. Play your video in Google Drive
2. Take a screenshot of a good frame
3. Save it to `public/images/videos/`
4. Use that as your thumbnail

### Option 2: Use an Image from Your Project
1. Use any relevant image from your project
2. Save it to `public/images/videos/`
3. Reference it in the thumbnail field

---

## ⚠️ Important Notes

1. **Video Must Be Public:**
   - The video MUST be set to "Anyone with the link can view"
   - Otherwise, it won't play on your website

2. **File Size:**
   - Large videos may load slowly
   - Consider compressing or using YouTube/Vimeo for better performance

3. **Format:**
   - Google Drive supports: MP4, MOV, AVI, and other common formats
   - MP4 is recommended for best compatibility

---

## 🔧 Troubleshooting

### Video not playing?
- ✅ Check if video is set to "Anyone with the link can view"
- ✅ Verify the file ID is correct
- ✅ Make sure `platform: 'google-drive'` is set

### Thumbnail not showing?
- ✅ Check if image file exists in `public/images/videos/`
- ✅ Verify the image path is correct
- ✅ Make sure image format is supported (JPG, PNG, WebP)

### Video loads but doesn't play?
- ✅ Check video format (MP4 works best)
- ✅ Try opening the video directly in Google Drive to verify it works
- ✅ Check browser console for errors (F12)

---

## 🎬 Your Video is Already Added!

I've already added your Google Drive video to the showreel section with:
- **File ID:** `1gpDG3MLM-m2oJzM5sBJ6cB9IrY9bvT5e`
- **Platform:** `google-drive`

**Just make sure:**
1. ✅ Video is set to "Anyone with the link can view" in Google Drive
2. ✅ Add a thumbnail image (or it will use the Parinamaya thumbnail as placeholder)
3. ✅ Update the title/description if needed

---

## 📚 Supported Platforms

Your website now supports:
- ✅ YouTube
- ✅ Vimeo
- ✅ Behance (Adobe CCV)
- ✅ Google Drive
- ✅ Self-hosted videos

