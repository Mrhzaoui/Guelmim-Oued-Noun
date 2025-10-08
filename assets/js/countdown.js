// Countdown timer to event start date
// Reads configuration from data/config.json

let countdownInterval = null;

export async function initCountdown() {
  try {
    // Load config with cache busting
    const timestamp = new Date().getTime();
    const response = await fetch(`./data/config.json?v=${timestamp}`);
    const config = await response.json();
    
    const eventDate = new Date(config.eventStart);
    const timezone = config.timezone || 'Africa/Casablanca';
    
    // Update countdown every second
    updateCountdown(eventDate);
    countdownInterval = setInterval(() => {
      updateCountdown(eventDate);
    }, 1000);
    
  } catch (error) {
    console.error('Error initializing countdown:', error);
  }
}

function updateCountdown(targetDate) {
  const now = new Date();
  const difference = targetDate - now;
  
  const countdownDiv = document.getElementById('countdown');
  const countdownLiveDiv = document.getElementById('countdownLive');
  
  if (!countdownDiv || !countdownLiveDiv) return;
  
  // Event has started
  if (difference <= 0) {
    if (countdownInterval) {
      clearInterval(countdownInterval);
    }
    
    countdownDiv.style.display = 'none';
    countdownLiveDiv.style.display = 'block';
    
    // Update section title
    const sectionTitle = countdownDiv.parentElement.querySelector('.section-title');
    if (sectionTitle) {
      sectionTitle.textContent = "L'événement est en cours !";
    }
    
    return;
  }
  
  // Calculate time units
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);
  
  // Update DOM
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  
  if (daysEl) daysEl.textContent = padZero(days);
  if (hoursEl) hoursEl.textContent = padZero(hours);
  if (minutesEl) minutesEl.textContent = padZero(minutes);
  if (secondsEl) secondsEl.textContent = padZero(seconds);
  
  // Announce milestone changes for screen readers
  announceCountdownMilestone(days, hours, minutes);
}

function padZero(num) {
  return num.toString().padStart(2, '0');
}

// Announce important countdown milestones
let lastAnnouncedDay = null;
let lastAnnouncedHour = null;

function announceCountdownMilestone(days, hours, minutes) {
  let announcement = '';
  
  // Announce when day changes
  if (days !== lastAnnouncedDay && days <= 7) {
    if (days === 1) {
      announcement = "Plus qu'un jour avant l'événement !";
    } else if (days === 0) {
      announcement = "L'événement commence aujourd'hui !";
    } else {
      announcement = `${days} jours avant l'événement.`;
    }
    lastAnnouncedDay = days;
  }
  
  // Announce when hour changes in last day
  if (days === 0 && hours !== lastAnnouncedHour) {
    if (hours === 1) {
      announcement = "Plus qu'une heure avant l'événement !";
    } else if (hours === 0 && minutes <= 10) {
      announcement = `${minutes} minutes avant le début !`;
    }
    lastAnnouncedHour = hours;
  }
  
  if (announcement) {
    announceToScreenReader(announcement);
  }
}

function announceToScreenReader(message) {
  let liveRegion = document.getElementById('countdown-announcer');
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'countdown-announcer';
    liveRegion.className = 'sr-only';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    document.body.appendChild(liveRegion);
  }
  
  liveRegion.textContent = message;
}
