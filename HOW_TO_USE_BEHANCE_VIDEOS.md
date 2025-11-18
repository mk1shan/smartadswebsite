# How to Use Behance Videos on Your Website

Behance videos can be used on your website! Here's how:

## 🎯 Method 1: Extract Vimeo Video ID (Recommended)

Most Behance videos are hosted on Vimeo. Follow these steps:

### Step 1: Find Your Behance Video
1. Go to your Behance project
2. Click on the video you want to use
3. The video will open in a modal/lightbox

### Step 2: Get the Vimeo Video ID
1. **Right-click** on the video
2. Select **"Inspect"** or **"Inspect Element"** (Chrome/Edge) or **"Inspect Element"** (Firefox)
3. Look for the video iframe or source
4. You'll see a URL like: `https://player.vimeo.com/video/123456789`
5. The number `123456789` is your **Vimeo Video ID**

**OR**

1. Open the video in fullscreen
2. Check the browser's Network tab (F12 → Network)
3. Look for requests to `vimeo.com`
4. Find the video ID in the URL

### Step 3: Use in Your Website

In `app/page.tsx`, add your video like this:

```tsx
{
  kpi: '+50% Engagement',
  metric: 'Engagement Rate',
  thumbnail: 'https://your-thumbnail-url.com/image.jpg',  // Use Behance project thumbnail
  videoId: '123456789',  // Vimeo video ID from Behance
  platform: 'vimeo'      // Use 'vimeo' platform
}
```

---

## 🎯 Method 2: Direct Video URL (If Available)

If you can get the direct video file URL from Behance:

### Step 1: Get Direct Video URL
1. Open your Behance project
2. Right-click on the video → **"Inspect"**
3. In the Network tab, look for `.mp4` or `.webm` files
4. Copy the full video URL

### Step 2: Use in Your Website

```tsx
{
  kpi: '+50% Engagement',
  metric: 'Engagement Rate',
  thumbnail: 'https://your-thumbnail-url.com/image.jpg',
  videoUrl: 'https://mir-s3-cdn-cf.behance.net/project_modules/.../video.mp4',  // Direct video URL
  platform: 'self-hosted'  // Use 'self-hosted' platform
}
```

---

## 🎯 Method 3: Use Behance Project Thumbnail

You can use Behance project images as thumbnails:

1. Go to your Behance project
2. Right-click on the project cover image
3. Select **"Copy image address"** or **"Copy image URL"**
4. Use that URL as your thumbnail

**Example:**
```tsx
thumbnail: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/abc123.jpg'
```

---

## 📝 Complete Example

Here's a complete example adding a Behance video to your Showreel section:

**In `app/page.tsx` (around line 264):**

```tsx
<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
  {[
    // Your Behance video (using Vimeo)
    { 
      kpi: '+60% Views', 
      metric: 'Total Views',
      thumbnail: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/your-thumbnail.jpg',
      videoId: '123456789',  // Vimeo ID from Behance
      platform: 'vimeo'
    },
    // ... your other videos
  ].map((item, index) => (
    <motion.div key={index}>
      <VideoThumbnail
        thumbnail={item.thumbnail}
        videoId={item.videoId}
        platform={item.platform}
        kpi={item.kpi}
        metric={item.metric}
      />
    </motion.div>
  ))}
</div>
```

---

## 🎬 For Product Videos Section

**In `app/page.tsx` (around line 335):**

```tsx
<ProductVideoShowcase
  products={[
    {
      id: 'behance-1',
      title: 'My Behance Video Project',
      description: 'Description of your video project',
      thumbnail: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/thumbnail.jpg',
      videoId: '123456789',  // Vimeo ID
      platform: 'vimeo',
      category: 'Portfolio',
      kpi: '+60% Views',
      metric: 'Total Views'
    },
    // ... more videos
  ]}
  columns={3}
/>
```

---

## 🔍 Finding Video Information from Behance

### Quick Method:
1. **Open Behance project** → Click video
2. **Press F12** (Developer Tools)
3. **Go to Network tab**
4. **Filter by "Media"** or search for "vimeo"
5. **Look for video requests** - the ID will be in the URL

### Alternative Method:
1. **View page source** (Ctrl+U or Cmd+U)
2. **Search for "vimeo"** (Ctrl+F or Cmd+F)
3. **Find the video embed code**
4. **Extract the video ID** from the URL

---

## ⚠️ Important Notes

1. **Video Privacy:**
   - Make sure your Behance video is set to **public** or **unlisted**
   - Private videos won't work

2. **CORS Issues:**
   - If direct video URLs don't work, use the Vimeo method instead
   - Behance may block direct embedding from other domains

3. **Thumbnail Images:**
   - Behance images may have CORS restrictions
   - Consider downloading and hosting thumbnails on your own server
   - Or use a service like Cloudinary/Imgix to proxy the images

4. **Best Practice:**
   - **Use Method 1 (Vimeo ID)** - Most reliable
   - Behance videos are usually on Vimeo, so this works best

---

## 🚀 Quick Setup Steps

1. ✅ Find your Behance video
2. ✅ Extract Vimeo video ID (Method 1) or get direct URL (Method 2)
3. ✅ Get thumbnail image URL from Behance project
4. ✅ Add to your `app/page.tsx` file
5. ✅ Set `platform: 'vimeo'` (if using Vimeo ID) or `platform: 'self-hosted'` (if using direct URL)
6. ✅ Save and test!

---

## ❓ Troubleshooting

### Video not playing?
- ✅ Check if video ID is correct
- ✅ Verify `platform: 'vimeo'` is set correctly
- ✅ Make sure Behance video is public/unlisted

### Thumbnail not loading?
- ✅ Check if image URL is accessible
- ✅ Behance may block hotlinking - download and host thumbnail yourself
- ✅ Use a CDN or image proxy service

### CORS errors?
- ✅ Use Vimeo method instead of direct URL
- ✅ Host thumbnails on your own server
- ✅ Use an image CDN service

---

## 💡 Pro Tip

If you have many Behance videos, create a separate data file:

**Create `data/behance-videos.ts`:**
```tsx
export const behanceVideos = [
  {
    kpi: '+60% Views',
    metric: 'Total Views',
    thumbnail: 'https://...',
    videoId: '123456789',
    platform: 'vimeo' as const
  },
  // ... more videos
]
```

**Then import in `app/page.tsx`:**
```tsx
import { behanceVideos } from '@/data/behance-videos'

// Use in your component
{behanceVideos.map((video, index) => (
  <VideoThumbnail key={index} {...video} />
))}
```

This keeps your code organized and makes it easier to manage multiple videos!

