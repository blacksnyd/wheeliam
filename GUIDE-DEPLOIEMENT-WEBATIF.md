# 🚀 Guide de déploiement pour wheeliam.webatif.fr

## ✅ Configuration déjà faite

- ✅ Frontend configuré pour `https://wheeliam.webatif.fr`
- ✅ Backend CORS configuré
- ✅ Fichier `.env.local` de production prêt

---

## 📋 Étape 1 : Build le frontend (sur ton PC)

```bash
cd frontend
npm run build
```

✅ Ça crée un dossier `frontend/dist/` avec tous les fichiers compilés.

---

## 📋 Étape 2 : Structure sur le serveur Webatif

Via **FileZilla**, connecte-toi à ton serveur et crée cette structure :

```
wheeliam.webatif.fr/
├── public_html/              ← Racine web (ce que voit le visiteur)
│   ├── index.html           ← Upload TOUT le contenu de frontend/dist/ ici
│   ├── assets/
│   ├── vite.svg
│   └── .htaccess            ← Important !
│
└── backend/                  ← Dossier au même niveau que public_html
    ├── bin/
    ├── config/
    ├── migrations/
    ├── public/
    ├── src/
    ├── var/
    ├── vendor/
    ├── .env
    ├── .env.local           ← À créer manuellement !
    ├── composer.json
    └── ...
```

---

## 📋 Étape 3 : Upload via FileZilla

### A. Upload le Frontend

1. **Sélectionne** tout le contenu de `frontend/dist/` (sur ton PC)
2. **Upload** vers `public_html/` sur le serveur
3. **Important** : Upload aussi `frontend/public/.htaccess` → `public_html/.htaccess`

### B. Upload le Backend

1. **Sélectionne** tout le dossier `backend/` (sur ton PC)
2. **Upload** vers `backend/` sur le serveur (au même niveau que `public_html/`)

⚠️ **Attention** : Ne pas uploader `backend/var/cache/` ni `backend/node_modules/`

---

## 📋 Étape 4 : Créer le fichier `.env.local` sur le serveur

Via **FileZilla** ou **cPanel File Manager** :

1. **Va** dans le dossier `backend/`
2. **Crée** un fichier nommé `.env.local`
3. **Copie** le contenu de `backend-env-local-PRODUCTION.txt` (sur ton PC)
4. **Remplace** les valeurs :

```env
APP_ENV=prod
APP_SECRET=genere_une_chaine_aleatoire_ici_32_caracteres_minimum

# Tes vrais identifiants MySQL de chez Webatif
DATABASE_URL="mysql://ton_user:ton_password@localhost:3306/wheeliam?serverVersion=8.0"

CORS_ALLOW_ORIGIN=^https?://wheeliam\.webatif\.fr$

###> symfony/mailer ###
MAILER_DSN=null://null
###< symfony/mailer ###
```

💡 **Où trouver tes identifiants MySQL ?**
- Via **cPanel** → MySQL Databases
- Ou contacte le support Webatif

---

## 📋 Étape 5 : Configurer la base de données

### Option A : Via phpMyAdmin (le plus simple)

1. **Connecte-toi** à phpMyAdmin (via cPanel)
2. **Crée** une nouvelle base : `wheeliam`
3. **Importe** ta structure :
   - Exporte depuis ton PC : `mysqldump -u root wheeliam > wheeliam.sql`
   - Puis importe via phpMyAdmin → Import

### Option B : Via migrations Symfony (si SSH disponible)

```bash
cd backend
php bin/console doctrine:migrations:migrate --no-interaction
```

---

## 📋 Étape 6 : Vérifier le fichier `.htaccess`

### Dans `public_html/.htaccess` :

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

⚠️ **Si le proxy ne fonctionne pas**, utilise cette variante :

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  
  # Rediriger /api vers le backend
  RewriteCond %{REQUEST_URI} ^/api
  RewriteRule ^api/(.*)$ ../backend/public/index.php/$1 [L]
  
  # Sinon, on sert index.html
  RewriteRule . /index.html [L]
</IfModule>
```

---

## 📋 Étape 7 : Permissions (si SSH disponible)

```bash
chmod -R 775 backend/var
chmod -R 775 backend/public/uploads
```

Ou via FileZilla → clic droit → Permissions → `775`

---

## 📋 Étape 8 : Tester !

Va sur **https://wheeliam.webatif.fr** et teste :

1. ✅ La page s'affiche
2. ✅ Inscription fonctionne
3. ✅ Login fonctionne
4. ✅ La roue tourne
5. ✅ Le panel admin marche

---

## ❓ Problèmes fréquents

### 1. "CORS policy blocked"

**Cause** : Le backend ne reçoit pas les requêtes
**Solution** : Vérifie que `backend/config/packages/nelmio_cors.yaml` contient `wheeliam\.webatif\.fr`

### 2. "500 Internal Server Error"

**Cause** : Erreur PHP/Symfony
**Solution** : 
- Va dans `backend/var/log/prod.log` pour voir l'erreur
- Vérifie que `backend/.env.local` existe
- Vérifie les permissions de `backend/var/`

### 3. "Database connection failed"

**Cause** : Mauvais identifiants MySQL
**Solution** : Vérifie `DATABASE_URL` dans `backend/.env.local`

### 4. "Page blanche"

**Cause** : React ne se charge pas
**Solution** :
- Vérifie que `public_html/index.html` existe
- Vérifie que `public_html/.htaccess` existe
- Ouvre la console (F12) pour voir les erreurs JS

### 5. Les requêtes /api ne passent pas

**Cause** : Le proxy `.htaccess` ne fonctionne pas
**Solution** : Utilise la variante avec `../backend/public/index.php`

### 6. "APP_SECRET must be set"

**Cause** : Le fichier `.env.local` n'existe pas ou est mal configuré
**Solution** : Crée `backend/.env.local` avec `APP_SECRET=...`

---

## 🎯 Checklist finale

- [ ] `frontend/dist/*` uploadé dans `public_html/`
- [ ] `frontend/public/.htaccess` uploadé dans `public_html/`
- [ ] `backend/` uploadé au même niveau que `public_html/`
- [ ] `backend/.env.local` créé avec les bons identifiants
- [ ] Base de données créée et importée
- [ ] Permissions `775` sur `backend/var/` et `backend/public/uploads/`
- [ ] Teste sur https://wheeliam.webatif.fr

---

## 🆘 Si ça ne marche toujours pas

Donne-moi :
1. L'**erreur** dans la console du navigateur (F12 → Console)
2. L'**erreur** dans `backend/var/log/prod.log`
3. Une **capture d'écran** de ta structure FileZilla

Bonne chance ! 🚀

