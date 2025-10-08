# 🚀 Checklist de Lancement

Utilisez cette checklist pour vous assurer que tout est prêt avant le déploiement en production.

## ☑️ Pré-déploiement

### Images
- [ ] Logo ajouté (`images/logo.png`)
- [ ] Favicon ajouté (`images/favicon.png`)
- [ ] 3 images de slider ajoutées (`images/slides/slide-1.jpg`, etc.)
- [ ] Photos de tous les intervenants ajoutées (`images/speakers/`)
- [ ] Toutes les images sont optimisées (< 200KB)

### Configuration
- [ ] Date de l'événement correcte dans `data/config.json` (2025-10-12T09:00:00)
- [ ] YouTube Live ID configuré dans `data/config.json`
- [ ] Email de contact configuré dans `data/config.json`
- [ ] Timezone correcte (Africa/Casablanca)

### Contenu
- [ ] Tous les textes sont en français et sans fautes
- [ ] Les informations des intervenants sont exactes
- [ ] Le programme des 2 jours est complet
- [ ] Le discours de la présidente est finalisé
- [ ] Les biographies sont complètes
- [ ] Les liens sociaux des intervenants sont corrects (si fournis)

### Tests en Local
- [ ] Le site fonctionne avec `npx serve .` ou Python server
- [ ] Le slider change automatiquement toutes les 5 secondes
- [ ] Le compte à rebours affiche le bon temps restant
- [ ] Les modales s'ouvrent et se ferment correctement
- [ ] Le formulaire de contact valide les champs
- [ ] La page live charge l'embed YouTube
- [ ] Toutes les images s'affichent correctement
- [ ] Aucune erreur dans la console (F12)

### Tests Responsive
- [ ] Testé sur Chrome desktop
- [ ] Testé sur Firefox desktop
- [ ] Testé sur Safari (Mac/iOS)
- [ ] Testé sur Edge
- [ ] Testé sur mobile (< 640px)
- [ ] Testé sur tablette (768-1024px)
- [ ] Pas de défilement horizontal
- [ ] Tous les boutons sont cliquables/tapables

### Tests d'Accessibilité
- [ ] Navigation au clavier fonctionne (Tab, Enter, Escape)
- [ ] Indicateurs de focus visibles sur tous les éléments
- [ ] axe DevTools : 0 erreurs
- [ ] WAVE : 0 erreurs
- [ ] Testé avec un lecteur d'écran (NVDA/VoiceOver)
- [ ] Zoom à 200% : tout reste lisible
- [ ] Contraste de couleurs validé (WebAIM)

### Tests de Performance
- [ ] Lighthouse Desktop : Score >= 90
- [ ] Lighthouse Mobile : Score >= 80
- [ ] Temps de chargement initial < 3 secondes
- [ ] Images lazy-loadées correctement
- [ ] Aucune ressource bloquante

### SEO & Meta Tags
- [ ] Meta description présente sur toutes les pages
- [ ] Meta keywords présents
- [ ] Open Graph tags configurés
- [ ] Sitemap.xml mis à jour avec le bon domaine
- [ ] Robots.txt configuré
- [ ] Favicon visible dans l'onglet

---

## ☑️ Déploiement

### GitHub
- [ ] Repository créé sur GitHub
- [ ] Code poussé sur la branche `main`
- [ ] README.md visible sur la page du repository
- [ ] .gitignore configuré

### GitHub Pages
- [ ] GitHub Pages activé dans Settings → Pages
- [ ] Source configurée : `main` branch / `root`
- [ ] Site accessible sur `https://USERNAME.github.io/REPO/`
- [ ] Toutes les pages fonctionnent (index, live, contact)
- [ ] Les images s'affichent correctement
- [ ] Pas d'erreurs 404

### Domaine Personnalisé (Optionnel)
- [ ] Domaine acheté et configuré
- [ ] DNS configuré (CNAME pointant vers GitHub Pages)
- [ ] HTTPS activé (GitHub le fait automatiquement)
- [ ] Sitemap.xml mis à jour avec le nouveau domaine

---

## ☑️ Post-déploiement

### Vérification en Production
- [ ] Site accessible depuis un navigateur externe
- [ ] Toutes les pages chargent correctement
- [ ] Formulaire de contact fonctionne (si configuré avec Formspree)
- [ ] Embed YouTube fonctionne
- [ ] Compte à rebours affiche le bon temps
- [ ] Aucune erreur dans la console
- [ ] Google indexe le site (vérifier après 24-48h)

### Configuration du Formulaire de Contact
- [ ] Formspree / EmailJS / Netlify Forms configuré
- [ ] Email de confirmation de réception configuré
- [ ] Test d'envoi effectué
- [ ] Emails reçus correctement

### YouTube Live (Jour J)
- [ ] Stream YouTube créé et programmé
- [ ] ID du stream ajouté dans `data/config.json`
- [ ] Embed testé avant le début de l'événement
- [ ] Titre et description du stream configurés
- [ ] Chat activé si souhaité

### Communication
- [ ] Lien du site partagé avec l'équipe
- [ ] Instructions d'édition du contenu fournies
- [ ] Contact technique disponible pendant l'événement
- [ ] Plan de secours en cas de problème technique

---

## ☑️ Jour de l'Événement (12 Octobre 2025)

### Avant le Début
- [ ] Vérifier que le site est en ligne
- [ ] Vérifier que le compte à rebours est à 0
- [ ] Vérifier que le message "Événement en direct" s'affiche
- [ ] Vérifier que le lien vers /live fonctionne
- [ ] Lancer le stream YouTube
- [ ] Vérifier que l'embed fonctionne sur /live.html

### Pendant l'Événement
- [ ] Surveiller le bon fonctionnement du stream
- [ ] Vérifier que les participants peuvent accéder au site
- [ ] Répondre aux questions techniques si nécessaire
- [ ] Prendre des captures d'écran pour archives

### Après l'Événement
- [ ] Mettre à jour le site avec un message de remerciement (optionnel)
- [ ] Ajouter une galerie de photos (optionnel)
- [ ] Archiver le replay YouTube sur le site (optionnel)
- [ ] Analyser les statistiques de visite (Google Analytics si configuré)

---

## 📊 Métriques de Succès

### Objectifs de Performance
- ✅ Lighthouse Performance : >= 90 (Desktop), >= 80 (Mobile)
- ✅ Lighthouse Accessibility : >= 95
- ✅ Lighthouse Best Practices : >= 95
- ✅ Lighthouse SEO : >= 95
- ✅ Temps de chargement : < 3 secondes
- ✅ Taux de rebond : < 50%

### Objectifs d'Accessibilité
- ✅ WCAG 2.1 Niveau AA : 100% conforme
- ✅ 0 erreurs dans axe DevTools
- ✅ 0 erreurs dans WAVE
- ✅ Navigation au clavier complète
- ✅ Compatible lecteurs d'écran

---

## 🆘 Plan d'Urgence

### Si le site ne se charge pas
1. Vérifier l'URL (https://USERNAME.github.io/REPO/)
2. Vérifier que GitHub Pages est activé
3. Vérifier que la branche `main` contient les fichiers
4. Attendre 5-10 minutes (GitHub Pages peut prendre du temps)

### Si les images ne s'affichent pas
1. Vérifier les chemins (sensible à la casse)
2. Vérifier que les fichiers sont dans le repository
3. Vérifier la console (F12) pour les erreurs 404

### Si le compte à rebours ne fonctionne pas
1. Vérifier que `data/config.json` est valide
2. Vérifier la date au format ISO (`2025-10-12T09:00:00`)
3. Vérifier qu'il n'y a pas d'erreur dans la console

### Si le formulaire ne s'envoie pas
1. Vérifier que Formspree est configuré
2. Utiliser le lien mailto de fallback
3. Contacter directement par email

### Contact d'Urgence
**Responsable technique :** _____________  
**Email :** _____________  
**Téléphone :** _____________

---

## ✅ Validation Finale

**Date de vérification :** _______________  
**Vérifié par :** _______________  
**Statut :** ☐ Prêt pour le déploiement | ☐ Corrections nécessaires

**Notes :**
_____________________________________________
_____________________________________________
_____________________________________________

---

**Le site est prêt pour le lancement ! 🚀**
