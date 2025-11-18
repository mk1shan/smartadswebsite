# How to Get Video Link from Behance (Step-by-Step)

Based on your screenshot, here's exactly how to extract the video information:

## 🎯 Method 1: Get Adobe CCV Video ID (What You're Seeing)

From your DevTools screenshot, I can see the video is using **Adobe Creative Cloud Video (CCV)** player.

### Step-by-Step Instructions:

1. **Open your Behance project** (like you have: `behance.net/gallery/234879573/...`)

2. **Open Chrome DevTools:**
   - Press `F12` or `Right-click` → `Inspect`

3. **Go to Elements Tab** (which you already have open)

4. **Find the iframe element:**
   - Look for `<iframe>` in the HTML
   - You should see something like:
   ```html
   <iframe src="https://www-ccv.adobe.io/v1/player/ccv/Ix9NYoEWdEW/embed?api_key=behance1&bgcolor=%23191919">
   ```

5. **Extract the Video ID:**
   - From the URL: `https://www-ccv.adobe.io/v1/player/ccv/Ix9NYoEWdEW/embed`
   - The Video ID is: **`Ix9NYoEWdEW`** (the part after `/ccv/`)

6. **Use in Your Website:**
   ```tsx
   {
     kpi: '+60% Views',
     metric: 'Total Views',
     thumbnail: 'https://your-thumbnail-url.jpg',
     videoId: 'Ix9NYoEWdEW',  // The ID you extracted
     platform: 'adobe-ccv'     // Use 'adobe-ccv' for Behance videos
   }
   ```

---

## 🔍 Method 2: Using Network Tab (Alternative)

1. **Open DevTools** (`F12`)

2. **Go to Network Tab**

3. **Click Play on your Behance video**

4. **Filter by "ccv" or "adobe"**

5. **Look for requests to:**
   - `www-ccv.adobe.io`
   - Find the video ID in the URL

---

## 🎬 Method 3: Get Direct Video File (Advanced)

Sometimes you can find the actual video file URL:

1. **Open Network Tab** in DevTools

2. **Filter by "Media"** or search for `.mp4`, `.webm`, `.m3u8`

3. **Play the video** and look for video file requests

4. **Copy the video URL** (might look like):
   - `https://ccv-video.adobe.com/.../video.mp4`
   - Or an HLS stream: `https://.../playlist.m3u8`

5. **Use as self-hosted:**
   ```tsx
   {
     videoUrl: 'https://ccv-video.adobe.com/.../video.mp4',
     platform: 'self-hosted'
   }
   ```

---

## 📝 Complete Example for Your Video

Based on what I see in your screenshot, here's how to add it:

### In `app/page.tsx` (Showreel Section):

```tsx
{
  kpi: '+60% Engagement',
  metric: 'Engagement Rate',
  thumbnail: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/your-thumbnail.jpg',
  videoId: 'Ix9NYoEWdEW',  // Your Adobe CCV video ID
  platform: 'adobe-ccv'     // Important: use 'adobe-ccv'
}
```

### Full Code Example:

```tsx
<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
  {[
    {
      kpi: '+60% Engagement',
      metric: 'Engagement Rate',
      thumbnail: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/thumbnail.jpg',
      videoId: 'Ix9NYoEWdEW',  // Your video ID from Behance
      platform: 'adobe-ccv'     // Use this platform type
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

## 🖼️ Getting the Thumbnail Image

1. **Right-click on the project cover image** on Behance
2. **Select "Copy image address"** or **"Copy image URL"**
3. **Use that URL** as your thumbnail

Or:

1. **In DevTools Elements tab**
2. **Find the `<img>` tag** for the project cover
3. **Copy the `src` attribute**

---

## ⚡ Quick Copy-Paste Method

1. **In DevTools Elements tab:**
   - Find the `<iframe>` element
   - Look at the `src` attribute
   - Copy the entire URL

2. **Extract the ID:**
   - URL: `https://www-ccv.adobe.io/v1/player/ccv/Ix9NYoEWdEW/embed?api_key=behance1`
   - ID: `Ix9NYoEWdEW` (between `/ccv/` and `/embed`)

3. **Use it:**
   ```tsx
   videoId: 'Ix9NYoEWdEW',
   platform: 'adobe-ccv'
   ```

---

## ✅ What I Updated in Your Code

I've updated your `VideoModal` component to support Adobe CCV videos! Now you can use:

- ✅ `platform: 'youtube'` - For YouTube videos
- ✅ `platform: 'vimeo'` - For Vimeo videos  
- ✅ `platform: 'adobe-ccv'` - **NEW!** For Behance/Adobe CCV videos
- ✅ `platform: 'self-hosted'` - For direct video files

---

## 🎯 For Your Specific Video

From your screenshot, I can see:
- **Video ID:** `Ix9NYoEWdEW`
- **Project:** Parinamaya Raavan show campaign video
- **Platform:** Adobe CCV

**Add it like this:**

```tsx
{
  kpi: '160 Likes',
  metric: 'Project Engagement',
  thumbnail: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/[your-thumbnail].jpg',
  videoId: 'Ix9NYoEWdEW',
  platform: 'adobe-ccv'
}
```

---

## ❓ Troubleshooting

### Video not playing?
- ✅ Make sure you're using `platform: 'adobe-ccv'`
- ✅ Check that the video ID is correct (no extra spaces)
- ✅ Verify the video is public on Behance

### Can't find the iframe?
- ✅ Make sure the video is loaded/playing
- ✅ Try refreshing the page
- ✅ Check if video is in a different container

### Need help?
- The video ID is always between `/ccv/` and `/embed` in the iframe URL
- Example: `.../ccv/VIDEO_ID_HERE/embed...`

