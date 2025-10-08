# 🚀 Guide de Démarrage Rapide

## Étapes pour Lancer le Site

### 1. Vérifier la Structure des Fichiers

Assurez-vous que vous avez tous les fichiers :

```
✓ index.html
✓ live.html
✓ contact.html
✓ sitemap.xml
✓ robots.txt
✓ README.md
✓ accessibility-checklist.md
✓ assets/css/styles.css
✓ assets/js/main.js
✓ assets/js/slider.js
✓ assets/js/countdown.js
✓ assets/js/modal.js
✓ data/config.json
✓ data/content.json
✓ data/programme.json
✓ data/speakers.json
✓ data/president-speech.md
✓ images/README.md
```

### 2. Ajouter Vos Images

**Avant de lancer le site, ajoutez vos images :**

1. **Logo** : `images/logo.png` (transparent, ~120x60px)
2. **Favicon** : `images/favicon.png` (32x32 ou 64x64px)
3. **Slides** : 
   - `images/slides/slide-1.jpg`
   - `images/slides/slide-2.jpg`
   - `images/slides/slide-3.jpg`
4. **Photos des intervenants** :
   - `images/speakers/mbarka-bouaida.jpg`
   - `images/speakers/mohamed-najem-abhay.jpg`
   - `images/speakers/cheick-oumar-sylla.jpg`
   - `images/speakers/ahmed-bennani.jpg`

**Si vous n'avez pas encore les images**, utilisez des placeholders temporaires :
- Logo : https://via.placeholder.com/120x60/1e3a8a/ffffff?text=Logo
- Slides : https://via.placeholder.com/1920x1080/1e3a8a/ffffff?text=Slide+1
- Speakers : https://via.placeholder.com/800x800/f59e0b/ffffff?text=Photo

### 3. Configurer l'Événement

Éditez `data/config.json` :

```json
{
  "eventStart": "2025-10-12T09:00:00",
  "timezone": "Africa/Casablanca",
  "youtubeChannelId": "VOTRE_ID_YOUTUBE",
  "youtubeLiveId": "VOTRE_ID_STREAM",
  "contactEmail": "contact@votre-email.ma"
}
```

### 4. Lancer le Site en Local

**Option A - Avec Node.js :**
```bash
npx serve .
```
Ouvrez http://localhost:3000

**Option B - Avec Python :**
```bash
python -m http.server 8000
```
Ouvrez http://localhost:8000

**Option C - Avec VS Code :**
- Installez l'extension "Live Server"
- Clic droit sur `index.html` → "Open with Live Server"

### 5. Tester le Site

✅ **Checklist de Test Rapide :**

- [ ] La page d'accueil s'affiche correctement
- [ ] Le slider change automatiquement toutes les 5 secondes
- [ ] Le compte à rebours affiche le temps restant jusqu'au 12/10/2025
- [ ] Cliquer sur un intervenant ouvre sa biographie
- [ ] Le bouton "Lire la suite" affiche le discours complet
- [ ] La page `/live.html` fonctionne
- [ ] La page `/contact.html` valide le formulaire
- [ ] Navigation au clavier fonctionne (Tab pour naviguer)
- [ ] Les modales se ferment avec Escape

### 6. Éditer le Contenu

**Pour changer les textes :**
1. Ouvrez `data/content.json`
2. Modifiez les textes
3. Rafraîchissez le navigateur (F5)

**Pour modifier le programme :**
1. Ouvrez `data/programme.json`
2. Ajoutez/supprimez des sessions
3. Rafraîchissez le navigateur

**Pour ajouter/modifier des intervenants :**
1. Ouvrez `data/speakers.json`
2. Ajoutez un nouvel intervenant avec son slug
3. Ajoutez sa photo dans `images/speakers/`
4. Rafraîchissez le navigateur

### 7. Déployer sur GitHub Pages

```bash
# Initialiser Git
git init

# Ajouter tous les fichiers
git add .

# Premier commit
git commit -m "Initial commit - Guelmim Investor Day website"

# Créer le repository sur GitHub
# Puis connecter et pousser :
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/guelmim-investor-day.git
git push -u origin main
```

**Activer GitHub Pages :**
1. Allez sur Settings → Pages
2. Source : Deploy from branch
3. Branch : main / root
4. Save

Votre site sera disponible sur : `https://VOTRE_USERNAME.github.io/guelmim-investor-day/`

### 8. Configurer le Live YouTube

**Quand vous avez l'ID de votre stream :**

1. Éditez `data/config.json`
2. Ajoutez l'ID : `"youtubeLiveId": "VOTRE_ID_STREAM"`
3. La page live chargera automatiquement votre stream

### 9. Activer le Formulaire de Contact (Optionnel)

**Méthode Formspree (la plus simple) :**

1. Créez un compte sur https://formspree.io
2. Créez un nouveau formulaire
3. Copiez l'endpoint (ex: `https://formspree.io/f/xyzabc123`)
4. Éditez `contact.html`, ligne ~40, modifiez :
   ```html
   <form id="contactForm" action="https://formspree.io/f/VOTRE_ID" method="POST">
   ```

## ⚡ Commandes Utiles

```bash
# Lancer le serveur local
npx serve .

# Vérifier les erreurs JSON
cat data/config.json | python -m json.tool

# Optimiser les images (si vous avez ImageMagick)
magick mogrify -resize 1920x1080 -quality 85 images/slides/*.jpg
magick mogrify -resize 800x800 -quality 85 images/speakers/*.jpg

# Initialiser Git
git init

# Voir les changements
git status

# Ajouter et committer
git add .
git commit -m "Update content"

# Pousser vers GitHub
git push
```

## 🐛 Problèmes Courants

### Le slider ne fonctionne pas
- Vérifiez que les images existent dans `images/slides/`
- Ouvrez la console (F12) pour voir les erreurs

### Le compte à rebours ne s'affiche pas
- Vérifiez que `data/config.json` est valide
- Vérifiez la date au format `YYYY-MM-DDTHH:MM:SS`

### Les intervenants ne s'affichent pas
- Vérifiez que `data/speakers.json` est valide
- Vérifiez que les photos existent dans `images/speakers/`
- Les noms de fichiers doivent correspondre exactement

### Erreur "Failed to load JSON"
- Vous devez utiliser un serveur local (pas `file://`)
- Utilisez `npx serve` ou Python server

### Les images ne s'affichent pas
- Vérifiez les chemins (sensible à la casse)
- Vérifiez que les fichiers existent
- Regardez la console pour les erreurs 404

## 📞 Support

Pour toute question, consultez :
- `README.md` - Documentation complète
- `accessibility-checklist.md` - Guide d'accessibilité
- `images/README.md` - Spécifications des images

## ✨ Prochaines Étapes

1. [ ] Ajouter vos vraies images
2. [ ] Personnaliser le contenu dans `/data`
3. [ ] Configurer le YouTube Live ID
4. [ ] Tester l'accessibilité (voir checklist)
5. [ ] Déployer sur GitHub Pages
6. [ ] Configurer le formulaire de contact (Formspree)
7. [ ] Partager le lien !

---

**Bon succès avec votre événement Guelmim-Oued Noun Investor Day ! 🎉**
