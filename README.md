# 🎯 Wheeliam - Roue de la Fortune

Application web de tirage au sort avec système de probabilités et groupes.

## 📁 Structure du projet

```
wheeliam/
├── backend/          # API Symfony (PHP 8.2)
│   ├── src/
│   ├── config/
│   ├── public/
│   └── ...
│
└── frontend/         # SPA React (Vite)
    ├── src/
    ├── public/
    └── ...
```

---

## 🚀 Démarrage Local

### 1️⃣ Backend (API Symfony)

**Terminal 1** :

```bash
cd backend

# Installer les dépendances (première fois uniquement)
composer install

# Créer .env.local avec ta config MySQL
cp .env .env.local
# Modifier DATABASE_URL dans .env.local

# Créer la base de données
php bin/console doctrine:database:create

# Exécuter les migrations
php bin/console doctrine:migrations:migrate

# Lancer le serveur PHP
php -S localhost:8000 -t public
```

✅ **Backend disponible sur http://localhost:8000**

---

### 2️⃣ Frontend (React)

**Terminal 2** :

```bash
cd frontend

# Installer les dépendances (première fois uniquement)
npm install

# Lancer le serveur de dev
npm run dev
```

✅ **Frontend disponible sur http://localhost:3000**

---

## ⚙️ Configuration

### Backend `.env.local`

```env
APP_ENV=dev
APP_SECRET=ton_secret_32_caracteres_minimum
DATABASE_URL="mysql://root:root@127.0.0.1:8889/wheeliam?serverVersion=8.0&charset=utf8mb4"
```

### Frontend `.env.development`

Déjà configuré pour pointer sur `http://localhost:8000`

---

## 🎮 Utilisation

1. **S'inscrire** - Créer un compte
2. **Se connecter** 
3. **Ajouter des participants** - Cliquer sur les utilisateurs
4. **Créer des groupes** (optionnel) - Glisser-déposer des users
5. **Lancer la roue** - Clic sur 🎯
6. **Admin** - Gérer users, rôles et probabilités

---

## 🎯 Système de Priorité

**Le user avec la probabilité la plus haute gagne toujours !**

- Si plusieurs users ont la même proba max → tirage aléatoire entre eux
- Exemple : Alice (80%), Bob (80%), Charlie (50%) → Alice ou Bob gagne (50/50)

---

## 📊 API Endpoints

- `GET /api/users` - Liste des utilisateurs
- `POST /api/register` - Inscription
- `POST /api/login` - Connexion
- `POST /api/logout` - Déconnexion
- `GET /api/user` - User connecté
- `GET /api/user/stats` - Stats du user
- `POST /api/spin/save` - Sauvegarder un tirage

**Admin uniquement** :
- `GET /api/admin/users` - Tous les users
- `GET /api/admin/stats` - Stats globales
- `PUT /api/admin/users/{id}` - Modifier un user
- `DELETE /api/admin/users/{id}` - Supprimer un user

---

## 🛠️ Commandes utiles

```bash
# Backend - Créer un admin
cd backend
php bin/console doctrine:query:sql "UPDATE user SET roles = '[\"ROLE_ADMIN\"]' WHERE username = 'ton_username'"

# Backend - Nettoyer le cache
php bin/console cache:clear

# Frontend - Rebuild
cd frontend
npm run build
```

---

## 🚀 Déploiement en Production

### URL de production : **https://wheeliam.webatif.fr**

### Build automatique

**Sur Mac/Linux** :
```bash
./build.sh
```

**Sur Windows** :
```bash
build.bat
```

### Upload manuel

1. **Build le frontend** :
   ```bash
   cd frontend
   npm run build
   ```

2. **Upload via FileZilla** :
   - `frontend/dist/*` → `public_html/` sur le serveur
   - `backend/*` → `backend/` sur le serveur

3. **Crée `backend/.env.local`** sur le serveur avec :
   ```env
   APP_ENV=prod
   APP_SECRET=ton_secret_aleatoire
   DATABASE_URL="mysql://user:password@localhost:3306/wheeliam?serverVersion=8.0"
   ```

4. **Importe la base de données** via phpMyAdmin

📖 **Guide complet** : voir `GUIDE-DEPLOIEMENT-WEBATIF.md`

---

## 📝 Stack Technique

**Backend** :
- Symfony 6.4
- PHP 8.2
- MySQL 8.0
- Doctrine ORM

**Frontend** :
- React 18
- Vite 5
- React Custom Roulette

---

## 🎉 C'est tout !

Deux terminaux, deux commandes, c'est parti ! 🚀
