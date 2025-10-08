# Guide de Déploiement - Guelmim-Oued Noun Investor Day

## 📋 Informations du Site

- **Événement**: Guelmim-Oued Noun Investor Day - 2ème Édition
- **Date**: 26 Octobre 2025
- **Horaire**: 09:30 - 18:00 (GMT+1)
- **Email de contact**: contact@guelmim-investor-day.ma
- **Type**: Site web statique (HTML/CSS/JavaScript)

## ✅ Checklist Pré-Déploiement

### Fichiers Vérifiés
- ✅ index.html - Page d'accueil avec toutes les sections
- ✅ live.html - Page de diffusion en direct
- ✅ contact.html - Page de contact avec formulaire
- ✅ Toutes les images présentes dans `/images`
- ✅ CSS responsive optimisé pour mobile, tablet, desktop
- ✅ JavaScript fonctionnel (countdown, modals, navigation)

### Configuration
- ✅ Date de l'événement: 26 Octobre 2025
- ✅ Email: contact@guelmim-investor-day.ma
- ✅ YouTube Live ID: jfKfPfyJRdk
- ✅ Programme: 2 jours (26-27 octobre)

## 🚀 Déploiement sur Hostinger

### Méthode 1: Upload via FTP (Recommandé)

1. **Connexion FTP**
   - Ouvrez FileZilla ou votre client FTP préféré
   - Utilisez les identifiants FTP fournis par Hostinger
   - Connectez-vous à votre serveur

2. **Upload des fichiers**
   - Uploadez TOUS les fichiers et dossiers à la racine de `public_html`
   - Structure à maintenir:
     ```
     public_html/
     ├── index.html
     ├── live.html
     ├── contact.html
     ├── assets/
     │   ├── css/
     │   └── js/
     ├── data/
     ├── images/
     └── DEPLOYMENT-GUIDE.md
     ```

3. **Vérification**
   - Accédez à votre domaine: `https://votre-domaine.com`
   - Testez toutes les pages: index, live, contact
   - Vérifiez le responsive sur mobile

### Méthode 2: File Manager Hostinger

1. Connectez-vous au panneau Hostinger
2. Allez dans "File Manager"
3. Naviguez vers `public_html`
4. Uploadez tous les fichiers (vous pouvez zipper le dossier et l'extraire)
5. Vérifiez les permissions (755 pour dossiers, 644 pour fichiers)

## 📱 Tests Responsives

### À tester sur chaque page:

**Mobile (< 768px)**
- ✅ Menu burger fonctionne
- ✅ Textes lisibles
- ✅ Images bien dimensionnées
- ✅ Formulaires utilisables
- ✅ Banner vertical sur hero

**Tablet (768px - 1024px)**
- ✅ Layout adapté
- ✅ Navigation horizontale
- ✅ Grilles à 2 colonnes
- ✅ Banner horizontal

**Desktop (> 1024px)**
- ✅ Layout complet
- ✅ Tous les éléments visibles
- ✅ Animations fluides
- ✅ Banner pleine largeur

## 🔧 Configuration Finale

### Email du Formulaire de Contact
Le formulaire utilise Formspree. Pour l'activer:
1. Le formulaire est déjà configuré avec `action="https://formspree.io/f/xgvewpnn"`
2. Les soumissions seront envoyées à `contact@guelmim-investor-day.ma`

### YouTube Live
- Video ID configuré: `jfKfPfyJRdk`
- Changez-le dans `config.json` si nécessaire

### Countdown
- Date: 26 Octobre 2025, 09:30
- Configuré dans `assets/js/simple-init.js` et `data/config.json`

## 📂 Structure des Fichiers

```
Mohamed Ben chakroun/
├── index.html                 # Page d'accueil
├── live.html                  # Page live stream
├── contact.html               # Page contact
├── assets/
│   ├── css/
│   │   └── styles.css        # CSS principal (2570 lignes)
│   └── js/
│       ├── main.js           # JavaScript principal
│       ├── simple-init.js    # Initialisation (countdown, speakers)
│       ├── nav.js            # Navigation mobile
│       └── image-loader.js   # Chargement d'images
├── data/
│   ├── config.json           # Configuration (dates, email)
│   ├── content.json          # Contenu du site
│   ├── programme.json        # Programme des 2 jours
│   └── speakers.json         # Liste des intervenants
└── images/
    ├── logo.png
    ├── LE ROI MOHAMED 6.jpg
    ├── slides/
    │   ├── Investor day.png        # Banner desktop
    │   └── Investor day bMobile.png # Banner mobile
    └── speakers/                    # Photos des intervenants
```

## 🎨 Personnalisation

### Changer les Couleurs
Éditez `assets/css/styles.css` (lignes 5-12):
```css
--color-primary: #1e3a8a;      /* Bleu foncé */
--color-accent: #3b82f6;        /* Bleu moyen */
--color-accent-dark: #2563eb;   /* Bleu accent */
```

### Modifier le Programme
Éditez `data/programme.json` - Structure:
```json
{
  "days": [
    {
      "date": "DAY 1 – 26 Octobre 2025",
      "items": [
        {
          "time": "09H30 - 10H00",
          "title": "Titre",
          "description": "Description"
        }
      ]
    }
  ]
}
```

### Ajouter des Intervenants
Éditez `data/speakers.json` et ajoutez une photo dans `images/speakers/`

## 🔒 Sécurité

- ✅ Pas de données sensibles dans le code
- ✅ Formulaires avec validation
- ✅ Emails obfusqués dans le code
- ✅ Site 100% statique = sécurisé

## 📊 Performance

### Optimisations Appliquées
- ✅ CSS minimaliste et organisé
- ✅ Images optimisées
- ✅ JavaScript léger et efficace
- ✅ Lazy loading pour la vidéo YouTube
- ✅ Responsive images (desktop/mobile)

### Temps de Chargement Attendus
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Total Page Size: ~2MB (avec images)

## 🆘 Dépannage

### Le site ne s'affiche pas
1. Vérifiez que `index.html` est à la racine de `public_html`
2. Vérifiez les permissions des fichiers (644)
3. Videz le cache du navigateur

### Les images ne se chargent pas
1. Vérifiez que le dossier `images/` est uploadé
2. Vérifiez les chemins relatifs dans HTML
3. Vérifiez les permissions (755 pour dossiers, 644 pour images)

### Le menu mobile ne fonctionne pas
1. Vérifiez que `assets/js/nav.js` est bien uploadé
2. Ouvrez la console (F12) pour voir les erreurs
3. Vérifiez le cache du navigateur

### Le formulaire de contact ne marche pas
1. Le formulaire utilise Formspree - aucune configuration serveur nécessaire
2. Vérifiez la connexion internet
3. Alternative: Le bouton "Ouvrir votre client email" utilise mailto

## 📞 Support

Pour toute question technique:
- Email: contact@guelmim-investor-day.ma
- Documentation: Ce fichier DEPLOYMENT-GUIDE.md

## ✨ Finalisation

Le site est **100% prêt** pour la production:
- ✅ Toutes les pages sont responsive
- ✅ Toutes les fonctionnalités testées
- ✅ Images optimisées et présentes
- ✅ Email de contact configuré
- ✅ Date et programme à jour (26-27 octobre 2025)
- ✅ Design moderne et professionnel
- ✅ Compatible tous navigateurs
- ✅ Optimisé pour mobile, tablet, desktop

**Prêt à déployer!** 🚀
