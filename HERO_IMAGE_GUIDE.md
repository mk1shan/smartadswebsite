# Hero Image Creation Guide for Smart Ads

## 🎨 Image Style & Vibe

Create a futuristic, AI-themed hero image with:
- **Electric blue and soft cyan accents** (glowing elements)
- **Minimalist, clean aesthetic** (Apple-level)
- **Holographic/glassmorphism effects**
- **3D rendered elements** (floating shapes, geometric patterns)
- **Soft gradients and glows**
- **White/very light grey background**

## 📐 Image Specifications

### Recommended Dimensions

**Desktop Hero Image:**
- **Width:** 1920px (Full HD)
- **Height:** 1080px (16:9 aspect ratio)
- **Or:** 1200px × 800px (3:2 aspect ratio)
- **File Format:** WebP (best) or JPG
- **File Size:** Under 500KB (optimized)
- **Resolution:** 72-96 DPI (web standard)

**Mobile Optimized:**
- **Width:** 800px
- **Height:** 600px
- **File Size:** Under 200KB

### Alternative Sizes (for different sections)
- **Hero Background:** 1920×1080px
- **Floating Element:** 800×800px (square, transparent PNG)
- **3D Shapes:** 400×400px (transparent PNG)

## 🛠️ How to Create the Image

### Option 1: AI Image Generators (Recommended)

**Midjourney:**
```
Prompt: "Futuristic AI video ad studio hero image, electric blue holographic elements, floating 3D geometric shapes, minimalist design, soft cyan glows, white background, cinematic lighting, glassmorphism effects, Apple-level minimalism, 16:9 aspect ratio, high quality, 4k"
```

**DALL-E 3 (ChatGPT Plus):**
```
Prompt: "Create a minimalist futuristic hero image for an AI video ad studio. Features: electric blue glowing holographic video frames floating in space, soft cyan accents, clean white background, 3D geometric shapes, glassmorphism effects, Apple-style minimalism, cinematic lighting, 16:9 aspect ratio"
```

**Stable Diffusion:**
```
Prompt: "futuristic AI studio hero, electric blue holographic UI elements, floating video frames, minimalist design, soft cyan glows, white background, glassmorphism, 3D rendered, cinematic, Apple minimalism, 16:9"
Negative: "dark, cluttered, harsh colors, low quality"
```

**Leonardo.ai:**
- Use model: "Leonardo Diffusion XL"
- Style: "Cinematic" or "Minimalist"
- Aspect Ratio: 16:9
- Prompt: Similar to above

### Option 2: Design Tools

**Figma/Adobe Illustrator:**
1. Create 1920×1080px artboard
2. Add white/light grey background
3. Design floating 3D blue shapes
4. Add glassmorphism effects (blur, transparency)
5. Add electric blue glows
6. Export as WebP or optimized JPG

**Blender (3D):**
1. Create simple geometric shapes
2. Apply electric blue materials with emission
3. Add soft lighting
4. Render with transparent background
5. Composite in Photoshop/Figma

### Option 3: Stock Images + Editing

**Sources:**
- Unsplash (search: "futuristic", "holographic", "AI")
- Pexels
- Adobe Stock

**Edit with:**
- Photoshop: Add blue glows, glassmorphism effects
- Canva: Use futuristic templates, add blue accents
- Figma: Add floating elements, glows

## 🎯 Image Elements to Include

### Must-Have Elements:
1. **Floating Video Frames** - Holographic, translucent rectangles
2. **Electric Blue Glows** - Soft, luminous blue light
3. **3D Geometric Shapes** - Cubes, spheres, or abstract forms
4. **Glassmorphism Cards** - Frosted glass effect
5. **Soft Gradients** - Subtle blue-to-white transitions

### Optional Elements:
- Abstract human silhouette
- Circuit board patterns (subtle)
- Data visualization elements
- Floating particles or light rays

## 📝 Text Overlay Suggestions

### Headline Options:
1. "AI-Powered Video Ads That Look Like They Cost a Fortune."
2. "Turn Ideas Into Cinematic Video Ads. In Days, Not Months."
3. "Where AI Meets Cinematic Excellence"
4. "The Future of Video Advertising is Here"

### Sub-headline Options:
1. "Smart Ads transforms your product into high-converting video ads for global audiences."
2. "Cinematic quality. AI speed. Fraction of the cost."
3. "From concept to campaign in 48 hours."

## 📁 File Organization

Save your images in:
```
public/
  images/
    hero/
      hero-desktop.webp (1920×1080)
      hero-mobile.webp (800×600)
      hero-elements/
        floating-shape-1.png (transparent)
        floating-shape-2.png (transparent)
```

## 🚀 Optimization Tips

1. **Compress Images:**
   - Use TinyPNG or Squoosh
   - Target: Under 500KB for desktop
   - Target: Under 200KB for mobile

2. **Format:**
   - WebP (best compression, modern browsers)
   - JPG (fallback, wider compatibility)
   - PNG (only for transparent elements)

3. **Lazy Loading:**
   - Already implemented in Next.js Image component
   - Images load only when needed

## 🎨 Color Palette for Image

- **Electric Blue:** `#2196F3` (RGB: 33, 150, 243)
- **Soft Cyan:** `#00BCD4` (RGB: 0, 188, 212)
- **Background:** `#FFFFFF` or `#F5F7FA` (very light grey)
- **Glow:** Use 30-50% opacity blue overlays

## ✅ Checklist

- [ ] Image created in 1920×1080px (or 1200×800px)
- [ ] File size under 500KB
- [ ] Electric blue accents visible
- [ ] Minimalist, clean design
- [ ] Optimized for web (WebP or compressed JPG)
- [ ] Mobile version created (800×600px)
- [ ] Saved to `/public/images/hero/` folder

## 🔗 Quick Links

- **Midjourney:** https://midjourney.com
- **Leonardo.ai:** https://leonardo.ai
- **TinyPNG:** https://tinypng.com
- **Squoosh:** https://squoosh.app
- **Unsplash:** https://unsplash.com/s/photos/futuristic

