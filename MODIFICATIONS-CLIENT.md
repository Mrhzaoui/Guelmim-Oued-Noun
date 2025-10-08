# 📋 MODIFICATIONS DEMANDÉES PAR LE CLIENT - STATUT

## ✅ TERMINÉ

### 1. Dates mises à jour
- ✅ config.json : 05 décembre 2025
- ✅ content.json : "05 DÉCEMBRE 2025"
- ✅ programme.json : "DAY 1 – Vendredi 05 Décembre 2025" et "DAY J-1 – Jeudi 04 Décembre 2025"

### 2. Titre "Édition N°2"
- ✅ content.json : "INVESTOR DAY - ÉDITION N°2"
- ✅ Lieu précisé : "Palais des Congrès, Guelmim"

### 3. Contexte revu
- ✅ Nouveau texte mentionnant : potentiel régional, succès édition 1, demande des investisseurs

### 4. Programme modifié
- ✅ "Fire-Side Chat" → "Table ronde"
- ✅ Nouveau titre : "Investir 2030 : quelle vision nationale pour une économie ancrée localement ?"
- ✅ Liste des participants supprimée

### 5. Speakers mis à jour
- ✅ speakers.json ne contient plus que 4 speakers:
  - M. Mohamed Najem ABHAY
  - Mme Mbarka BOUAIDA
  - M. Karim ZIDANE (NOUVEAU)
  - M. Cheick-Oumar SYLLA

---

## 🔄 EN COURS / À FAIRE

### 6. Image Karim ZIDANE
- ⚠️ **ACTION REQUISE** : Placer l'image "Karim ZIDANE.png" dans `images/speakers/`
- Le speakers.json référence déjà cette image

### 7. Supprimer anciennes images speakers
- ❌ À supprimer de `images/speakers/`:
  - André AZOULAY.png
  - Khalid SAFIR.png
  - Xavier REILLE.png
  - Ghita HANNANE.png
  - Mohcine JAZOULI.png

### 8. Réorganiser le contenu HTML (index.html)
- ❌ Ordre actuel : Contexte → **Président** → **Discours Royal** → Programme
- ✅ Ordre demandé : Contexte → **Discours Royal** → **TITRE COMPLET** → **Président** → Programme

**Titre complet à insérer après le discours royal :**
```
Investor Day – Édition N°2 de la Région Guelmim-Oued Noun,
sous le thème : « Les Régions au cœur des Stratégies du Royaume : 
Guelmim-Oued Noun, région sandbox pour une mise en œuvre 
territorialisée des politiques nationales »,
le 05 décembre 2025 au Palais des Congrès de Guelmim.
```

### 9. Navigation (index.html)
- ❌ Mettre à jour l'ordre dans la navigation pour refléter la nouvelle structure

### 10. Page "Édition 1"
- ❌ Créer `edition1.html` avec:
  - Informations sur la 1ère édition
  - Résultats et succès
  - Photos/données de l'édition passée
  - Lien dans la navigation

### 11. Logo CRI
- ❌ Ajouter le logo du CRI dans la section partenaires/sponsors
- Note : Section partenaires n'existe pas encore → À créer

### 12. Titre section Programme
- ❌ Actuellement : "Programme"
- ✅ Demandé : "Agenda" ou titre plus clair

---

## 📊 RÉSUMÉ DES FICHIERS MODIFIÉS

### Fichiers JSON (✅ Terminés)
- `data/config.json`
- `data/content.json`
- `data/programme.json`
- `data/speakers.json`

### Fichiers HTML (❌ À modifier)
- `index.html` - Réorganiser l'ordre des sections
- `edition1.html` - À créer

### Images (⚠️ Action requise)
- Ajouter : `images/speakers/Karim ZIDANE.png`
- Supprimer : 5 anciennes images speakers
- Ajouter : Logo CRI (à recevoir du client?)

---

## 🎯 PROCHAINES ÉTAPES IMMÉDIATES

1. **Attendre l'image de Karim ZIDANE** du client
2. **Modifier index.html** pour réorganiser les sections
3. **Créer edition1.html** avec le contenu de la 1ère édition
4. **Ajouter section Partenaires** avec logo CRI
5. **Tester le site** en local
6. **Push sur GitHub**

---

## 📞 QUESTIONS POUR LE CLIENT

1. **Photo Karim ZIDANE** : Pouvez-vous fournir l'image "Karim ZIDANE.png" ?
2. **Logo CRI** : Pouvez-vous fournir le logo du Centre Régional d'Investissement ?
3. **Contenu Édition 1** : Avez-vous des photos, chiffres, résultats de la 1ère édition à inclure ?
4. **Section Partenaires** : Quels autres logos/partenaires afficher (sponsors, institutions) ?

