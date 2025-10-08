// Slider component with autoplay, pause on hover, lazy-loading, and accessibility

let sliderState = {
  currentSlide: 0,
  isPlaying: true,
  intervalId: null,
  slides: [],
  autoplayDelay: 5000, // 5 seconds
  observer: null
};

export function initSlider() {
  const sliderContainer = document.querySelector('.slider-container');
  if (!sliderContainer) return;
  
  sliderState.slides = Array.from(sliderContainer.querySelectorAll('.slider-slide'));
  
  if (sliderState.slides.length <= 1) return; // No need for controls with single slide
  
  // Initialize lazy loading observer
  initLazyLoading();
  
  const prevBtn = document.querySelector('.slider-control--prev');
  const nextBtn = document.querySelector('.slider-control--next');
  const playPauseBtn = document.querySelector('.slider-control--play-pause');
  
  // Navigation handlers
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      stopAutoplay();
      showSlide(sliderState.currentSlide - 1);
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      stopAutoplay();
      showSlide(sliderState.currentSlide + 1);
    });
  }
  
  // Play/Pause toggle
  if (playPauseBtn) {
    playPauseBtn.addEventListener('click', () => {
      if (sliderState.isPlaying) {
        stopAutoplay();
        updatePlayPauseButton(false);
      } else {
        startAutoplay();
        updatePlayPauseButton(true);
      }
    });
  }
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      stopAutoplay();
      showSlide(sliderState.currentSlide - 1);
    } else if (e.key === 'ArrowRight') {
      stopAutoplay();
      showSlide(sliderState.currentSlide + 1);
    }
  });
  
  // Pause on hover (only if not reduced motion)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    sliderContainer.addEventListener('mouseenter', () => {
      if (sliderState.isPlaying) {
        stopAutoplay();
      }
    });
    
    sliderContainer.addEventListener('mouseleave', () => {
      if (sliderState.isPlaying) {
        startAutoplay();
      }
    });
  }
  
  // Start autoplay if not reduced motion
  if (!prefersReducedMotion) {
    startAutoplay();
  } else {
    sliderState.isPlaying = false;
    updatePlayPauseButton(false);
  }
  
  // Touch/swipe support
  let touchStartX = 0;
  let touchEndX = 0;
  
  sliderContainer.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });
  
  sliderContainer.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });
  
  function handleSwipe() {
    const swipeThreshold = 50;
    if (touchStartX - touchEndX > swipeThreshold) {
      // Swipe left - next slide
      stopAutoplay();
      showSlide(sliderState.currentSlide + 1);
    } else if (touchEndX - touchStartX > swipeThreshold) {
      // Swipe right - previous slide
      stopAutoplay();
      showSlide(sliderState.currentSlide - 1);
    }
  }
}

function showSlide(index) {
  // Wrap around
  if (index >= sliderState.slides.length) {
    index = 0;
  } else if (index < 0) {
    index = sliderState.slides.length - 1;
  }
  
  // Hide current slide
  sliderState.slides[sliderState.currentSlide].classList.remove('active');
  
  // Show new slide
  sliderState.currentSlide = index;
  sliderState.slides[sliderState.currentSlide].classList.add('active');
  
  // Update ARIA live region for screen readers
  announceSlide();
}

function startAutoplay() {
  if (sliderState.intervalId) return;
  
  sliderState.isPlaying = true;
  sliderState.intervalId = setInterval(() => {
    showSlide(sliderState.currentSlide + 1);
  }, sliderState.autoplayDelay);
}

function stopAutoplay() {
  if (sliderState.intervalId) {
    clearInterval(sliderState.intervalId);
    sliderState.intervalId = null;
  }
  sliderState.isPlaying = false;
}

function updatePlayPauseButton(isPlaying) {
  const playPauseBtn = document.querySelector('.slider-control--play-pause');
  if (!playPauseBtn) return;
  
  const iconPause = playPauseBtn.querySelector('.icon-pause');
  const iconPlay = playPauseBtn.querySelector('.icon-play');
  
  if (isPlaying) {
    playPauseBtn.setAttribute('aria-label', 'Mettre en pause');
    if (iconPause) iconPause.style.display = 'block';
    if (iconPlay) iconPlay.style.display = 'none';
  } else {
    playPauseBtn.setAttribute('aria-label', 'Lecture');
    if (iconPause) iconPause.style.display = 'none';
    if (iconPlay) iconPlay.style.display = 'block';
  }
}

function announceSlide() {
  // Create or update ARIA live region for accessibility
  let liveRegion = document.getElementById('slider-live-region');
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'slider-live-region';
    liveRegion.className = 'sr-only';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    document.body.appendChild(liveRegion);
  }
  
  liveRegion.textContent = `Diapositive ${sliderState.currentSlide + 1} sur ${sliderState.slides.length}`;
}

// Lazy loading with IntersectionObserver
function initLazyLoading() {
  if (!('IntersectionObserver' in window)) {
    // Fallback: load all images immediately
    loadAllImages();
    return;
  }
  
  sliderState.observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const slide = entry.target;
        loadSlideImage(slide);
        sliderState.observer.unobserve(slide);
      }
    });
  }, {
    rootMargin: '50px' // Start loading 50px before slide becomes visible
  });
  
  // Observe all slides
  sliderState.slides.forEach(slide => {
    sliderState.observer.observe(slide);
  });
  
  // Immediately load the first slide
  if (sliderState.slides[0]) {
    loadSlideImage(sliderState.slides[0]);
  }
}

function loadSlideImage(slide) {
  const img = slide.querySelector('img[data-src]');
  if (!img) return;
  
  const src = img.dataset.src;
  const srcset = img.dataset.srcset;
  
  // Create a new image to preload
  const tempImg = new Image();
  
  tempImg.onload = () => {
    img.src = src;
    if (srcset) {
      img.srcset = srcset;
    }
    img.removeAttribute('data-src');
    img.removeAttribute('data-srcset');
    img.classList.add('loaded');
  };
  
  tempImg.onerror = () => {
    // Fallback: still set the src even if loading fails
    img.src = src;
    img.classList.add('loaded');
  };
  
  tempImg.src = src;
}

function loadAllImages() {
  // Fallback for browsers without IntersectionObserver
  sliderState.slides.forEach(slide => {
    const img = slide.querySelector('img[data-src]');
    if (img) {
      img.src = img.dataset.src;
      if (img.dataset.srcset) {
        img.srcset = img.dataset.srcset;
      }
      img.classList.add('loaded');
    }
  });
}
