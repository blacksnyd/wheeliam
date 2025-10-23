#!/bin/bash

echo "🚀 Préparation du déploiement..."

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 1. Build du frontend
echo -e "\n${YELLOW}📦 Build du frontend...${NC}"
cd frontend || exit
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erreur lors du build du frontend${NC}"
    exit 1
fi

# 2. Copier le .htaccess dans dist
echo -e "\n${YELLOW}📄 Copie du .htaccess...${NC}"
cp public/.htaccess dist/.htaccess

cd ..

# 3. Backend - installer les dépendances
echo -e "\n${YELLOW}📦 Installation des dépendances backend...${NC}"
cd backend || exit
composer install --no-dev --optimize-autoloader

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erreur lors de l'installation composer${NC}"
    exit 1
fi

# 4. Vider le cache
echo -e "\n${YELLOW}🧹 Nettoyage du cache...${NC}"
php bin/console cache:clear --env=prod

cd ..

# 5. Créer un dossier deploy
echo -e "\n${YELLOW}📁 Création du dossier deploy...${NC}"
rm -rf deploy
mkdir -p deploy/public_html
mkdir -p deploy/backend

# 6. Copier les fichiers
echo -e "\n${YELLOW}📋 Copie des fichiers...${NC}"

# Frontend → public_html
cp -r frontend/dist/* deploy/public_html/

# Backend
cp -r backend/* deploy/backend/
# Exclure les fichiers inutiles
rm -rf deploy/backend/node_modules
rm -rf deploy/backend/.git
rm -rf deploy/backend/var/cache/*

echo -e "\n${GREEN}✅ Build terminé !${NC}"
echo -e "\n${YELLOW}📤 Fichiers prêts pour l'upload :${NC}"
echo -e "   • ${GREEN}deploy/public_html/${NC} → à uploader dans ton public_html/"
echo -e "   • ${GREEN}deploy/backend/${NC} → à uploader dans backend/"
echo -e "\n${RED}⚠️  N'oublie pas de créer backend/.env.local sur le serveur !${NC}"
echo -e "\n${YELLOW}📖 Voir DEPLOY.md pour les instructions complètes${NC}"


