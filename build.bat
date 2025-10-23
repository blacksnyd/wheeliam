@echo off
chcp 65001 >nul
echo 🚀 Préparation du build pour wheeliam.webatif.fr...
echo.

REM Vérifier qu'on est dans le bon dossier
if not exist "frontend" (
    echo ❌ Erreur : lance ce script depuis la racine du projet
    pause
    exit /b 1
)

REM 1. Build du frontend
echo 📦 Étape 1/4 : Build du frontend React...
cd frontend

if not exist "package.json" (
    echo ❌ Fichier package.json non trouvé
    pause
    exit /b 1
)

call npm run build

if errorlevel 1 (
    echo ❌ Erreur lors du build du frontend
    pause
    exit /b 1
)

echo ✅ Frontend buildé avec succès
echo.

REM 2. Copier le .htaccess
echo 📄 Étape 2/4 : Copie du .htaccess...
if exist "public\.htaccess" (
    copy "public\.htaccess" "dist\.htaccess" >nul
    echo ✅ .htaccess copié
) else (
    echo ⚠️  Pas de .htaccess trouvé
)
echo.

cd ..

REM 3. Préparer le backend
echo 📦 Étape 3/4 : Préparation du backend...
cd backend

if exist "composer.json" (
    call composer install --no-dev --optimize-autoloader --no-interaction
    echo ✅ Dépendances installées
)

if exist "bin\console" (
    php bin\console cache:clear --env=prod --no-interaction
    echo ✅ Cache vidé
)
echo.

cd ..

REM 4. Créer le dossier deploy
echo 📁 Étape 4/4 : Création du dossier deploy...

if exist "deploy" rd /s /q deploy
mkdir deploy\public_html
mkdir deploy\backend

echo    Copie du frontend...
xcopy /E /I /Y frontend\dist\* deploy\public_html\ >nul

echo    Copie du backend...
xcopy /E /I /Y backend\* deploy\backend\ >nul

REM Nettoyer
if exist "deploy\backend\node_modules" rd /s /q deploy\backend\node_modules
if exist "deploy\backend\var\cache\dev" rd /s /q deploy\backend\var\cache\dev

echo ✅ Dossier deploy créé
echo.

echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo ✅ Build terminé avec succès !
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 📤 Fichiers prêts pour l'upload :
echo    📁 deploy\public_html\ → à uploader dans public_html/ sur le serveur
echo    📁 deploy\backend\ → à uploader dans backend/ sur le serveur
echo.
echo ⚠️  IMPORTANT : N'oublie pas de créer backend\.env.local sur le serveur !
echo    📄 Voir le fichier backend-env-local-PRODUCTION.txt
echo.
echo 📖 Guide complet : GUIDE-DEPLOIEMENT-WEBATIF.md
echo.
echo 🚀 Ton site sera accessible sur : https://wheeliam.webatif.fr
echo.

pause

