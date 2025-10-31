/**
 * Save the Date Popup
 * Clean, simple bottom-right notification
 */

(function() {
  'use strict';
  
  const STORAGE_KEY = 'saveTheDateSeen';
  const SHOW_DELAY = 1000;
  
  // Check if already seen
  if (localStorage.getItem(STORAGE_KEY)) return;
  
  // Create popup HTML
  function createPopup() {
    const popup = document.createElement('div');
    popup.className = 'save-date-popup';
    popup.innerHTML = `
      <button class="save-date-popup__close" aria-label="Close">×</button>
      <div class="save-date-popup__header">
        <h3 class="save-date-popup__title">Save the Date</h3>
        <p class="save-date-popup__date">23 Janvier 2026</p>
        <p class="save-date-popup__text">Réservez votre place pour le Guelmim Oued-Noun Investor Day</p>
      </div>
      <div class="save-date-popup__actions">
        <a href="https://docs.google.com/forms/d/e/1FAIpQLSc5HkiDpOzuEzkx5-ns0mlZxeWGFNoh1jF4TpgQemCnIpDYwg/viewform" 
           target="_blank" 
           rel="noopener"
           class="save-date-popup__btn save-date-popup__btn--primary">
          S'inscrire maintenant
        </a>
        <a href="./contact.html" 
           class="save-date-popup__btn save-date-popup__btn--secondary">
          Contactez-nous
        </a>
        <button class="save-date-popup__btn save-date-popup__btn--text save-date-popup__dismiss">
          Plus tard
        </button>
      </div>
    `;
    
    return popup;
  }
  
  // Close popup
  function closePopup(popup, remember = false) {
    if (remember) {
      localStorage.setItem(STORAGE_KEY, '1');
    }
    popup.classList.remove('show');
    setTimeout(() => popup.remove(), 400);
  }
  
  // Initialize
  function init() {
    const popup = createPopup();
    document.body.appendChild(popup);
    
    // Show popup
    setTimeout(() => {
      popup.classList.add('show');
    }, SHOW_DELAY);
    
    // Close button
    const closeBtn = popup.querySelector('.save-date-popup__close');
    closeBtn.addEventListener('click', () => closePopup(popup, false));
    
    // Dismiss button (Plus tard)
    const dismissBtn = popup.querySelector('.save-date-popup__dismiss');
    dismissBtn.addEventListener('click', () => closePopup(popup, false));
    
    // Primary CTA - mark as seen
    const ctaBtn = popup.querySelector('.save-date-popup__btn--primary');
    ctaBtn.addEventListener('click', () => {
      localStorage.setItem(STORAGE_KEY, '1');
    });
    
    // Contact link - mark as seen
    const contactBtn = popup.querySelector('.save-date-popup__btn--secondary');
    contactBtn.addEventListener('click', () => {
      localStorage.setItem(STORAGE_KEY, '1');
    });
    
    // ESC key to close
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        closePopup(popup, false);
      }
    });
  }
  
  // Run when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


