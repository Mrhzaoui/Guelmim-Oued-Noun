# Images Directory Structure

This folder contains all images for the Guelmim-Oued Noun Investor Day website.

## Directory Structure

```
images/
├── logo.png              # Main site logo (transparent PNG, ~120x60px)
├── favicon.png           # Favicon (32x32px or 64x64px)
├── og-image.jpg          # Open Graph image for social sharing (1200x630px)
├── live-thumbnail.jpg    # Thumbnail for live page (1200x630px)
├── slides/               # Hero slider images
│   ├── slide-1.jpg
│   ├── slide-2.jpg
│   └── slide-3.jpg
└── speakers/             # Speaker profile photos
    ├── mbarka-bouaida.jpg
    ├── mohamed-najem-abhay.jpg
    ├── cheick-oumar-sylla.jpg
    └── ahmed-bennani.jpg
```

## Image Specifications

### Logo (logo.png)
- Format: PNG with transparency
- Recommended size: 120x60px or 240x120px (2x for retina)
- Use: Header navigation, footer

### Favicon (favicon.png)
- Format: PNG
- Size: 32x32px or 64x64px
- Use: Browser tab icon

### Open Graph Images (og-image.jpg, live-thumbnail.jpg)
- Format: JPG or PNG
- Size: 1200x630px (Facebook/LinkedIn recommended)
- Use: Social media sharing previews

### Slider Images (slides/*.jpg)
- Format: JPG or WebP (preferred for performance)
- Recommended size: 1920x1080px (Full HD landscape)
- Aspect ratio: 16:9
- Optimize for web (compress to < 200KB per image)
- Use: Hero section background slider

### Speaker Photos (speakers/*.jpg)
- Format: JPG
- Recommended size: 800x800px (square)
- Aspect ratio: 1:1
- Optimize for web (compress to < 150KB per image)
- Use: Speaker cards and modals

## Image Optimization Tips

1. **Use WebP format** for better compression (with JPG fallback)
2. **Compress images** before uploading:
   - Use tools like TinyPNG, Squoosh, or ImageOptim
   - Target: < 200KB for large images, < 150KB for portraits
3. **Provide 2x versions** for retina displays if needed
4. **Use descriptive filenames** with lowercase and hyphens
5. **Alt text** is pulled from data files - ensure it's descriptive

## Adding Your Images

1. Place your logo as `logo.png`
2. Add slider images in `slides/` folder (slide-1.jpg, slide-2.jpg, etc.)
3. Add speaker photos in `speakers/` folder with matching filenames from `data/speakers.json`
4. Update image references in `/data/content.json` if you change filenames

## Placeholder Images

Until you add your real images, you can use:
- **Placeholder service**: https://via.placeholder.com/1920x1080
- **Unsplash**: https://unsplash.com (free high-quality photos)
- **Pexels**: https://pexels.com (free stock photos)

Example placeholder in HTML:
```html
<img src="https://via.placeholder.com/1920x1080/1e3a8a/ffffff?text=Slide+1" alt="Placeholder">
```

## Image Credits

Remember to credit photographers if using stock photos or provide attribution as required by the license.
