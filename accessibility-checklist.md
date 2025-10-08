# Liste de Vérification Accessibilité

Cette checklist garantit que le site **Guelmim-Oued Noun Investor Day** est conforme aux critères WCAG 2.1 niveau AA.

## ✅ Checklist Complète

### 🎨 Perceptible

#### Contraste des Couleurs

- [ ] Le contraste texte/fond est >= 4.5:1 pour le texte normal
- [ ] Le contraste texte/fond est >= 3:1 pour le texte large (>= 18pt ou >= 14pt gras)
- [ ] Les éléments interactifs (boutons, liens) ont un contraste >= 3:1 avec l'arrière-plan
- [ ] Les états de focus sont clairement visibles
- [ ] Les indicateurs visuels ne reposent pas uniquement sur la couleur

#### Textes Alternatifs

- [ ] Toutes les images ont des attributs `alt` descriptifs
- [ ] Les images décoratives ont des `alt=""` vides
- [ ] Les images complexes (graphiques, cartes) ont des descriptions longues si nécessaire
- [ ] Les logos ont un texte alternatif approprié
- [ ] Les icônes interactives ont des labels accessibles (aria-label)

#### Multimédia

- [ ] Les vidéos YouTube ont des sous-titres disponibles
- [ ] Les animations respectent `prefers-reduced-motion`
- [ ] Les sliders/carrousels ont des contrôles accessibles et peuvent être mis en pause

### ⌨️ Utilisable

#### Navigation au Clavier

- [ ] Tous les éléments interactifs sont accessibles au clavier (Tab)
- [ ] L'ordre de tabulation est logique (suit l'ordre visuel)
- [ ] Les menus déroulants fonctionnent au clavier
- [ ] Les modales peuvent être fermées avec Escape
- [ ] Le focus ne peut pas être piégé (sauf dans les modales actives)
- [ ] Les contrôles du slider fonctionnent avec les flèches du clavier
- [ ] Les liens "skip to main content" sont présents (si nécessaire)

#### Indicateurs de Focus

- [ ] Tous les éléments focusables ont un indicateur de focus visible
- [ ] Le focus est visible sur fond clair ET fond foncé
- [ ] Le focus ne disparaît jamais lors de la navigation
- [ ] Le focus n'est pas masqué par `outline: none` sans alternative

#### Temps

- [ ] Les utilisateurs peuvent mettre en pause, arrêter ou cacher le slider
- [ ] Le compte à rebours ne distrait pas (pas de clignotement)
- [ ] Aucune limite de temps sur les interactions (formulaire)
- [ ] Les animations respectent `prefers-reduced-motion: reduce`

### 🧠 Compréhensible

#### Structure HTML Sémantique

- [ ] Les balises sémantiques sont utilisées (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- [ ] Les titres suivent une hiérarchie logique (H1 → H2 → H3, sans sauts)
- [ ] Il n'y a qu'un seul H1 par page
- [ ] Les listes utilisent `<ul>`, `<ol>`, ou `<dl>` appropriées
- [ ] Les formulaires utilisent `<label>` avec `for` ou imbrication

#### Liens et Boutons

- [ ] Les liens ont un texte descriptif (pas "cliquez ici")
- [ ] Les boutons utilisent `<button>` et non `<div onclick="">`
- [ ] Les liens externes indiquent qu'ils ouvrent dans un nouvel onglet
- [ ] Les liens de navigation sont groupés dans `<nav>`

#### Formulaires

- [ ] Tous les champs ont des labels visibles et associés (`<label for="">`)
- [ ] Les champs requis sont indiqués visuellement ET avec `required` / `aria-required="true"`
- [ ] Les messages d'erreur sont clairs et associés aux champs (`aria-describedby`)
- [ ] Les messages de succès sont annoncés (`role="status"` ou `aria-live="polite"`)
- [ ] Les placeholders ne remplacent pas les labels
- [ ] Les types d'input sont appropriés (email, tel, text, etc.)

#### Langue et Lisibilité

- [ ] L'attribut `lang` est défini sur `<html lang="fr">`
- [ ] Les changements de langue sont marqués avec `lang` si nécessaire
- [ ] Le texte est lisible (taille >= 16px sur mobile)
- [ ] Les lignes ne sont pas trop longues (max-width ~70ch)
- [ ] Les paragraphes ont un espacement suffisant

### 🔧 Robuste

#### ARIA Attributes

- [ ] Les modales ont `role="dialog"`, `aria-modal="true"`, et `aria-labelledby`
- [ ] Les boutons de menu ont `aria-expanded` et `aria-controls`
- [ ] Les régions de contenu dynamique utilisent `aria-live` approprié
- [ ] Les éléments cachés utilisent `aria-hidden="true"` ou `hidden`
- [ ] ARIA n'est utilisé que lorsque le HTML sémantique ne suffit pas
- [ ] Pas de rôles ARIA redondants (ex: `<button role="button">`)

#### Focus Management

- [ ] Le focus est déplacé vers les modales ouvertes
- [ ] Le focus est restauré après fermeture de modal
- [ ] Le focus est piégé dans les modales actives (focus trap)
- [ ] Les éléments cachés ne reçoivent pas le focus

#### JavaScript

- [ ] Le site fonctionne sans JavaScript (dégradation gracieuse) ou affiche un message
- [ ] Les modules ES6 utilisent `type="module"`
- [ ] Les erreurs JS ne bloquent pas les fonctionnalités essentielles
- [ ] Les événements ne reposent pas uniquement sur la souris

## 🛠️ Outils de Test

### Outils Automatisés

1. **[axe DevTools](https://www.deque.com/axe/devtools/)** (Chrome/Firefox)
   - Audit automatique WCAG
   - Détection de problèmes courants

2. **[WAVE](https://wave.webaim.org/)** (Extension navigateur)
   - Analyse visuelle de l'accessibilité
   - Affiche les erreurs directement sur la page

3. **[Lighthouse](https://developers.google.com/web/tools/lighthouse)** (Chrome DevTools)
   - Score d'accessibilité
   - Audit de performances

4. **[Pa11y](https://pa11y.org/)** (CLI)
   ```bash
   npx pa11y http://localhost:3000
   ```

### Tests Manuels

#### Test au Clavier

1. Utilisez **Tab** pour naviguer vers l'avant
2. Utilisez **Shift+Tab** pour naviguer vers l'arrière
3. Utilisez **Enter** ou **Space** pour activer les éléments
4. Utilisez **Escape** pour fermer les modales
5. Vérifiez que le focus est toujours visible
6. Vérifiez que l'ordre de tabulation est logique

#### Test avec Lecteur d'Écran

**Windows :**
- [NVDA](https://www.nvaccess.org/) (gratuit)
- JAWS (payant)

**macOS :**
- VoiceOver (intégré) : Cmd+F5

**Commandes de base NVDA :**
- Insert+Down : Lire à partir du curseur
- H : Naviguer entre les titres
- D : Naviguer entre les landmarks
- B : Naviguer entre les boutons
- K : Naviguer entre les liens

**Checklist lecteur d'écran :**
- [ ] Tous les éléments sont annoncés correctement
- [ ] Les titres sont identifiables
- [ ] Les liens ont un texte descriptif
- [ ] Les boutons indiquent leur fonction
- [ ] Les images ont un texte alternatif
- [ ] Les modales sont annoncées
- [ ] Les messages d'erreur/succès sont annoncés
- [ ] Le contenu dynamique est annoncé (aria-live)

#### Test de Contraste

1. Utilisez [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
2. Testez chaque combinaison texte/fond :
   - Texte principal sur fond blanc
   - Texte sur fond bleu (hero)
   - Liens (bleu) sur fond blanc
   - Boutons orange sur fond blanc/bleu
   - Footer (texte blanc sur fond bleu foncé)

#### Test de Zoom

1. Zoomez le navigateur à 200% (Ctrl/Cmd + +)
2. Vérifiez que :
   - [ ] Tout le contenu reste visible
   - [ ] Pas de défilement horizontal inattendu
   - [ ] Le texte ne se chevauche pas
   - [ ] Les boutons restent cliquables

#### Test Mobile

1. Testez sur de vrais appareils si possible
2. Vérifiez que :
   - [ ] Les zones de toucher font >= 44x44px
   - [ ] Les menus sont accessibles
   - [ ] Le contenu s'adapte correctement
   - [ ] Pas de défilement horizontal
   - [ ] Les formulaires sont utilisables

## 📊 Critères de Succès

Pour valider l'accessibilité, le site doit :

### Scores Minimum

- **axe DevTools** : 0 erreurs critiques
- **WAVE** : 0 erreurs (les alertes sont OK si justifiées)
- **Lighthouse Accessibility** : >= 90/100
- **Tests manuels** : Toutes les tâches principales réalisables au clavier

### Tâches Critiques à Vérifier

1. [ ] Naviguer au clavier de la page d'accueil jusqu'au formulaire de contact
2. [ ] Ouvrir et fermer une modale avec le clavier (Tab, Enter, Esc)
3. [ ] Remplir et soumettre le formulaire de contact au clavier
4. [ ] Naviguer dans le slider avec les flèches
5. [ ] Accéder à la page Live et charger la vidéo
6. [ ] Lire tout le contenu avec un lecteur d'écran
7. [ ] Utiliser le site à 200% de zoom sans problème

## 🐛 Problèmes Courants et Solutions

### Problème : Focus invisible
**Solution :** Ajoutez des styles `:focus-visible` dans le CSS

### Problème : Ordre de tabulation illogique
**Solution :** Vérifiez l'ordre DOM (pas le CSS `order` ou `position`)

### Problème : Images sans alt
**Solution :** Ajoutez `alt` descriptif ou `alt=""` si décoratif

### Problème : Modal impossible à fermer au clavier
**Solution :** Ajoutez `onkeydown` pour Escape et implémentez focus trap

### Problème : Contraste insuffisant
**Solution :** Assombrissez le texte ou éclaircissez le fond

### Problème : Contenu dynamique non annoncé
**Solution :** Utilisez `aria-live="polite"` ou `role="status"`

## 📝 Rapport d'Audit

Après avoir effectué tous les tests, documentez :

1. **Date du test** : _____________
2. **Outils utilisés** : _____________
3. **Navigateurs testés** : _____________
4. **Lecteurs d'écran testés** : _____________
5. **Appareils mobiles testés** : _____________
6. **Problèmes identifiés** : _____________
7. **Problèmes résolus** : _____________
8. **Problèmes en cours** : _____________

## ✅ Certification

Une fois tous les tests passés :

- [ ] Toutes les cases de cette checklist sont cochées
- [ ] Aucune erreur critique dans axe/WAVE
- [ ] Score Lighthouse >= 90
- [ ] Tests manuels réussis
- [ ] Navigation au clavier fluide
- [ ] Lecteur d'écran fonctionnel

**Le site est prêt pour la production !** 🎉

---

Pour toute question sur l'accessibilité, consultez :
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [WebAIM Resources](https://webaim.org/resources/)
