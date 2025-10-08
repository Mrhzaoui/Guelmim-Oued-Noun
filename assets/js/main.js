// Main JavaScript entry point
// Loads data and initializes all components

import { initSlider } from './slider.js';
import { initCountdown } from './countdown.js';
import { initModals } from './modal.js';
import { 
  loadJSON, 
  loadMarkdown, 
  loadSpeakers as loadSpeakersData 
} from './data-loader.js';

// Simple markdown parser
export function parseMarkdown(md) {
  if (!md) return '';
  
  return md
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^---$/gim, '<hr>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(.+)$/gim, '<p>$1</p>')
    .replace(/<\/p><p><h/g, '</p><h')
    .replace(/<\/h([123])><p>/g, '</h$1>')
    .replace(/<p><hr><\/p>/g, '<hr>');
}

// Load and populate hero content
async function loadHeroContent() {
  const content = await loadJSON('./data/content.json');
  if (!content) return;
  
  const { hero } = content;
  if (hero) {
    document.getElementById('heroTitle').innerHTML = `
      <span class="hero-title__region">${hero.title}</span>
      <span class="hero-title__event">${hero.subtitle}</span>
    `;
    document.getElementById('heroDate').textContent = hero.date;
    if (hero.location) {
      document.getElementById('heroLocation').textContent = hero.location;
    }
  }
}

// Load and populate contexte section
async function loadContexte() {
  const content = await loadJSON('./data/content.json');
  if (!content) return;
  
  const { contexte } = content;
  if (contexte) {
    document.getElementById('contexteTitle').textContent = contexte.title;
    document.getElementById('contexteText').textContent = contexte.text;
  }
}

// Load and populate president section
async function loadPresident() {
  const content = await loadJSON('./data/content.json');
  if (!content) return;
  
  const { president } = content;
  if (president) {
    document.getElementById('presidentName').textContent = president.name;
    document.getElementById('presidentTitle').textContent = president.title;
    document.getElementById('presidentIntro').textContent = president.shortIntro;
    document.getElementById('presidentImage').src = `./images/speakers/${president.image}`;
    document.getElementById('presidentImage').alt = president.name;
  }
}

// Load and populate programme
async function loadProgramme() {
  const programme = await loadJSON('./data/programme.json');
  if (!programme || !programme.days) return;
  
  const programmeContainer = document.getElementById('programme');
  programmeContainer.innerHTML = '';
  
  programme.days.forEach(day => {
    const dayHTML = `
      <div class="programme-day">
        <h3 class="programme-day__title">${day.date}</h3>
        <div class="programme-timeline">
          ${day.items.map(item => `
            <div class="programme-item">
              <div class="programme-item__time">${item.time}</div>
              <div class="programme-item__content">
                <h4 class="programme-item__title">${item.title}</h4>
                <p class="programme-item__description">${item.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    programmeContainer.insertAdjacentHTML('beforeend', dayHTML);
  });
}

// Load and populate speakers grid
async function loadSpeakers() {
  const data = await loadSpeakersData(); // Uses data-loader with runtime fallback
  if (!data || !data.speakers) return;
  
  const speakersGrid = document.getElementById('speakersGrid');
  speakersGrid.innerHTML = '';
  
  data.speakers.forEach(speaker => {
    const card = document.createElement('div');
    card.className = 'speaker-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `En savoir plus sur ${speaker.name}`);
    card.dataset.speaker = speaker.slug;
    
    card.innerHTML = `
      <div class="speaker-card__image">
        <img src="./images/speakers/${speaker.image}" alt="${speaker.name}" loading="lazy">
      </div>
      <div class="speaker-card__content">
        <h3 class="speaker-card__name">${speaker.name}</h3>
        <p class="speaker-card__title">${speaker.title}</p>
        <p class="speaker-card__bio">${speaker.shortBio}</p>
      </div>
    `;
    
    // Open modal on click or Enter key
    card.addEventListener('click', () => openSpeakerModal(speaker));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSpeakerModal(speaker);
      }
    });
    
    speakersGrid.appendChild(card);
  });
}

// Open speaker modal with full details
function openSpeakerModal(speaker) {
  const modal = document.getElementById('speakerModal');
  const content = document.getElementById('speakerModalContent');
  
  const socialLinks = speaker.social && (speaker.social.linkedin || speaker.social.twitter) ? `
    <div style="margin-top: 1rem; display: flex; gap: 1rem;">
      ${speaker.social.linkedin ? `<a href="${speaker.social.linkedin}" target="_blank" rel="noopener" class="btn btn--link">LinkedIn →</a>` : ''}
      ${speaker.social.twitter ? `<a href="${speaker.social.twitter}" target="_blank" rel="noopener" class="btn btn--link">Twitter →</a>` : ''}
    </div>
  ` : '';
  
  content.innerHTML = `
    <h2 id="speakerModalTitle">${speaker.name}</h2>
    <p style="font-size: 1.125rem; color: var(--color-accent); font-weight: 600; margin-bottom: 1rem;">
      ${speaker.title}
    </p>
    <div style="margin-bottom: 1.5rem;">
      <img src="./images/speakers/${speaker.image}" alt="${speaker.name}" 
           style="width: 200px; border-radius: 0.75rem; margin-bottom: 1rem;">
    </div>
    <p style="line-height: 1.8; color: var(--color-text);">
      ${speaker.longBio}
    </p>
    ${socialLinks}
  `;
  
  modal.classList.add('active');
  modal.setAttribute('aria-labelledby', 'speakerModalTitle');
  
  // Focus the modal
  setTimeout(() => {
    const closeButton = modal.querySelector('.modal-close');
    closeButton.focus();
  }, 100);
}

// Load and setup slider
async function loadSlider() {
  const content = await loadJSON('./data/content.json');
  if (!content || !content.slides) return;
  
  const sliderContainer = document.querySelector('.slider-container');
  sliderContainer.innerHTML = '';
  
  content.slides.forEach((slide, index) => {
    const slideDiv = document.createElement('div');
    slideDiv.className = `slider-slide ${index === 0 ? 'active' : ''}`;
    
    // Generate srcset for responsive images (assuming you have webp versions)
    const imageName = slide.image.replace(/\.[^/.]+$/, ''); // Remove extension
    const imageExt = slide.image.split('.').pop();
    
    // Use data-src for lazy loading (except first slide)
    if (index === 0) {
      slideDiv.innerHTML = `<img src="./images/slides/${slide.image}" alt="${slide.alt}" class="loaded">`;
    } else {
      slideDiv.innerHTML = `<img 
        data-src="./images/slides/${slide.image}" 
        alt="${slide.alt}" 
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Crect fill='%23f3f4f6' width='1920' height='1080'/%3E%3C/svg%3E"
      >`;
    }
    
    sliderContainer.appendChild(slideDiv);
  });
  
  // Initialize slider after slides are loaded
  initSlider();
}

// Load footer contact email
async function loadFooterContact() {
  const config = await loadJSON('./data/config.json');
  if (!config || !config.contactEmail) return;
  
  const footerContact = document.getElementById('footerContact');
  if (footerContact) {
    footerContact.innerHTML = `<a href="mailto:${config.contactEmail}">${config.contactEmail}</a>`;
  }
}

// Initialize inscription modal
function initInscriptionModal() {
  const btnInscription = document.getElementById('btnInscription');
  const inscriptionForm = document.getElementById('inscriptionForm');
  const inscriptionSuccess = document.getElementById('inscriptionSuccess');
  
  if (!btnInscription || !inscriptionForm) return;
  
  btnInscription.addEventListener('click', () => {
    const modal = document.getElementById('inscriptionModal');
    modal.classList.add('active');
    setTimeout(() => {
      document.getElementById('inscriptionName').focus();
    }, 100);
  });
  
  inscriptionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate email
    const email = document.getElementById('inscriptionEmail').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
      alert('Veuillez entrer une adresse email valide');
      return;
    }
    
    // Collect form data
    const formData = {
      name: document.getElementById('inscriptionName').value,
      email: email,
      organization: document.getElementById('inscriptionOrganization').value,
      phone: document.getElementById('inscriptionPhone').value
    };
    
    // Create email body
    const emailBody = `Nouvelle inscription à l'Investor Day:
    
Nom: ${formData.name}
Email: ${formData.email}
Organisation: ${formData.organization || 'Non spécifié'}
Téléphone: ${formData.phone || 'Non spécifié'}`;
    
    // Send via mailto
    const mailtoLink = `mailto:contact@guelmim-investor-day.ma?subject=Nouvelle inscription - ${formData.name}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoLink;
    
    inscriptionSuccess.style.display = 'block';
    inscriptionForm.reset();
    
    setTimeout(() => {
      inscriptionSuccess.style.display = 'none';
      document.getElementById('inscriptionModal').classList.remove('active');
    }, 3000);
  });
}

// Initialize president speech modal
async function initPresidentModal() {
  const btnReadMore = document.getElementById('btnReadMore');
  const presidentModal = document.getElementById('presidentModal');
  const presidentModalContent = document.getElementById('presidentModalContent');
  
  if (!btnReadMore) return;
  
  btnReadMore.addEventListener('click', async () => {
    const speech = await loadMarkdown('./data/president-speech.md');
    if (speech) {
      presidentModalContent.innerHTML = parseMarkdown(speech);
      presidentModal.classList.add('active');
      presidentModal.setAttribute('aria-labelledby', 'presidentModalTitle');
      setTimeout(() => {
        presidentModal.querySelector('.modal-close').focus();
      }, 100);
    }
  });
}

// Initialize mobile menu
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.nav');
  
  if (!toggle || !nav) return;
  
  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', !isExpanded);
    nav.classList.toggle('active');
  });
}

// Initialize smooth scroll
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Initialize everything on DOMContentLoaded
document.addEventListener('DOMContentLoaded', async () => {
  // Load content
  await Promise.all([
    loadHeroContent(),
    loadContexte(),
    loadPresident(),
    loadProgramme(),
    loadSpeakers(),
    loadSlider(),
    loadFooterContact()
  ]);
  
  // Initialize components
  initCountdown();
  initModals();
  initInscriptionModal();
  initPresidentModal();
  initMobileMenu();
  initSmoothScroll();
  
  console.log('✓ Guelmim-Oued Noun Investor Day site loaded');
});
