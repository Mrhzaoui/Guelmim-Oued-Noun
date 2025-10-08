// Data loader utility - Centralized data fetching with error handling

/**
 * Load JSON data from a URL
 * @param {string} url - The URL to fetch JSON from
 * @returns {Promise<Object|null>} - The parsed JSON data or null on error
 */
export async function loadJSON(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error loading JSON from ${url}:`, error);
    return null;
  }
}

/**
 * Load Markdown content from a URL
 * @param {string} url - The URL to fetch markdown from
 * @returns {Promise<string|null>} - The markdown text or null on error
 */
export async function loadMarkdown(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.text();
  } catch (error) {
    console.error(`Error loading markdown from ${url}:`, error);
    return null;
  }
}

/**
 * Load configuration data
 * @returns {Promise<Object|null>}
 */
export async function loadConfig() {
  return await loadJSON('./data/config.json');
}

/**
 * Load content data (hero, contexte, slides)
 * @returns {Promise<Object|null>}
 */
export async function loadContent() {
  return await loadJSON('./data/content.json');
}

/**
 * Load programme data
 * @returns {Promise<Object|null>}
 */
export async function loadProgramme() {
  return await loadJSON('./data/programme.json');
}

/**
 * Load speakers data with runtime fallback for missing shortBio
 * @returns {Promise<Object|null>}
 */
export async function loadSpeakers() {
  const data = await loadJSON('./data/speakers.json');
  
  if (!data || !data.speakers) return null;
  
  // Apply runtime fallback for missing shortBio
  data.speakers = data.speakers.map(speaker => ({
    ...speaker,
    shortBio: speaker.shortBio && speaker.shortBio.trim() !== '' 
      ? speaker.shortBio 
      : 'fill this field'
  }));
  
  return data;
}

/**
 * Load president speech markdown
 * @returns {Promise<string|null>}
 */
export async function loadPresidentSpeech() {
  return await loadMarkdown('./data/president-speech.md');
}

/**
 * Load all data in parallel for better performance
 * @returns {Promise<Object>}
 */
export async function loadAllData() {
  const [config, content, programme, speakers, presidentSpeech] = await Promise.all([
    loadConfig(),
    loadContent(),
    loadProgramme(),
    loadSpeakers(),
    loadPresidentSpeech()
  ]);
  
  return {
    config,
    content,
    programme,
    speakers,
    presidentSpeech
  };
}
