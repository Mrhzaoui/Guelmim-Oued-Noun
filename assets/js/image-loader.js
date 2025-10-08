// Image Loader with Fallbacks and Error Handling
(function() {
  'use strict';
  
  // Configuration
  const config = {
    placeholderColor: '#e5e7eb',
    retryAttempts: 3,
    retryDelay: 1000,
    lazyLoadThreshold: '50px'
  };
  
  // Create placeholder SVG
  function createPlaceholder(width = 400, height = 400, text = 'Image') {
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' viewBox='0 0 ${width} ${height}'%3E%3Crect width='100%25' height='100%25' fill='${config.placeholderColor}'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='system-ui' font-size='16'%3E${text}%3C/text%3E%3C/svg%3E`;
  }
  
  // Load image with retry logic
  function loadImageWithRetry(src, attempts = 0) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      
      img.onload = () => resolve(img);
      img.onerror = () => {
        if (attempts < config.retryAttempts) {
          console.log(`Retry loading image (${attempts + 1}/${config.retryAttempts}):`, src);
          setTimeout(() => {
            loadImageWithRetry(src, attempts + 1)
              .then(resolve)
              .catch(reject);
          }, config.retryDelay * (attempts + 1));
        } else {
          reject(new Error(`Failed to load image after ${config.retryAttempts} attempts`));
        }
      };
      
      img.src = src;
    });
  }
  
  // Handle image loading with fallback
  function handleImageLoad(imgElement) {
    const originalSrc = imgElement.dataset.src || imgElement.src;
    const fallbackSrc = imgElement.dataset.fallback;
    
    if (!originalSrc) return;
    
    // Add loading class
    imgElement.classList.add('img-loading');
    
    // Try to load the image
    loadImageWithRetry(originalSrc)
      .then(() => {
        imgElement.src = originalSrc;
        imgElement.classList.remove('img-loading');
        imgElement.classList.add('img-loaded');
        
        // Store in localStorage cache
        try {
          const cached = JSON.parse(localStorage.getItem('imageCache') || '{}');
          cached[originalSrc] = Date.now();
          localStorage.setItem('imageCache', JSON.stringify(cached));
        } catch (e) {
          console.warn('Failed to cache image:', e);
        }
      })
      .catch(err => {
        console.error('Image load failed:', originalSrc, err);
        
        // Try fallback image
        if (fallbackSrc) {
          imgElement.src = fallbackSrc;
        } else {
          // Use placeholder
          const width = imgElement.width || 400;
          const height = imgElement.height || 400;
          const text = imgElement.alt || 'Image non disponible';
          imgElement.src = createPlaceholder(width, height, text);
        }
        
        imgElement.classList.remove('img-loading');
        imgElement.classList.add('img-error');
      });
  }
  
  // Initialize lazy loading with Intersection Observer
  function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src], img.lazy-load');
    
    if (!images.length) return;
    
    // Check if IntersectionObserver is supported
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            handleImageLoad(img);
            observer.unobserve(img);
          }
        });
      }, {
        rootMargin: config.lazyLoadThreshold
      });
      
      images.forEach(img => imageObserver.observe(img));
    } else {
      // Fallback for browsers without IntersectionObserver
      images.forEach(img => handleImageLoad(img));
    }
  }
  
  // Preload critical images
  function preloadCriticalImages() {
    const criticalImages = document.querySelectorAll('img[data-critical="true"]');
    
    criticalImages.forEach(img => {
      const src = img.dataset.src || img.src;
      if (src && !img.classList.contains('img-loaded')) {
        handleImageLoad(img);
      }
    });
  }
  
  // Add error handlers to existing images
  function addErrorHandlers() {
    const images = document.querySelectorAll('img:not([data-error-handled])');
    
    images.forEach(img => {
      img.dataset.errorHandled = 'true';
      
      img.addEventListener('error', function() {
        if (!this.classList.contains('img-error')) {
          const fallback = this.dataset.fallback;
          if (fallback && this.src !== fallback) {
            this.src = fallback;
          } else {
            const width = this.width || 400;
            const height = this.height || 400;
            const text = this.alt || 'Image non disponible';
            this.src = createPlaceholder(width, height, text);
          }
          this.classList.add('img-error');
        }
      });
    });
  }
  
  // Clean old cache entries (older than 7 days)
  function cleanCache() {
    try {
      const cached = JSON.parse(localStorage.getItem('imageCache') || '{}');
      const weekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
      const cleaned = {};
      
      Object.keys(cached).forEach(key => {
        if (cached[key] > weekAgo) {
          cleaned[key] = cached[key];
        }
      });
      
      localStorage.setItem('imageCache', JSON.stringify(cleaned));
    } catch (e) {
      console.warn('Failed to clean cache:', e);
    }
  }
  
  // Initialize everything
  function init() {
    // Clean old cache
    cleanCache();
    
    // Add error handlers to all images
    addErrorHandlers();
    
    // Preload critical images
    preloadCriticalImages();
    
    // Initialize lazy loading
    initLazyLoading();
    
    // Re-run on dynamic content changes
    if ('MutationObserver' in window) {
      const observer = new MutationObserver(() => {
        addErrorHandlers();
        initLazyLoading();
      });
      
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    }
  }
  
  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  
  // Export for manual use
  window.ImageLoader = {
    load: handleImageLoad,
    createPlaceholder: createPlaceholder
  };
})();
