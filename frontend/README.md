# 🎨 Wheeliam Frontend

Frontend React pour l'application Wheeliam.

## 🚀 Démarrage

### Développement

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Accès : **http://localhost:3000**

### Production

```bash
# Build de production
npm run build

# Prévisualiser le build
npm run preview
```

## 📁 Structure

```
src/
├── components/       # Composants React
│   ├── AdminPanel.jsx
│   ├── UserProfile.jsx
│   ├── UsersPanel.jsx
│   ├── GroupsPanel.jsx
│   ├── WheelPanel.jsx
│   ├── WinnerAnnouncement.jsx
│   ├── AuthButtons.jsx
│   └── Footer.jsx
├── contexts/         # Context API
│   └── UserContext.jsx
├── styles/           # Fichiers CSS
│   └── app.css
├── Home.jsx          # Page principale
├── Login.jsx         # Connexion
├── Register.jsx      # Inscription
├── Logout.jsx        # Déconnexion
├── Modal.jsx         # Composant modal
├── config.js         # Configuration API
└── main.jsx          # Point d'entrée
```

## ⚙️ Configuration

### Variables d'environnement

Créer `.env.development` pour le développement :

```env
VITE_API_URL=http://localhost:8000
```

Créer `.env.production` pour la production :

```env
VITE_API_URL=https://api.votredomaine.com
```

### API Configuration

L'URL de l'API est configurée dans `src/config.js` et utilise les variables d'environnement Vite.

## 🐳 Docker

### Build de l'image

```bash
docker build -t wheeliam-frontend .
```

### Lancer le conteneur

```bash
docker run -p 3000:80 wheeliam-frontend
```

## 📦 Build

Le build de production génère des fichiers statiques dans `dist/` :

```bash
npm run build
```

Ces fichiers peuvent être servis par n'importe quel serveur web (Nginx, Apache, etc.).

## 🌐 Déploiement

Voir [DEPLOYMENT.md](../DEPLOYMENT.md) à la racine du projet pour les guides complets de déploiement.

### Déploiement rapide sur Vercel

```bash
npm install -g vercel
vercel

# Configurer l'URL de l'API
vercel env add VITE_API_URL production
# Valeur : https://api.votredomaine.com
```

### Déploiement sur Netlify

```bash
# Ajouter netlify.toml à la racine du projet frontend
npm run build

# Upload du dossier dist/
```

## 🎯 Fonctionnalités

- ✅ Authentification (Login/Register/Logout)
- 👥 Gestion des utilisateurs et groupes
- 🎡 Roue de la fortune interactive
- 📊 Statistiques utilisateur
- ⚙️ Panel d'administration
- 📱 Design responsive
- 🎨 Interface moderne et fluide

## 🛠️ Développement

### Conventions

- Utiliser les composants fonctionnels avec hooks
- Context API pour l'état global
- CSS modules ou CSS classique
- Nommage en camelCase pour les fichiers JSX

### Hooks principaux

- `useUser()` - Contexte utilisateur
- `useState()` - État local
- `useEffect()` - Effets de bord
- `useCallback()` - Optimisation des fonctions

## 📝 Scripts disponibles

```bash
npm run dev       # Serveur de développement
npm run build     # Build de production
npm run preview   # Prévisualiser le build
```

---

**Wheeliam Frontend** - Interface moderne pour vos tirages au sort ! 🎯



