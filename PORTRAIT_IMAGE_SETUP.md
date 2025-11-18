# Portrait Hero Image Setup Guide

## 📐 Image Specifications for Portrait Style

For the futuristic portrait image (like the one with helmet and glowing visor):

### Recommended Dimensions:

**Desktop Version:**
- **Width:** 800px - 1200px
- **Height:** 1200px - 1600px (portrait/vertical orientation)
- **Aspect Ratio:** 2:3 or 3:4 (portrait)
- **Format:** WebP (best) or PNG (for transparency)
- **File Size:** Under 400KB (optimized)
- **File Name:** `hero-desktop.webp` or `hero-desktop.png`

**Mobile Version (Optional):**
- **Width:** 600px
- **Height:** 800px
- **Format:** WebP or PNG
- **File Size:** Under 200KB
- **File Name:** `hero-mobile.webp` or `hero-mobile.png`

## 📁 Where to Place Your Image

1. Save your image to:
   ```
   public/images/hero/hero-desktop.webp
   ```

2. If you have a mobile version:
   ```
   public/images/hero/hero-mobile.webp
   ```

## 🎨 Image Style Tips

Your portrait image should have:
- ✅ **Portrait orientation** (taller than wide)
- ✅ **Clean background** (white/light grey works best)
- ✅ **Subject centered** or slightly off-center
- ✅ **Electric blue accents** (glowing elements)
- ✅ **High quality** (sharp, clear details)

## ✨ Current Layout

The hero section is now optimized for portrait images:
- **Left side:** Text content (headline, description, CTAs)
- **Right side:** Your portrait image (centered, properly sized)
- **Background:** Soft blue gradient (complements the image)
- **Text placement:** Subtle, doesn't overlap the image

## 🚀 Quick Steps

1. **Prepare your image:**
   - Resize to 800-1200px wide, 1200-1600px tall
   - Optimize with TinyPNG.com (compress to under 400KB)
   - Save as WebP or PNG

2. **Add to project:**
   - Copy image to `public/images/hero/hero-desktop.webp`

3. **That's it!** The website will automatically use it.

## 📝 Image Optimization

**Before uploading:**
- Use TinyPNG.com or Squoosh.app to compress
- Target file size: Under 400KB
- Keep quality high (80-90% is usually fine)

**If image is too large:**
- Reduce dimensions slightly
- Increase compression
- Convert to WebP format (smaller than PNG/JPG)

## 🎯 Text Placement

The text is positioned on the left side, so your portrait image on the right will have:
- ✅ No text overlay
- ✅ Full visibility
- ✅ Proper spacing
- ✅ Subtle blue glow effect (matches the image's aesthetic)

## 🔄 If Image Doesn't Appear

1. Check file path: `public/images/hero/hero-desktop.webp`
2. Check file name matches exactly (case-sensitive)
3. Restart dev server: `npm run dev`
4. Clear browser cache (Ctrl+Shift+R)

## 💡 Pro Tips

- **Transparent background:** Use PNG if your image has transparency
- **Solid background:** WebP is better (smaller file size)
- **Mobile optimization:** Create a slightly smaller version for mobile if file size is a concern
- **Test on mobile:** Make sure the image looks good on small screens too

