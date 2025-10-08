# 🚀 GUIDE RAPIDE - GitHub Pages

## ⚡ MÉTHODE AUTOMATIQUE (Recommandée)

### Exécutez le script PowerShell :

```powershell
cd "c:\Users\Mohamed Rhzaoui\Desktop\Mohamed Ben chakroun"
.\deploy-github.ps1
```

Le script va :
- ✅ Initialiser Git automatiquement
- ✅ Vous demander l'URL de votre repository GitHub
- ✅ Créer un commit avec vos modifications
- ✅ Pousser le code sur GitHub
- ✅ Ouvrir la page des paramètres pour activer GitHub Pages

---

## 📝 MÉTHODE MANUELLE

### Étape 1 : Créer le Repository sur GitHub

1. Allez sur https://github.com
2. Cliquez sur **"New Repository"** (bouton vert)
3. Remplissez :
   - **Nom** : `guelmim-investor-day`
   - **Description** : `Site officiel Guelmim Investor Day 2025`
   - **Public** ou **Private** (votre choix)
   - **NE cochez RIEN** (pas de README, .gitignore, etc.)
4. Cliquez **"Create Repository"**

### Étape 2 : Pousser le Code

Ouvrez PowerShell dans votre dossier :

```powershell
# Se placer dans le dossier
cd "c:\Users\Mohamed Rhzaoui\Desktop\Mohamed Ben chakroun"

# Initialiser Git (si pas déjà fait)
git init

# Ajouter tous les fichiers
git add .

# Créer le premier commit
git commit -m "🎉 Site Guelmim Investor Day 2025 - Version complète"

# Renommer la branche en main
git branch -M main

# Lier au repository (REMPLACEZ par VOTRE URL)
git remote add origin https://github.com/VOTRE-USERNAME/guelmim-investor-day.git

# Pousser sur GitHub
git push -u origin main
```

**⚠️ IMPORTANT** : Remplacez `VOTRE-USERNAME` par votre vrai nom d'utilisateur GitHub !

### Étape 3 : Activer GitHub Pages

1. Allez sur votre repository : `https://github.com/VOTRE-USERNAME/guelmim-investor-day`
2. Cliquez sur **"Settings"** (onglet en haut)
3. Dans le menu gauche → **"Pages"**
4. **Source** : Sélectionnez **"Deploy from a branch"**
5. **Branch** : Sélectionnez **"main"** et **"/ (root)"**
6. Cliquez **"Save"**

### Étape 4 : Attendre le Déploiement

- ⏰ Attendez **1-2 minutes**
- 🔄 Rafraîchissez la page
- ✅ Un message apparaîtra : **"Your site is live at..."**

---

## 🔗 VOTRE SITE SERA DISPONIBLE SUR :

```
https://VOTRE-USERNAME.github.io/guelmim-investor-day/
```

**Exemple** : Si votre username est `mohamedben`, l'URL sera :
```
https://mohamedben.github.io/guelmim-investor-day/
```

---

## 📱 APRÈS MODIFICATIONS

Chaque fois que vous modifiez le site :

```powershell
# Se placer dans le dossier
cd "c:\Users\Mohamed Rhzaoui\Desktop\Mohamed Ben chakroun"

# Voir ce qui a changé
git status

# Ajouter les modifications
git add .

# Créer un commit
git commit -m "📝 Description de vos changements"

# Pousser sur GitHub
git push
```

**Le site sera automatiquement mis à jour en 1-2 minutes !** 🚀

---

## ✅ GARANTIE : AUCUN PROBLÈME !

### Pourquoi votre site fonctionnera parfaitement ?

1. ✅ **100% Statique** : HTML + CSS + JavaScript pur
2. ✅ **Pas de Backend** : Pas de serveur PHP, Node.js, Python
3. ✅ **Pas de Base de Données** : Tout est dans les fichiers
4. ✅ **Chemins Relatifs** : Tous les liens fonctionnent
5. ✅ **HTTPS Gratuit** : Certificat SSL automatique
6. ✅ **CDN Global** : Rapide partout dans le monde
7. ✅ **99.9% Uptime** : Infrastructure GitHub

### Ce qui fonctionne sur GitHub Pages :

- ✅ **Navigation** : Tous les liens entre pages
- ✅ **CSS & JavaScript** : Tous les styles et animations
- ✅ **Images** : Logo, photos des speakers, slides
- ✅ **Modals** : Inscription, Speakers, Discours Royal
- ✅ **Countdown** : Compte à rebours dynamique
- ✅ **YouTube Embed** : Vidéo live sur live.html
- ✅ **Formulaire** : Contact form (avec Formspree configuré)
- ✅ **Responsive** : Mobile, Tablet, Desktop

### Ce qui NE fonctionnera PAS (mais c'est normal !) :

- ❌ **Envoi d'emails direct** : Vous devez utiliser Formspree/EmailJS
  - **Solution** : Déjà configuré dans contact.html
- ❌ **Base de données** : Pas de MySQL, PostgreSQL
  - **Solution** : Pas nécessaire, tout est dans les fichiers JSON

---

## 🛠️ RÉSOLUTION DE PROBLÈMES

### Problème : "Permission denied" lors du push

**Solution** :
```powershell
# Générer une clé SSH
ssh-keygen -t ed25519 -C "votre-email@example.com"

# Ajouter à l'agent SSH
ssh-add ~/.ssh/id_ed25519

# Copier la clé publique
cat ~/.ssh/id_ed25519.pub

# Aller sur GitHub → Settings → SSH Keys → Add New
# Coller la clé et sauvegarder

# Changer l'URL remote en SSH
git remote set-url origin git@github.com:VOTRE-USERNAME/guelmim-investor-day.git
```

### Problème : "fatal: not a git repository"

**Solution** :
```powershell
cd "c:\Users\Mohamed Rhzaoui\Desktop\Mohamed Ben chakroun"
git init
```

### Problème : Le site ne s'affiche pas après 5 minutes

**Solutions** :
1. Vérifier que GitHub Pages est activé (Settings → Pages)
2. Vérifier que la branche est "main" (pas "master")
3. Vider le cache du navigateur (Ctrl + Shift + Delete)
4. Essayer en navigation privée

### Problème : CSS/JS ne se chargent pas

**Cause** : Chemins absolus (commence par `/`)

**Vérifier dans index.html** :
```html
✅ CORRECT : <link rel="stylesheet" href="assets/css/styles.css">
❌ INCORRECT : <link rel="stylesheet" href="/assets/css/styles.css">
```

**Votre site utilise déjà les bons chemins !** ✅

---

## 🎨 PERSONNALISATION

### Changer le Nom du Repository

Si vous voulez un autre nom que `guelmim-investor-day` :

1. Sur GitHub → Settings → Repository Name
2. Changez le nom
3. Localement :
   ```powershell
   git remote set-url origin https://github.com/VOTRE-USERNAME/NOUVEAU-NOM.git
   ```

### Utiliser un Domaine Personnalisé

Si vous avez `guelmim-investor-day.ma` :

1. Créer un fichier `CNAME` :
   ```powershell
   echo "guelmim-investor-day.ma" > CNAME
   git add CNAME
   git commit -m "🌐 Ajout domaine personnalisé"
   git push
   ```

2. Configurer votre DNS (chez votre registrar) :
   ```
   Type: CNAME
   Name: www
   Value: VOTRE-USERNAME.github.io
   ```

3. Sur GitHub → Settings → Pages → Custom Domain :
   - Entrer : `guelmim-investor-day.ma`
   - Cocher "Enforce HTTPS"

---

## 📊 STATISTIQUES DU SITE

### Voir les Visiteurs

GitHub vous donne des statistiques gratuites :

1. Allez sur votre repository
2. Cliquez sur **"Insights"** (onglet en haut)
3. Cliquez sur **"Traffic"** (menu gauche)

Vous verrez :
- 👥 Nombre de visiteurs uniques
- 👁️ Nombre de vues de pages
- 🌍 D'où viennent les visiteurs
- 📊 Graphiques sur 14 jours

---

## 🎉 FÉLICITATIONS !

Votre site **Guelmim Investor Day 2025** est maintenant :

- ✅ Sur GitHub avec versioning
- ✅ Déployé sur Internet (GitHub Pages)
- ✅ Accessible 24/7 partout dans le monde
- ✅ Avec HTTPS sécurisé (certificat SSL)
- ✅ Rapide grâce au CDN de GitHub
- ✅ Gratuit à 100% !

### 🔗 Partagez votre lien :

```
https://VOTRE-USERNAME.github.io/guelmim-investor-day/
```

---

## 📞 AIDE SUPPLÉMENTAIRE

- **Documentation GitHub Pages** : https://docs.github.com/pages
- **Guide Git** : https://git-scm.com/book/fr/v2
- **Fichier complet** : Voir `GITHUB-DEPLOYMENT.md`

---

**Fait avec ❤️ pour la Région Guelmim-Oued Noun**

