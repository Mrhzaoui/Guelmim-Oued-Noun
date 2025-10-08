// Mobile Navigation
document.addEventListener('DOMContentLoaded', function() {
  const btn = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.nav');
  const body = document.body;
  const header = document.querySelector('.header');
  
  if (!btn || !nav) return;
  
  // Mobile menu
  btn.onclick = function() {
    const isOpen = nav.classList.contains('open');
    
    if (isOpen) {
      nav.classList.remove('open');
      btn.classList.remove('open');
      body.style.overflow = '';
    } else {
      nav.classList.add('open');
      btn.classList.add('open');
      body.style.overflow = 'hidden';
    }
  };
  
  // Close menu when clicking a link
  nav.querySelectorAll('a').forEach(function(link) {
    link.onclick = function() {
      nav.classList.remove('open');
      btn.classList.remove('open');
      body.style.overflow = '';
    };
  });
  
  // Close menu when clicking outside
  document.onclick = function(e) {
    if (!nav.contains(e.target) && !btn.contains(e.target)) {
      nav.classList.remove('open');
      btn.classList.remove('open');
      body.style.overflow = '';
    }
  };
  
  // Scroll to top button
  const scrollBtn = document.createElement('button');
  scrollBtn.className = 'scroll-top';
  scrollBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="18 15 12 9 6 15"></polyline></svg>';
  scrollBtn.setAttribute('aria-label', 'Retour en haut');
  document.body.appendChild(scrollBtn);
  
  scrollBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // Show/hide scroll button + header shadow
  window.onscroll = function() {
    if (window.scrollY > 300) {
      scrollBtn.classList.add('show');
    } else {
      scrollBtn.classList.remove('show');
    }
    
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
});
