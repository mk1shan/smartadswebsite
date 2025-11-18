# How to Add Videos to Your Website

This guide explains how to add videos to your Smart Ads website using your existing components.

## 📹 Video Components Overview

Your website has **3 main ways** to display videos:

1. **VideoThumbnail** - Single video with thumbnail (used in Showreel section)
2. **ProductVideoShowcase** - Grid of videos with descriptions (used in Products section)
3. **VideoModal** - Modal popup that plays videos (automatically used by VideoThumbnail)

---

## 🎯 Method 1: Add Videos to Showreel Section

**Location:** `app/page.tsx` (around line 263)

### For YouTube Videos:

```tsx
{
  kpi: '+37% CTR',                    // Performance metric (optional)
  metric: 'Click-Through Rate',       // Metric description (optional)
  thumbnail: 'https://your-image-url.com/thumbnail.jpg',  // Thumbnail image URL
  videoId: 'YOUR_YOUTUBE_VIDEO_ID',  // YouTube video ID (from URL)
  platform: 'youtube'                 // Platform type
}
```

**How to get YouTube Video ID:**
- YouTube URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- Video ID: `dQw4w9WgXcQ` (the part after `v=`)

### For Vimeo Videos:

```tsx
{
  kpi: '+37% CTR',
  metric: 'Click-Through Rate',
  thumbnail: 'https://your-image-url.com/thumbnail.jpg',
  videoId: 'YOUR_VIMEO_VIDEO_ID',    // Vimeo video ID
  platform: 'vimeo'                   // Platform type
}
```

**How to get Vimeo Video ID:**
- Vimeo URL: `https://vimeo.com/123456789`
- Video ID: `123456789` (the number in the URL)

### For Self-Hosted Videos (MP4, WebM, etc.):

```tsx
{
  kpi: '+37% CTR',
  metric: 'Click-Through Rate',
  thumbnail: 'https://your-image-url.com/thumbnail.jpg',
  videoUrl: 'https://your-domain.com/videos/video.mp4',  // Direct video URL
  platform: 'self-hosted'                                 // Platform type
}
```

### Example: Adding a New Video

Edit `app/page.tsx` and find the array starting at line 264:

```tsx
<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
  {[
    // Add your new video here:
    { 
      kpi: '+50% Sales', 
      metric: 'Sales Increase',
      thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
      videoId: 'YOUR_NEW_VIDEO_ID',
      platform: 'youtube'
    },
    // ... existing videos
  ].map((item, index) => (
    // ... rest of code
  ))}
</div>
```

---

## 🎬 Method 2: Add Videos to Product Videos Section

**Location:** `app/page.tsx` (around line 335)

This method shows videos with titles and descriptions in a grid layout.

### Example:

```tsx
<ProductVideoShowcase
  products={[
    {
      id: '1',                                    // Unique ID
      title: 'E-commerce Product Launch',         // Video title
      description: 'Cinematic product showcase',  // Video description
      thumbnail: 'https://your-image-url.com/thumbnail.jpg',
      videoId: 'YOUR_YOUTUBE_VIDEO_ID',
      platform: 'youtube',                        // 'youtube' | 'vimeo' | 'self-hosted'
      category: 'E-commerce',                     // Optional category tag
      kpi: '+37% CTR',                           // Optional performance metric
      metric: 'Click-Through Rate'                // Optional metric description
    },
    {
      id: '2',
      title: 'Another Video',
      description: 'Video description here',
      thumbnail: 'https://your-image-url.com/thumbnail2.jpg',
      videoId: 'ANOTHER_VIDEO_ID',
      platform: 'youtube',
      category: 'SaaS',
      kpi: '4.2x ROAS',
      metric: 'Return on Ad Spend'
    },
    // Add more videos...
  ]}
  columns={3}  // Number of columns: 2, 3, or 4
/>
```

---

## 📸 Thumbnail Images

### Option 1: Use Image URLs
- Upload images to a service like:
  - Unsplash (free stock photos)
  - Your own server/CDN
  - Image hosting service

### Option 2: Use Local Images
1. Put images in `public/images/videos/` folder
2. Reference them as: `/images/videos/thumbnail.jpg`

### Recommended Thumbnail Size:
- **Aspect Ratio:** 16:9 (width:height)
- **Recommended Size:** 1280x720px or 1920x1080px
- **Format:** JPG or WebP (for better performance)

---

## 🎥 Complete Example: Adding a YouTube Video

### Step 1: Get Your Video Information
- YouTube URL: `https://www.youtube.com/watch?v=abc123xyz`
- Video ID: `abc123xyz`
- Thumbnail: Use YouTube thumbnail or create custom one

### Step 2: Add to Showreel Section

In `app/page.tsx`, find line 264 and add:

```tsx
{
  kpi: '+60% Engagement',
  metric: 'Engagement Rate',
  thumbnail: 'https://img.youtube.com/vi/abc123xyz/maxresdefault.jpg', // YouTube thumbnail
  videoId: 'abc123xyz',
  platform: 'youtube'
}
```

### Step 3: Save and Test
- Save the file
- The video will appear in the Showreel section
- Click the thumbnail to open video in a modal

---

## 🔧 Advanced: Custom Video Modal

The `VideoModal` component automatically handles:
- ✅ Opening/closing animations
- ✅ YouTube/Vimeo embedding
- ✅ Self-hosted video playback
- ✅ Keyboard shortcuts (ESC to close)
- ✅ Mobile responsive design

You don't need to modify it unless you want custom behavior.

---

## 📝 Quick Reference

### VideoThumbnail Props:
```tsx
<VideoThumbnail
  thumbnail="string"        // Required: Image URL
  videoId="string"          // Optional: YouTube/Vimeo ID
  videoUrl="string"         // Optional: Direct video URL
  platform="youtube"        // Optional: 'youtube' | 'vimeo' | 'self-hosted'
  kpi="string"              // Optional: Performance metric
  metric="string"           // Optional: Metric description
  className="string"        // Optional: Additional CSS classes
/>
```

### ProductVideoShowcase Props:
```tsx
<ProductVideoShowcase
  products={[...]}          // Required: Array of video objects
  columns={3}               // Optional: 2, 3, or 4 columns
  showTitle={true}          // Optional: Show section title
/>
```

---

## 🚀 Best Practices

1. **Optimize Thumbnails:**
   - Use WebP format when possible
   - Compress images (aim for <200KB)
   - Use 16:9 aspect ratio

2. **Video Hosting:**
   - **YouTube/Vimeo:** Best for performance (free hosting)
   - **Self-hosted:** More control but requires CDN for good performance

3. **Performance:**
   - Videos load lazily (only when clicked)
   - Thumbnails are optimized with Next.js Image component
   - Modal opens on-demand (doesn't slow page load)

4. **Accessibility:**
   - Always provide descriptive thumbnails
   - Include alt text in image URLs
   - Use meaningful KPIs and metrics

---

## ❓ Troubleshooting

### Video not playing?
- Check if `videoId` or `videoUrl` is correct
- Verify `platform` matches your video source
- For YouTube: Make sure video is not private/restricted

### Thumbnail not showing?
- Check image URL is accessible
- Verify image format (JPG, PNG, WebP)
- Check browser console for errors

### Modal not opening?
- Check browser console for JavaScript errors
- Verify VideoModal component is imported
- Make sure `isOpen` state is working

---

## 📚 Need Help?

- Check `components/VideoThumbnail.tsx` for thumbnail component
- Check `components/VideoModal.tsx` for modal component
- Check `components/ProductVideoShowcase.tsx` for showcase component
