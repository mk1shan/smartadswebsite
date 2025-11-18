# Video Optimization Guide for Smart Ads Website

## ✅ Best Practices for Fast Loading

### 1. **Use YouTube/Vimeo Embeds (Recommended)**
- **Why**: Videos are hosted on their CDN, not your server
- **Performance**: Zero impact on your site's loading speed
- **Bandwidth**: They handle all video delivery
- **Example**: Use `VideoThumbnail` component with `platform="youtube"`

### 2. **Lazy Loading**
- Videos only load when user clicks to play
- Thumbnail images load first (lightweight)
- Full video loads on demand

### 3. **Optimize Thumbnail Images**
- Use compressed JPG/WebP images
- Recommended size: 1280x720px (max)
- File size: Under 200KB per thumbnail
- Use Next.js `Image` component for automatic optimization

### 4. **Video File Optimization (If Self-Hosting)**
- **Format**: MP4 (H.264 codec) for best compatibility
- **Resolution**: 
  - Desktop: 1920x1080 (Full HD)
  - Mobile: 1280x720 (HD)
- **Bitrate**: 2-5 Mbps for good quality/size balance
- **Duration**: Keep videos under 60 seconds for web
- **File Size**: Aim for under 10MB per video

### 5. **Poster Images**
- Always use poster images for video elements
- Shows instantly while video loads
- Improves perceived performance

## 🚫 What to Avoid

1. **Don't autoplay videos with sound** (bad UX + performance)
2. **Don't load multiple videos at once** (use lazy loading)
3. **Don't self-host large video files** (use YouTube/Vimeo/CDN)
4. **Don't use uncompressed video formats** (AVI, MOV raw files)

## 📊 Performance Impact Comparison

| Method | Initial Load | User Experience | Recommended |
|--------|-------------|-----------------|-------------|
| YouTube/Vimeo Embed | ✅ 0KB | ⭐⭐⭐⭐⭐ | ✅ Yes |
| Self-hosted (optimized) | ⚠️ 2-5MB | ⭐⭐⭐⭐ | ⚠️ If needed |
| Self-hosted (unoptimized) | ❌ 20-50MB | ⭐⭐ | ❌ No |

## 🎯 Implementation Examples

### Using YouTube Embed (Best Performance)
```tsx
<VideoThumbnail
  thumbnail="/thumbnails/video1.jpg"
  videoId="dQw4w9WgXcQ" // YouTube video ID
  platform="youtube"
  kpi="+37% CTR"
  metric="Click-Through Rate"
/>
```

### Using Vimeo Embed
```tsx
<VideoThumbnail
  thumbnail="/thumbnails/video2.jpg"
  videoId="123456789" // Vimeo video ID
  platform="vimeo"
/>
```

### Self-Hosted Video (If Necessary)
```tsx
<VideoPlayer
  src="/videos/showreel.mp4"
  poster="/thumbnails/showreel-poster.jpg"
  thumbnail="/thumbnails/showreel-thumb.jpg"
  muted
  loop
/>
```

## 📝 Checklist Before Adding Videos

- [ ] Video is optimized (compressed, right format)
- [ ] Thumbnail image is under 200KB
- [ ] Using YouTube/Vimeo embed when possible
- [ ] Lazy loading enabled
- [ ] Poster image provided
- [ ] Video duration under 60 seconds
- [ ] Mobile-friendly format (responsive)
- [ ] No autoplay with sound

## 🔧 Tools for Video Optimization

1. **HandBrake** - Free video compression
2. **FFmpeg** - Command-line video processing
3. **Cloudinary** - Video hosting & optimization service
4. **Vercel Blob** - Video storage with CDN

## 💡 Pro Tips

1. **Use video thumbnails in grid layouts** - Only load full video on click
2. **Compress thumbnails** - Use WebP format for 30% smaller files
3. **CDN for self-hosted videos** - Use Vercel Blob, Cloudflare, or AWS CloudFront
4. **Progressive loading** - Show low-quality preview first, then HD
5. **Monitor Core Web Vitals** - Keep LCP under 2.5s

## 📈 Expected Performance

With optimized videos:
- **LCP (Largest Contentful Paint)**: < 2.5s ✅
- **FCP (First Contentful Paint)**: < 1.8s ✅
- **TTI (Time to Interactive)**: < 3.8s ✅
- **Total Page Weight**: < 2MB (without videos) ✅

Videos load on-demand, so they don't affect initial page load metrics!

