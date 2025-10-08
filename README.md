# Guelmim-Oued Noun Investor Day

Un site web statique moderne et accessible pour l'événement **Guelmim-Oued Noun Investor Day** du 12 octobre 2025.

## 🚀 Caractéristiques

- ✅ **100% Static** - Aucun framework, aucune étape de build requise
- ✅ **Accessible** - Conforme WCAG AA avec navigation au clavier et support des lecteurs d'écran
- ✅ **Responsive** - Design mobile-first optimisé pour tous les appareils
- ✅ **Performant** - Images optimisées, chargement lazy, animations respectant prefers-reduced-motion
- ✅ **Éditable** - Tout le contenu dans des fichiers JSON/Markdown facilement modifiables
- ✅ **SEO-friendly** - Meta tags, Open Graph, sitemap
- ✅ **Prêt pour GitHub Pages** - Déploiement en un clic

## 📁 Structure du Projet

```
guelmim-investor-day/
├── index.html                 # Page d'accueil
├── live.html                  # Page de diffusion en direct
├── contact.html               # Page de contact avec formulaire
├── assets/
│   ├── css/
│   │   └── styles.css         # Styles CSS complets
│   └── js/
│       ├── main.js            # Point d'entrée principal
│       ├── slider.js          # Composant slider avec autoplay
│       ├── countdown.js       # Compte à rebours vers l'événement
│       └── modal.js           # Modales accessibles avec focus trap
├── data/
│   ├── config.json            # Configuration (date, YouTube ID, email)
│   ├── content.json           # Contenu du site (hero, contexte, slides)
│   ├── programme.json         # Programme des 2 jours
│   ├── speakers.json          # Liste des intervenants
│   └── president-speech.md    # Discours complet de la présidente
├── images/
│   ├── logo.png               # Logo du site
│   ├── favicon.png            # Favicon
│   ├── slides/                # Images du slider hero
│   └── speakers/              # Photos des intervenants
├── README.md                  # Ce fichier
└── accessibility-checklist.md # Liste de vérification accessibilité
```

## 🏃 Démarrage Rapide

### Option 1 : Ouvrir directement dans le navigateur

Ouvrez simplement `index.html` dans votre navigateur. Cependant, certaines fonctionnalités (chargement de JSON) peuvent ne pas fonctionner avec le protocole `file://`.

### Option 2 : Serveur local (Recommandé)

#### Avec Node.js installé :

```bash
# Installer serve globalement (une seule fois)
npm install -g serve

# Démarrer le serveur
serve .

# Ou avec npx (sans installation) :
npx serve .
```

Ouvrez http://localhost:3000 dans votre navigateur.

#### Avec Python installé :

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Ouvrez http://localhost:8000 dans votre navigateur.

#### Avec VS Code :

Installez l'extension **Live Server** et faites un clic droit sur `index.html` → **Open with Live Server**.

## ✏️ Modifier le Contenu

**Tout le contenu est stocké dans le dossier `/data` - Aucune modification du code n'est nécessaire !**

### 1. Modifier la date et l'heure de l'événement

Éditez `data/config.json` :

```json
{
  "eventStart": "2025-10-12T09:00:00",
  "timezone": "Africa/Casablanca",
  "youtubeChannelId": "YOUR_YOUTUBE_CHANNEL_ID",
  "youtubeLiveId": "YOUR_LIVE_STREAM_ID",
  "contactEmail": "contact@guelmim-investor-day.ma"
}
```

### 2. Modifier les textes du hero, contexte, etc.

Éditez `data/content.json` :

```json
{
  "hero": {
    "title": "GUELMIM-OUED NOUN",
    "subtitle": "INVESTOR DAY",
    "date": "12 OCTOBRE 2025"
  },
  "contexte": {
    "title": "Contexte de l'événement",
    "text": "Votre texte ici..."
  }
}
```

### 3. Modifier le programme

Éditez `data/programme.json` - Ajoutez/supprimez des jours et des sessions :

```json
{
  "days": [
    {
      "date": "26 octobre 2025",
      "items": [
        {
          "time": "09:00",
          "title": "Accueil",
          "description": "Description..."
        }
      ]
    }
  ]
}
```

### 4. Ajouter/modifier des intervenants

Éditez `data/speakers.json` :

```json
{
  "speakers": [
    {
      "slug": "nom-prenom",
      "name": "M. Prénom NOM",
      "title": "Fonction",
      "image": "nom-prenom.jpg",
      "shortBio": "Bio courte",
      "longBio": "Biographie complète",
      "social": {
        "linkedin": "https://linkedin.com/in/...",
        "twitter": "https://twitter.com/..."
      }
    }
  ]
}
```

N'oubliez pas d'ajouter la photo dans `images/speakers/nom-prenom.jpg`.

### 5. Modifier le discours de la présidente

Éditez `data/president-speech.md` en Markdown.

## 🖼️ Ajouter des Images

### Logo et Favicon

1. Placez votre logo transparent dans `images/logo.png`
2. Créez un favicon 32x32px ou 64x64px : `images/favicon.png`

### Images du Slider

1. Ajoutez vos images dans `images/slides/` : `slide-1.jpg`, `slide-2.jpg`, `slide-3.jpg`
2. Optimisez-les (< 200KB chacune)
3. Recommandé : 1920x1080px (16:9)

### Photos des Intervenants

1. Ajoutez les photos dans `images/speakers/`
2. Nommez-les exactement comme le champ `"image"` dans `data/speakers.json`
3. Format carré recommandé : 800x800px (< 150KB)

**Voir `images/README.md` pour plus de détails.**

## 🎥 Configurer le Live YouTube

1. Obtenez l'ID de votre chaîne ou stream YouTube
2. Éditez `data/config.json` :
   ```json
   {
     "youtubeLiveId": "ID_DE_VOTRE_STREAM",
     "youtubeChannelId": "ID_DE_VOTRE_CHAINE"
   }
   ```
3. La page `/live.html` chargera automatiquement l'embed YouTube

## 📧 Configurer le Formulaire de Contact

Le formulaire actuel effectue une validation côté client uniquement. Pour activer l'envoi réel d'emails :

### Option 1 : Formspree (le plus simple)

1. Créez un compte sur [Formspree.io](https://formspree.io)
2. Créez un nouveau formulaire et obtenez l'endpoint
3. Éditez `contact.html`, trouvez `<form id="contactForm">` et ajoutez :
   ```html
   <form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

### Option 2 : EmailJS

1. Créez un compte sur [EmailJS.com](https://www.emailjs.com/)
2. Configurez un service email
3. Suivez les instructions dans le code de `contact.html` (section commentée)

### Option 3 : Netlify Forms

1. Déployez sur Netlify
2. Ajoutez `netlify` et `name="contact"` à la balise `<form>` dans `contact.html`

### Option 4 : Backend personnalisé

Créez une API endpoint et modifiez le handler de soumission dans le `<script>` de `contact.html`.

## 🚀 Déploiement

### GitHub Pages (Gratuit et Simple)

1. **Créez un repository GitHub** :
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Guelmim Investor Day site"
   git branch -M main
   git remote add origin https://github.com/VOTRE_USERNAME/guelmim-investor-day.git
   git push -u origin main
   ```

2. **Activez GitHub Pages** :
   - Allez dans **Settings** → **Pages**
   - Source : **Deploy from a branch**
   - Branch : **main** / **root**
   - Cliquez **Save**

3. Votre site sera disponible sur : `https://VOTRE_USERNAME.github.io/guelmim-investor-day/`

### Netlify (Alternative)

1. Créez un compte sur [Netlify.com](https://netlify.com)
2. Glissez-déposez le dossier du projet
3. Ou connectez votre repository GitHub pour un déploiement automatique

### Vercel, Cloudflare Pages, etc.

Tous les hébergeurs de sites statiques fonctionnent - aucune configuration de build nécessaire.

## 🧪 Tests et Validation

### Tester la Responsivité

1. Ouvrez le site dans Chrome/Firefox
2. Ouvrez les DevTools (F12)
3. Activez le mode responsive (Ctrl+Shift+M)
4. Testez différentes tailles d'écran

### Tester l'Accessibilité

1. Installez l'extension **axe DevTools** ou **WAVE**
2. Exécutez l'audit
3. Vérifiez la navigation au clavier (Tab, Enter, Esc)
4. Testez avec un lecteur d'écran (NVDA, JAWS, VoiceOver)

**Voir `accessibility-checklist.md` pour la liste complète.**

### Tester les Performances (Lighthouse)

1. Ouvrez Chrome DevTools → **Lighthouse**
2. Exécutez l'audit (Desktop et Mobile)
3. Objectif : Score >= 90 (Desktop), >= 80 (Mobile)

## 🛠️ Personnalisation Avancée

### Changer les Couleurs

Éditez les variables CSS dans `assets/css/styles.css` :

```css
:root {
  --color-primary: #1e3a8a;      /* Bleu principal */
  --color-accent: #f59e0b;        /* Orange accent */
  --color-primary-dark: #1e293b;  /* Bleu foncé */
}
```

### Changer les Polices

1. Ajoutez votre police (Google Fonts, fichiers locaux)
2. Modifiez la variable `--font-sans` dans `styles.css`

### Ajouter une Nouvelle Section

1. Ajoutez le HTML dans `index.html`
2. Ajoutez les données dans `data/content.json`
3. Ajoutez les styles dans `assets/css/styles.css`
4. Chargez les données dans `assets/js/main.js`

## 📋 Dépendances

**Aucune !** Ce site fonctionne avec du HTML, CSS et JavaScript vanilla uniquement.

## 🤝 Support et Contribution

Pour toute question ou problème :

1. Vérifiez la console du navigateur (F12) pour les erreurs
2. Assurez-vous que tous les fichiers JSON sont valides
3. Vérifiez que les chemins des images correspondent aux noms de fichiers

## 📄 Licence

Ce projet est fourni tel quel pour l'événement Guelmim-Oued Noun Investor Day 2025.

## ✨ Crédits

- Design et développement : Site statique optimisé pour l'accessibilité et les performances
- Icônes : SVG inline (pas de dépendances externes)
- Polices : System fonts pour des performances optimales

---

**Fait avec ❤️ pour la Région Guelmim-Oued Noun**
