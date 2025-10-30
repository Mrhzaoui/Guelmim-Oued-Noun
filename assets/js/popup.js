document.addEventListener('DOMContentLoaded', function () {
  try {
    const key = 'saveDateSeen_v1';
    if (localStorage.getItem(key)) return; // already seen this session

    const popup = document.createElement('div');
    popup.id = 'saveDatePopup';
    popup.className = 'save-date-popup';
    popup.innerHTML = `
      <div class="save-date-popup__inner">
        <button class="save-date-popup__close" aria-label="Fermer">×</button>
        <h3>Save the Date</h3>
        <p class="save-date-popup__date">23 janvier 2026</p>
        <p class="save-date-popup__text">Réservez la date pour le Guelmim Oued-Noun Investor Day — 23 janvier 2026</p>
        <div class="save-date-popup__actions">
          <a class="btn btn-primary" href="https://docs.google.com/forms/d/e/1FAIpQLSc5HkiDpOzuEzkx5-ns0mlZxeWGFNoh1jF4TpgQemCnIpDYwg/viewform" target="_blank" rel="noopener">S'inscrire</a>
          <a class="btn btn-tertiary" href="./contact.html">Contactez-nous</a>
          <button class="btn btn-secondary save-date-popup__close">Plus tard</button>
        </div>
      </div>
    `;

    document.body.appendChild(popup);

    const closeBtn = popup.querySelector('.save-date-popup__close');
    const dismissBtn = popup.querySelector('.save-date-popup__dismiss');

    function hidePopup(save) {
      popup.classList.add('hidden');
      if (save) localStorage.setItem(key, '1');
      setTimeout(() => popup.remove(), 400);
    }

    closeBtn.addEventListener('click', () => hidePopup(true));
    dismissBtn.addEventListener('click', () => hidePopup(true));

    // Auto show after small delay
    setTimeout(() => popup.classList.add('visible'), 700);
  } catch (e) {
    // fail silently
    console.error('Popup init error', e);
  }
});
