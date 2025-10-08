# ✅ Checklist de Déploiement Rapide

## Avant de déployer

- [ ] Tous les fichiers sont présents localement
- [ ] Les 3 pages HTML s'affichent correctement en local
- [ ] Toutes les images sont dans le dossier `images/`
- [ ] Le dossier `assets/` contient CSS et JS
- [ ] Le dossier `data/` contient les 4 fichiers JSON

## Upload sur Hostinger

### Option 1: Via FTP (Recommandé)
1. [ ] Ouvrir FileZilla
2. [ ] Se connecter avec identifiants Hostinger
3. [ ] Aller dans `public_html`
4. [ ] Supprimer les fichiers existants (si présents)
5. [ ] Uploader TOUT le contenu du dossier
6. [ ] Vérifier que la structure est correcte

### Option 2: Via File Manager
1. [ ] Se connecter au panneau Hostinger
2. [ ] Ouvrir File Manager
3. [ ] Aller dans `public_html`
4. [ ] Upload ou drag & drop tous les fichiers
5. [ ] Vérifier les permissions (755/644)

## Tests Post-Déploiement

### Test des Pages
- [ ] `https://votre-domaine.com` → Page d'accueil OK
- [ ] `https://votre-domaine.com/live.html` → Page live OK
- [ ] `https://votre-domaine.com/contact.html` → Page contact OK

### Test de Navigation
- [ ] Cliquer sur "Live" dans le menu → Redirige vers live.html
- [ ] Cliquer sur "Contact" → Redirige vers contact.html
- [ ] Cliquer sur "Accueil" → Retour à index.html
- [ ] Menu mobile (burger) fonctionne
- [ ] Scroll vers sections (#contexte, #programme, etc.)

### Test des Images
- [ ] Logo s'affiche dans header
- [ ] Banner hero s'affiche (desktop et mobile)
- [ ] Photo du Roi s'affiche dans section Discours Royal
- [ ] 8 photos speakers s'affichent

### Test des Fonctionnalités
- [ ] Countdown affiche le temps jusqu'au 26 octobre
- [ ] Bouton "S'inscrire" ouvre le modal
- [ ] Formulaire d'inscription fonctionne (mailto)
- [ ] Cliquer sur un speaker ouvre son modal
- [ ] Bouton "Lire le discours" ouvre le modal royal
- [ ] Formulaire contact envoie bien (Formspree)

### Test Responsive

**Mobile (utiliser Chrome DevTools ou téléphone réel)**
- [ ] Menu burger apparaît
- [ ] Menu s'ouvre et se ferme
- [ ] Banner vertical visible
- [ ] Textes lisibles
- [ ] Countdown 2x2
- [ ] Speakers en 1 colonne
- [ ] Footer en 1 colonne

**Tablet (iPad, 768px-1024px)**
- [ ] Navigation horizontale
- [ ] Banner horizontal
- [ ] Speakers en 2 colonnes
- [ ] Layout adapté

**Desktop (> 1024px)**
- [ ] Tout s'affiche parfaitement
- [ ] Logo 60px
- [ ] Speakers en 3 colonnes
- [ ] Footer 3 colonnes

## Vérifications Finales

### Contenu
- [ ] Date affichée: 26 Octobre 2025
- [ ] Horaire: 09:30 - 18:00
- [ ] Email: contact@guelmim-investor-day.ma
- [ ] Programme: 2 jours complets
- [ ] 8 speakers avec infos complètes

### Performance
- [ ] Page se charge rapidement (< 3 secondes)
- [ ] Images optimisées
- [ ] Pas d'erreurs dans Console (F12)
- [ ] Smooth scroll fonctionne

### SEO & Meta
- [ ] Title dans onglet correct
- [ ] Favicon (logo) visible
- [ ] Meta description présente

## En Cas de Problème

### Le site ne s'affiche pas
1. Vider le cache navigateur (Ctrl + F5)
2. Vérifier que `index.html` est bien à la racine de `public_html`
3. Vérifier les permissions des fichiers

### Images ne se chargent pas
1. Vérifier que le dossier `images/` est uploadé
2. Vérifier les chemins (doivent être relatifs: `./images/`)
3. Vérifier permissions (644 pour images)

### Menu mobile ne fonctionne pas
1. Ouvrir Console (F12) pour voir les erreurs
2. Vérifier que `assets/js/nav.js` est présent
3. Vider le cache

### Formulaire ne marche pas
1. Formspree: vérifier l'email dans le code
2. Alternative: utiliser le bouton mailto
3. Vérifier connexion internet

## Contact Support

Si tout échoue:
- Email: contact@guelmim-investor-day.ma
- Support Hostinger: panneau d'administration

---

## 🎉 Site Déployé avec Succès!

Une fois tous les tests passés:
- ✅ Partager l'URL du site
- ✅ Tester sur plusieurs appareils
- ✅ Monitorer les inscriptions
- ✅ Préparer pour le jour J (26 octobre 2025)

**Le site est maintenant LIVE! 🚀**
