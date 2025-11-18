# How to Add the Parinamaya Cover Image

## 📸 Step-by-Step Instructions

### Step 1: Save the Image
1. **Right-click on the image** you want to use
2. Select **"Save image as..."** or **"Save picture as..."**
3. **Save it to:** `public/images/videos/`
4. **Name it:** `parinamaya-thumbnail.jpg` (or `.png` if it's a PNG file)

**Full path should be:**
```
C:\Users\Mudipa\Desktop\smart ads\public\images\videos\parinamaya-thumbnail.jpg
```

### Step 2: Update the Code (Already Done!)
The code is already updated to use:
```tsx
thumbnail: '/images/videos/parinamaya-thumbnail.jpg'
```

### Step 3: If Your Image Has a Different Name
If you saved it with a different name (like `parinamaya-cover.png`), update line 268 in `app/page.tsx`:

```tsx
thumbnail: '/images/videos/your-actual-filename.jpg', // Change this to match your file
```

---

## ✅ Quick Checklist

- [ ] Image saved to `public/images/videos/` folder
- [ ] Image named `parinamaya-thumbnail.jpg` (or update code with your filename)
- [ ] Refresh your browser to see the new thumbnail

---

## 🎯 Supported Image Formats

- ✅ JPG/JPEG (`.jpg`, `.jpeg`)
- ✅ PNG (`.png`)
- ✅ WebP (`.webp`) - Recommended for best performance

---

## 📝 Example File Structure

```
public/
  images/
    videos/
      parinamaya-thumbnail.jpg  ← Your image here
      README.md
```

---

## 🔄 After Saving

Once you save the image, the thumbnail will automatically appear in your website's showreel section!

