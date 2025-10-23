# 📊 Système de Profil Utilisateur et Statistiques

## Vue d'ensemble

Le système de profil utilisateur permet de suivre et d'afficher les statistiques de participation de chaque utilisateur aux tirages de roue.

## Fonctionnalités

### 1. Enregistrement automatique des tirages
- Chaque tirage au sort est automatiquement sauvegardé dans la base de données
- Informations enregistrées :
  - Gagnant du tirage
  - Liste de tous les participants
  - Nom du groupe (si applicable)
  - Date et heure du tirage

### 2. Statistiques utilisateur
Chaque utilisateur peut voir ses propres statistiques :
- **Nombre total de victoires** : Combien de fois il a gagné
- **Nombre total de participations** : Combien de roues ont inclus cet utilisateur
- **Taux de réussite** : Pourcentage de victoires par rapport aux participations
- **Historique des dernières victoires** : Les 10 dernières victoires avec détails

### 3. Accès au profil
- Un bouton "👤 Profil" apparaît en bas à gauche pour les utilisateurs connectés
- Le profil s'ouvre dans une modale élégante
- Design responsive et moderne

## Structure technique

### Backend (Symfony)

#### Entité SpinHistory
```php
- id: int
- winner: User (relation ManyToOne)
- spunAt: DateTime
- participants: array (JSON)
- groupName: string|null
```

#### Routes API
- `POST /api/spin/save` : Sauvegarder un nouveau tirage
- `GET /api/user/stats` : Récupérer les statistiques de l'utilisateur connecté

### Frontend (React)

#### Composants
- `UserProfile.jsx` : Composant principal du profil
- Intégré dans `Home.jsx` via une modale

#### Flux de données
1. Quand la roue s'arrête, `handleStopSpinning()` envoie les données à l'API
2. L'API sauvegarde le tirage et lie le gagnant à son compte User
3. Quand l'utilisateur ouvre son profil, les stats sont récupérées via l'API
4. Le composant affiche les statistiques de manière visuelle

## Base de données

### Migration
Une migration a été créée automatiquement pour ajouter la table `spin_history` :
- `id` (PK)
- `winner_id` (FK vers User)
- `spun_at` (DateTime)
- `participants` (JSON)
- `group_name` (String, nullable)

## Utilisation

### Pour l'utilisateur final
1. Connectez-vous à votre compte
2. Cliquez sur le bouton "👤 Profil" en bas à gauche
3. Consultez vos statistiques et votre historique

### Pour les développeurs
```javascript
// Les tirages sont automatiquement sauvegardés
// Aucune action supplémentaire requise

// Pour récupérer les stats manuellement :
fetch('http://localhost:8001/api/user/stats', {
  credentials: 'include',
})
.then(res => res.json())
.then(stats => console.log(stats));
```

## Améliorations futures possibles
- [ ] Classement global des utilisateurs
- [ ] Graphiques de progression
- [ ] Filtres par période (semaine, mois, année)
- [ ] Export des statistiques en CSV
- [ ] Badges et achievements
- [ ] Comparaison avec d'autres utilisateurs

## Notes techniques
- Les statistiques sont calculées côté serveur pour optimiser les performances
- Le calcul du taux de participation parcourt tous les tirages (peut être optimisé avec des index SQL)
- Les groupes sont pris en compte : si un groupe gagne, un membre aléatoire est désigné comme gagnant


