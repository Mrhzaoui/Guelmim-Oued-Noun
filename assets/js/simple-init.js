// Simple initialization without modules
// Works with file:// protocol

document.addEventListener('DOMContentLoaded', function() {
  console.log('Simple init started');
  
  // Initialize countdown
  initSimpleCountdown();
  
  // Initialize speakers
  initSimpleSpeakers();
  
  // Initialize modals
  initSimpleModals();
  
  // Initialize Royal Speech
  initRoyalSpeech();
  
  // Initialize President Modal
  initPresidentModal();
});

// Simple Countdown
function initSimpleCountdown() {
  const eventDate = new Date('2025-12-05T09:30:00');
  
  function updateCountdown() {
    const now = new Date();
    const difference = eventDate - now;
    
    const countdownDiv = document.getElementById('countdown');
    const countdownLiveDiv = document.getElementById('countdownLive');
    
    if (!countdownDiv || !countdownLiveDiv) return;
    
    if (difference <= 0) {
      countdownDiv.style.display = 'none';
      countdownLiveDiv.style.display = 'block';
      return;
    }
    
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = padZero(days);
    document.getElementById('hours').textContent = padZero(hours);
    document.getElementById('minutes').textContent = padZero(minutes);
    document.getElementById('seconds').textContent = padZero(seconds);
  }
  
  function padZero(num) {
    return num.toString().padStart(2, '0');
  }
  
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// Simple Speakers
function initSimpleSpeakers() {
  fetch('./data/speakers.json')
    .then(response => response.json())
    .then(data => {
      const speakersGrid = document.getElementById('speakersGrid');
      if (!speakersGrid) return;
      
      data.speakers.forEach(speaker => {
        const card = document.createElement('div');
        card.className = 'speaker-card';
        card.style.cursor = 'pointer';
        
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
        
        card.addEventListener('click', function() {
          openSpeakerModal(speaker);
        });
        
        speakersGrid.appendChild(card);
      });
    })
    .catch(error => {
      console.error('Error loading speakers:', error);
    });
}

// Simple Modals
function initSimpleModals() {
  const modals = document.querySelectorAll('.modal');
  
  modals.forEach(modal => {
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    if (closeBtn) {
      closeBtn.addEventListener('click', function() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
    
    if (overlay) {
      overlay.addEventListener('click', function() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
    
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
}

function openSpeakerModal(speaker) {
  const modal = document.getElementById('speakerModal');
  const content = document.getElementById('speakerModalContent');
  
  content.innerHTML = `
    <h2>${speaker.name}</h2>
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
  `;
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  setTimeout(function() {
    modal.querySelector('.modal-close').focus();
  }, 100);
}

// Royal Speech Modal
function initRoyalSpeech() {
  console.log('initRoyalSpeech called');
  const btn = document.getElementById('btnReadRoyalSpeech');
  console.log('Button found:', btn);
  if (!btn) {
    console.error('btnReadRoyalSpeech not found!');
    return;
  }
  
  btn.addEventListener('click', function() {
    console.log('Button clicked, opening modal');
    openRoyalSpeechModal();
  });
}

function openRoyalSpeechModal() {
  console.log('openRoyalSpeechModal called');
  const modal = document.getElementById('royalSpeechModal');
  const content = document.getElementById('royalSpeechModalContent');
  
  console.log('Modal:', modal);
  console.log('Content:', content);
  
  const royalSpeech = `
    <h2 id="royalSpeechModalTitle">Discours de Sa Majesté le Roi Mohammed VI</h2>
    <p style="text-align: center; color: var(--color-accent); font-weight: 600; margin-bottom: 2rem;">
      À l'occasion de la Fête du Trône - Tétouan, le 29 juillet 2025
    </p>
    
    <div style="line-height: 1.8; color: var(--color-text);">
      <p><em>"Louange à Dieu, Prière et salut sur le Prophète, Sa famille et Ses compagnons.</em></p>
      
      <p><strong>Cher peuple,</strong></p>
      
      <p>La célébration de la Glorieuse Fête du Trône constitue un rendez-vous annuel qui renouvelle les liens d'allégeance mutuelle qui nous unissent. Elle est aussi un moment privilégié pour exalter de nouveau les sentiments d'affection et de loyauté qui nous lient indéfectiblement, sans jamais cesser de gagner en intensité.</p>
      
      <p>L'occasion nous est également donnée de faire le point sur l'état de la Nation, en dressant le bilan des acquis que nous avons engrangés et en faisant la synthèse des projets et des défis qui nous attendent. Nous nous mettons ainsi en capacité d'aborder l'avenir avec confiance et optimisme.</p>
      
      <h3 style="color: var(--color-primary); margin-top: 2rem; margin-bottom: 1rem;">Un Maroc avancé, uni et solidaire</h3>
      
      <p>Depuis Notre Accession au Trône, Nous avons œuvré à la construction d'un Maroc avancé, uni et solidaire, aussi bien à travers la promotion du développement économique et humain global que par la ferme volonté de conforter la place de notre pays dans le concert des nations émergentes.</p>
      
      <p>Loin d'être le fruit du hasard, les réalisations accomplies par notre pays procèdent plutôt d'une vision à long terme et elles reflètent la pertinence des choix majeurs opérés en matière de développement.</p>
      
      <h3 style="color: var(--color-primary); margin-top: 2rem; margin-bottom: 1rem;">Économie et développement</h3>
      
      <p>En dépit de la succession d'années de sécheresse et de l'exacerbation des crises internationales, l'économie nationale a maintenu un taux de croissance conséquent et régulier, au cours des dernières années.</p>
      
      <p>Par ailleurs, le Maroc connaît un renouveau industriel sans précédent : les exportations industrielles, notamment celles liées aux métiers mondiaux, ont plus que doublé depuis 2014.</p>
      
      <p>Les secteurs de l'automobile, de l'aéronautique, des énergies renouvelables, des industries agroalimentaires et du tourisme constituent désormais un levier essentiel de notre économie émergente.</p>
      
      <h3 style="color: var(--color-primary); margin-top: 2rem; margin-bottom: 1rem;">Développement humain et social</h3>
      
      <p><strong>Cher peuple,</strong> aucun niveau de développement économique et infrastructurel ne saurait Me contenter s'il ne concourt pas effectivement à l'amélioration des conditions de vie des citoyens.</p>
      
      <p>Le niveau de la pauvreté multidimensionnelle a nettement reculé à l'échelle nationale, passant de 11,9% en 2014 à 6,8% en 2024.</p>
      
      <p>Le Maroc a dépassé, cette année, le seuil de l'Indice de Développement Humain (IDH), pour se classer désormais dans la catégorie des pays à "développement humain élevé".</p>
      
      <h3 style="color: var(--color-primary); margin-top: 2rem; margin-bottom: 1rem;">Développement territorial intégré</h3>
      
      <p><strong>De fait, il n'y a de place, ni aujourd'hui, ni demain pour un Maroc avançant à deux vitesses.</strong></p>
      
      <p>Nous appelons donc à passer des canevas classiques du développement social à une approche en termes de développement territorial intégré.</p>
      
      <p>Ces programmes doivent couvrir notamment :</p>
      <ul style="margin-left: 2rem; margin-top: 1rem;">
        <li style="margin-bottom: 0.5rem;"><strong>Premièrement :</strong> la promotion de l'emploi, à travers la valorisation des potentialités économiques régionales</li>
        <li style="margin-bottom: 0.5rem;"><strong>Deuxièmement :</strong> le renforcement des services sociaux de base, plus particulièrement l'éducation et l'enseignement ainsi que les soins de santé</li>
        <li style="margin-bottom: 0.5rem;"><strong>Troisièmement :</strong> l'adoption d'un modèle de gestion proactive et durable des ressources en eau</li>
        <li style="margin-bottom: 0.5rem;"><strong>Quatrièmement :</strong> le lancement des projets de mise à niveau territoriale intégrée</li>
      </ul>
      
      <h3 style="color: var(--color-primary); margin-top: 2rem; margin-bottom: 1rem;">Relations avec l'Algérie</h3>
      
      <p>En Ma qualité de Roi du Maroc, Ma position est claire et constante : le peuple algérien est un peuple frère que des attaches humaines et historiques séculaires lient au peuple marocain.</p>
      
      <p>J'ai constamment tendu la main en direction de nos Frères en Algérie. J'ai également exprimé la disposition du Maroc à un dialogue franc et responsable.</p>
      
      <h3 style="color: var(--color-primary); margin-top: 2rem; margin-bottom: 1rem;">Question du Sahara</h3>
      
      <p>Nous sommes fiers du soutien international croissant à la Proposition d'Autonomie, considérée comme la seule et unique solution au conflit autour du Sahara marocain.</p>
      
      <p>Nous exprimons Nos remerciements au Royaume-Uni ami et la République Portugaise pour leurs positions constructives venues appuyer la Proposition d'Autonomie.</p>
      
      <h3 style="color: var(--color-primary); margin-top: 2rem; margin-bottom: 1rem;">Hommage aux Forces Armées Royales</h3>
      
      <p>La commémoration de la Glorieuse Fête du Trône est l'occasion pour Nous de rendre un hommage particulier à Nos Forces Armées Royales, à la Gendarmerie Royale, à l'Administration territoriale, à la Sûreté nationale, aux Forces Auxiliaires et à la Protection civile.</p>
      
      <p>Nous nous remémorons avec une vive émotion le souvenir des valeureux martyrs de la Nation, au premier rang desquels Notre Auguste Grand-Père, feu Sa Majesté le Roi Mohammed V et Notre Illustre Père, feu Sa Majesté le Roi Hassan II, que Dieu les ait en Sa sainte miséricorde.</p>
      
      <p style="text-align: center; font-style: italic; margin-top: 2rem; padding-top: 2rem; border-top: 2px solid #e5e7eb;">
        «Qu'ils adorent le Seigneur unique de cette Maison qui les a nourris contre la faim et les a rassurés contre la peur». Véridique est la parole de Dieu.
      </p>
      
      <p style="text-align: center; font-weight: 600; margin-top: 1rem;">Wassalamou alaikoum wa rahmatoullah wa barakatouh".</p>
    </div>
  `;
  
  content.innerHTML = royalSpeech;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  setTimeout(function() {
    modal.querySelector('.modal-close').focus();
  }, 100);
}

// President Modal
function initPresidentModal() {
  const btn = document.getElementById('btnReadMore');
  if (!btn) {
    console.error('btnReadMore not found!');
    return;
  }
  
  btn.addEventListener('click', function() {
    openPresidentModal();
  });
}

function openPresidentModal() {
  const modal = document.getElementById('presidentModal');
  const content = document.getElementById('presidentModalContent');
  
  const presidentSpeech = `
    <h2>Message de Mme Mbarka BOUAIDA</h2>
    <p style="text-align: center; color: var(--color-accent); font-weight: 600; margin-bottom: 2rem;">
      Présidente du Conseil Régional de Guelmim Oued-Noun
    </p>
    
    <div style="line-height: 1.8; color: var(--color-text);">
      <p>Mesdames et Messieurs, c'est avec un immense plaisir et une grande fierté que je vous accueille à cette deuxième édition du Guelmim Oued-Noun Investor Day.</p>
      
      <p>Notre région, carrefour stratégique entre l'Afrique subsaharienne et l'Europe, incarne aujourd'hui l'ambition d'un Maroc en pleine transformation.</p>
      
      <h3 style="color: var(--color-primary); margin-top: 2rem; margin-bottom: 1rem;">Une région aux potentialités exceptionnelles</h3>
      
      <p>Guelmim Oued-Noun bénéficie d'atouts naturels et géostratégiques uniques. Nos vastes étendues désertiques recèlent d'immenses richesses.</p>
      
      <p>Notre positionnement géographique privilégié fait de nous une porte d'entrée naturelle vers les marchés africains.</p>
      
      <p><strong>Ensemble, construisons le Maroc de demain. Ensemble, faisons de Guelmim Oued-Noun un modèle de développement durable et inclusif.</strong></p>
      
      <p style="text-align: right; margin-top: 2rem;">
        <strong>Mbarka BOUAIDA</strong><br>
        Présidente du Conseil Régional
      </p>
    </div>
  `;
  
  content.innerHTML = presidentSpeech;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  setTimeout(function() {
    modal.querySelector('.modal-close').focus();
  }, 100);
}
