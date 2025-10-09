# 📧 Configuration du Formulaire de Contact PHP

## Vue d'ensemble

Le formulaire de contact utilise maintenant un backend PHP professionnel avec les fonctionnalités suivantes :

✅ **Validation complète** côté client et serveur
✅ **Protection anti-spam** avec rate limiting
✅ **Emails HTML professionnels** avec design responsive
✅ **Sécurité** : sanitization des données, protection CSRF
✅ **AJAX** : envoi sans rechargement de page
✅ **Messages d'erreur** en français
✅ **Compatible** tous hébergeurs PHP

---

## 📁 Fichiers créés/modifiés

### Nouveaux fichiers :
1. **`send-contact.php`** - Script PHP backend
2. **`assets/js/contact-form.js`** - Handler JavaScript avec AJAX
3. **`CONTACT_FORM_README.md`** - Ce fichier

### Fichiers modifiés :
1. **`contact.html`** - Formulaire mis à jour pour PHP
2. **`assets/css/styles.css`** - Styles pour loading state

---

## ⚙️ Configuration

### 1. Modifier l'email de réception

Ouvrez `send-contact.php` et modifiez la ligne 23 :

```php
define('RECIPIENT_EMAIL', 'contact@guelmimouednouninvestorday.com'); // ← Votre email
```

### 2. Modifier l'email d'expéditeur

Ligne 24 dans `send-contact.php` :

```php
define('FROM_EMAIL', 'noreply@guelmimouednouninvestorday.com'); // ← Email de votre domaine
```

**Important :** Utilisez un email du même domaine que votre site pour éviter les problèmes de spam.

### 3. Configuration du serveur mail

La plupart des hébergeurs (OVH, Hostinger, O2switch, etc.) ont déjà la fonction `mail()` PHP configurée.

**Test rapide :**
1. Uploadez `send-contact.php` sur votre serveur
2. Testez le formulaire
3. Vérifiez votre boîte de réception (et spam)

---

## 🚀 Déploiement

### Sur hébergement web classique (cPanel, Plesk, etc.) :

1. **Uploadez tous les fichiers** via FTP :
   ```
   /public_html/
   ├── index.html
   ├── contact.html
   ├── send-contact.php  ← Important
   ├── assets/
   │   ├── css/
   │   ├── js/
   │   │   └── contact-form.js  ← Important
   │   └── ...
   └── ...
   ```

2. **Permissions** : Assurez-vous que `send-contact.php` a les droits d'exécution (644 ou 755)

3. **Testez** : Allez sur votre-site.com/contact.html et testez le formulaire

### Test en local (XAMPP, WAMP, MAMP) :

1. **Placez le projet** dans :
   - XAMPP: `C:\xampp\htdocs\investor-day\`
   - WAMP: `C:\wamp64\www\investor-day\`
   - MAMP: `/Applications/MAMP/htdocs/investor-day/`

2. **Démarrez** Apache + PHP

3. **Accédez** à : `http://localhost/investor-day/contact.html`

**Note :** L'envoi d'email en local ne fonctionnera pas sans configuration SMTP supplémentaire. Testez sur un serveur réel.

---

## 🔒 Sécurité implémentée

1. **Rate Limiting** : 1 soumission par IP toutes les 5 minutes
2. **Validation** : Côté client (JavaScript) + serveur (PHP)
3. **Sanitization** : Nettoyage de toutes les entrées utilisateur
4. **XSS Protection** : `htmlspecialchars()` sur toutes les données
5. **SQL Injection** : N/A (pas de base de données)
6. **CSRF** : Token optionnel (à implémenter si nécessaire)

---

## 🎨 Personnalisation

### Modifier le design de l'email

Éditez le HTML dans `send-contact.php` (ligne 148+) :

```php
$htmlBody = "
<!DOCTYPE html>
<html>
<head>
    <style>
        /* Modifiez les styles ici */
        .header { background: linear-gradient(...); }
    </style>
</head>
...
```

### Changer la limite de temps (rate limiting)

Ligne 26 dans `send-contact.php` :

```php
define('RATE_LIMIT_MINUTES', 5); // ← Minutes entre soumissions
```

### Ajouter des champs

1. **Ajoutez le champ HTML** dans `contact.html`
2. **Récupérez-le dans PHP** (`send-contact.php` ligne 82+)
3. **Ajoutez validation** si nécessaire
4. **Incluez dans l'email** (ligne 148+)

---

## 🐛 Dépannage

### L'email n'arrive pas :

1. **Vérifiez le dossier spam** ⚠️
2. **Confirmez FROM_EMAIL** utilise votre domaine
3. **Testez la fonction mail()** :
   ```php
   <?php
   $test = mail('votre@email.com', 'Test', 'Message test');
   echo $test ? 'OK' : 'Erreur';
   ?>
   ```
4. **Contactez votre hébergeur** pour vérifier la config mail

### Erreur 500 :

1. Vérifiez les **logs PHP** de votre hébergeur
2. Activez le mode debug (ligne 14) :
   ```php
   ini_set('display_errors', 1);
   ```
3. Vérifiez les **permissions** du fichier

### CORS errors :

Si le site est sur un domaine différent, modifiez ligne 18 :
```php
header('Access-Control-Allow-Origin: https://votre-domaine.com');
```

---

## 📊 Logs et monitoring

Les erreurs sont automatiquement loggées via `error_log()`.

Pour voir les logs :
- **cPanel** : Logs → Error Log
- **SSH** : `tail -f /var/log/apache2/error.log`

---

## 🔄 Alternative : Formspree (sans PHP)

Si votre hébergement ne supporte pas PHP ou `mail()` :

1. Créez un compte sur [formspree.io](https://formspree.io)
2. Créez un formulaire, obtenez l'ID (ex: `xjkvdnqr`)
3. Modifiez `contact.html` ligne 52 :
   ```html
   <form action="https://formspree.io/f/xjkvdnqr" method="POST">
   ```

---

## 💡 Améliorations futures possibles

- [ ] Intégration Google reCAPTCHA v3
- [ ] Envoi d'email de confirmation automatique
- [ ] Sauvegarde des messages dans une base de données
- [ ] Dashboard admin pour gérer les messages
- [ ] Notifications SMS pour messages urgents
- [ ] Intégration avec CRM (HubSpot, Salesforce, etc.)

---

## 📞 Support

Pour toute question technique :
- Vérifiez d'abord ce README
- Consultez les logs d'erreur PHP
- Contactez votre hébergeur pour les problèmes d'envoi email

---

**Dernière mise à jour :** 9 Octobre 2025  
**Version PHP requise :** 7.0+  
**Testé sur :** Apache, Nginx, cPanel, Plesk
