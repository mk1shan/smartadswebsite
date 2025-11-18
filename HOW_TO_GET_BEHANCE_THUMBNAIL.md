# How to Get Behance Thumbnail Image URL

## 🖼️ Method 1: Right-Click on the Image (Not the Link)

1. **Go to your Behance project page:**
   - https://www.behance.net/gallery/234879573/Parinamaya-Raavan-show-campaign-video

2. **Find the main project cover image** (the large image at the top)

3. **Right-click DIRECTLY on the image** (not on any buttons, links, or text)
   - Make sure your cursor is over the actual image pixels
   - You should see options like:
     - "Open image in new tab"
     - "Copy image"
     - "Copy image address"
     - "Save image as..."

4. **Select "Copy image address"** or **"Copy image URL"**

5. **Paste it** - The URL should look like:
   ```
   https://mir-s3-cdn-cf.behance.net/project_modules/1400/[numbers].jpg
   ```

---

## 🔍 Method 2: Using Browser DevTools

1. **Open your Behance project page**

2. **Press F12** (or Right-click → Inspect)

3. **Go to Elements tab**

4. **Click the element selector tool** (top-left icon in DevTools, or press Ctrl+Shift+C)

5. **Click on the project cover image** on the page

6. **In DevTools, find the `<img>` tag** that's highlighted

7. **Look for the `src` attribute** - it will show the image URL

8. **Right-click on the URL** → Copy

---

## 🎯 Method 3: Open Image in New Tab

1. **Right-click on the image** → **"Open image in new tab"**

2. **The image will open in a new tab**

3. **Copy the URL from the address bar**

4. **Use that URL** as your thumbnail

---

## ⚠️ Common Issues

### If you see link options (like in your screenshot):
- ❌ You're right-clicking on a **link** or **button**, not the image
- ✅ **Solution:** Move your cursor to the center of the actual image and right-click there

### If the image doesn't have right-click options:
- Try **Method 2** (DevTools) instead
- Or **Method 3** (Open in new tab)

---

## 📝 Quick Steps Summary

1. ✅ Go to Behance project
2. ✅ Find the main cover image
3. ✅ Right-click **ON THE IMAGE** (not links/buttons)
4. ✅ Select "Copy image address"
5. ✅ Paste into your code

---

## 🎬 For Your Parinamaya Video

Once you get the image URL, update it in `app/page.tsx`:

```tsx
{
  kpi: 'Parinamaya', 
  metric: 'Raavan Show Campaign Video',
  thumbnail: 'PASTE_YOUR_IMAGE_URL_HERE',  // ← Paste the URL here
  videoId: 'Ix9NYoEWdEW',
  platform: 'adobe-ccv',
}
```

The image URL should start with `https://mir-s3-cdn-cf.behance.net/...`

