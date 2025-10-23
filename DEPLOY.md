# 🚀 Guide de Déploiement

## 📋 Avant de commencer

Tu as besoin de :
- Un serveur web avec **PHP 8.1+** et **MySQL**
- Accès FTP (FileZilla)
- Ton **nom de domaine** (ex: `wheeliam.com`)

---

## 1️⃣ Préparer le Frontend

### A. Éditer la config production

Ouvre `frontend/.env.production` et remplace par **ton vrai domaine** :

```env
VITE_API_URL=https://wheeliam.com
```

⚠️ **IMPORTANT** : Si ton backend est sur un sous-domaine, utilise :
```env
VITE_API_URL=https://api.wheeliam.com
```

### B. Build le frontend

```bash
cd frontend
npm run build
```

Ça crée un dossier `frontend/dist/` avec tous les fichiers HTML/CSS/JS optimisés.

---

## 2️⃣ Configurer le Backend

### A. Éditer `.env.local` (backend)

Crée le fichier `backend/.env.local` :

```env
APP_ENV=prod
APP_SECRET=CHANGE_MOI_PAR_UNE_CHAINE_ALEATOIRE_LONGUE

# Ta base de données MySQL
DATABASE_URL="mysql://utilisateur:motdepasse@localhost:3306/nom_db?serverVersion=8.0"

# CORS - remplace par ton vrai domaine
CORS_ALLOW_ORIGIN=^https?://wheeliam\.com$
```

### B. Installer les dépendances (en local avant upload)

```bash
cd backend
composer install --no-dev --optimize-autoloader
```

### C. Vider le cache

```bash
php bin/console cache:clear --env=prod
```

---

## 3️⃣ Configurer CORS pour la production

Édite `backend/config/packages/nelmio_cors.yaml` et **ajoute ton domaine** :

```yaml
nelmio_cors:
    defaults:
        origin_regex: true
        allow_origin:
            - '^https?://localhost(:[0-9]+)?$'
            - '^https?://127\.0\.0\.1(:[0-9]+)?$'
            - '^https?://wheeliam\.com$'           # ← TON DOMAINE ICI
        allow_credentials: true
        allow_headers: ['Content-Type', 'Authorization', 'X-Requested-With']
        allow_methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
        max_age: 3600
    paths:
        '^/': ~
```

---

## 4️⃣ Structure sur le serveur

### Upload via FileZilla :

```
ton-domaine.com/
├── public_html/              ← Racine web (ce que les visiteurs voient)
│   ├── index.html           ← Copie TOUT le contenu de frontend/dist/ ici
│   ├── assets/
│   └── ...
│
├── backend/                  ← Upload tout le dossier backend ici
│   ├── bin/
│   ├── config/
│   ├── public/
│   ├── src/
│   ├── var/
│   ├── vendor/
│   └── .env.local           ← N'oublie pas ce fichier !
```

⚠️ **IMPORTANT** : Le frontend va dans `public_html/`, le backend reste **en dehors**.

---

## 5️⃣ Configuration Apache (.htaccess)

### A. Pour le Frontend (`public_html/.htaccess`)

Crée ce fichier dans `public_html/` :

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Si le fichier/dossier existe, on le sert directement
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  
  # Proxy des requêtes /api vers le backend
  RewriteCond %{REQUEST_URI} ^/api
  RewriteRule ^api/(.*)$ /backend/public/index.php/$1 [L,P,QSA]
  
  # Sinon, on sert index.html (React Router)
  RewriteRule . /index.html [L]
</IfModule>
```

### B. Pour le Backend (`backend/public/.htaccess`)

Ce fichier existe déjà, vérifie qu'il contient :

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteRule ^(.*)$ index.php [QSA,L]
</IfModule>
```

---

## 6️⃣ Base de données

### Via phpMyAdmin (sur ton hébergeur) :

1. **Crée une base de données** MySQL
2. **Note** : nom, utilisateur, mot de passe
3. **Importe** la structure :

```bash
# En local, exporte la DB :
mysqldump -u root wheeliam > wheeliam.sql

# Puis importe via phpMyAdmin ou :
mysql -u ton_user -p ta_db < wheeliam.sql
```

Ou utilise les **migrations Symfony** :

```bash
cd backend
php bin/console doctrine:migrations:migrate --no-interaction
```

---

## 7️⃣ Permissions sur le serveur

```bash
chmod -R 775 backend/var
chmod -R 775 backend/public/uploads
```

---

## 🎯 Résumé rapide

1. ✅ Édite `frontend/.env.production` avec ton domaine
2. ✅ Build : `cd frontend && npm run build`
3. ✅ Crée `backend/.env.local` avec DB + CORS
4. ✅ Installe : `cd backend && composer install --no-dev`
5. ✅ Upload `frontend/dist/*` → `public_html/`
6. ✅ Upload `backend/` → `backend/`
7. ✅ Crée `.htaccess` dans `public_html/`
8. ✅ Configure DB via phpMyAdmin
9. ✅ Vérifie les permissions `var/` et `public/uploads/`

---

## ❓ Problèmes fréquents

### "CORS policy blocked"
→ Vérifie `backend/config/packages/nelmio_cors.yaml` et ajoute ton domaine

### "500 Internal Server Error"
→ Vérifie `backend/var/log/prod.log`
→ Vérifie que `backend/.env.local` existe

### "Database connection failed"
→ Vérifie `DATABASE_URL` dans `backend/.env.local`

### "Page blanche"
→ Vérifie que `frontend/dist/index.html` est bien dans `public_html/`
→ Vérifie le `.htaccess`

---

## 🆘 Besoin d'aide ?

Donne-moi :
1. Ton **nom de domaine**
2. La **structure de ton hébergeur** (cPanel, Plesk, etc.)
3. Les **erreurs** dans la console du navigateur (F12)


