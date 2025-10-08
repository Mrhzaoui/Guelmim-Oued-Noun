// Modal component with focus trap and keyboard accessibility

let activeModal = null;
let focusedElementBeforeModal = null;
let focusableElements = [];
let firstFocusableElement = null;
let lastFocusableElement = null;

export function initModals() {
  const modals = document.querySelectorAll('.modal');
  
  modals.forEach(modal => {
    // Close button
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeModal(modal));
    }
    
    // Close on overlay click
    const overlay = modal.querySelector('.modal-overlay');
    if (overlay) {
      overlay.addEventListener('click', () => closeModal(modal));
    }
    
    // Close on ESC key
    modal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal(modal);
      }
    });
    
    // Set up mutation observer to handle focus trap when modal becomes active
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          if (modal.classList.contains('active')) {
            setupFocusTrap(modal);
          }
        }
      });
    });
    
    observer.observe(modal, { attributes: true });
  });
}

function closeModal(modal) {
  if (!modal) return;
  
  modal.classList.remove('active');
  activeModal = null;
  
  // Restore focus to element that opened the modal
  if (focusedElementBeforeModal) {
    focusedElementBeforeModal.focus();
    focusedElementBeforeModal = null;
  }
  
  // Re-enable body scroll
  document.body.style.overflow = '';
}

function setupFocusTrap(modal) {
  activeModal = modal;
  focusedElementBeforeModal = document.activeElement;
  
  // Disable body scroll
  document.body.style.overflow = 'hidden';
  
  // Get all focusable elements in the modal
  const focusableSelectors = [
    'a[href]',
    'button:not([disabled])',
    'textarea:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ].join(', ');
  
  focusableElements = Array.from(modal.querySelectorAll(focusableSelectors));
  firstFocusableElement = focusableElements[0];
  lastFocusableElement = focusableElements[focusableElements.length - 1];
  
  // Focus the first element (usually close button)
  if (firstFocusableElement) {
    firstFocusableElement.focus();
  }
  
  // Trap focus within modal
  modal.addEventListener('keydown', handleFocusTrap);
}

function handleFocusTrap(e) {
  if (!activeModal) return;
  
  if (e.key === 'Tab') {
    if (focusableElements.length === 1) {
      // Only one focusable element - prevent tab
      e.preventDefault();
      return;
    }
    
    if (e.shiftKey) {
      // Shift + Tab - going backwards
      if (document.activeElement === firstFocusableElement) {
        e.preventDefault();
        lastFocusableElement.focus();
      }
    } else {
      // Tab - going forwards
      if (document.activeElement === lastFocusableElement) {
        e.preventDefault();
        firstFocusableElement.focus();
      }
    }
  }
}

// Export utility functions for manual modal control
export function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
  }
}

export function closeModalById(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    closeModal(modal);
  }
}
