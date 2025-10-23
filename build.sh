#!/bin/bash

echo "🚀 Préparation du build pour wheeliam.webatif.fr..."

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Vérifier qu'on est dans le bon dossier
if [ ! -d "frontend" ] || [ ! -d "backend" ]; then
    echo -e "${RED}❌ Erreur : lance ce script depuis la racine du projet${NC}"
    exit 1
fi

# 1. Build du frontend
echo -e "\n${BLUE}📦 Étape 1/4 : Build du frontend React...${NC}"
cd frontend || exit

if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Fichier package.json non trouvé${NC}"
    exit 1
fi

npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erreur lors du build du frontend${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Frontend buildé avec succès${NC}"

# 2. Copier le .htaccess dans dist
echo -e "\n${BLUE}📄 Étape 2/4 : Copie du .htaccess...${NC}"
if [ -f "public/.htaccess" ]; then
    cp public/.htaccess dist/.htaccess
    echo -e "${GREEN}✅ .htaccess copié${NC}"
else
    echo -e "${YELLOW}⚠️  Pas de .htaccess trouvé (normal si premier build)${NC}"
fi

cd ..

# 3. Préparer le backend
echo -e "\n${BLUE}📦 Étape 3/4 : Préparation du backend...${NC}"
cd backend || exit

# Installer les dépendances sans dev
if [ -f "composer.json" ]; then
    composer install --no-dev --optimize-autoloader --no-interaction
    
    if [ $? -ne 0 ]; then
        echo -e "${YELLOW}⚠️  composer install a échoué, on continue...${NC}"
    else
        echo -e "${GREEN}✅ Dépendances installées${NC}"
    fi
fi

# Vider le cache prod
if [ -f "bin/console" ]; then
    php bin/console cache:clear --env=prod --no-interaction
    echo -e "${GREEN}✅ Cache vidé${NC}"
fi

cd ..

# 4. Créer le dossier deploy
echo -e "\n${BLUE}📁 Étape 4/4 : Création du dossier deploy...${NC}"
rm -rf deploy
mkdir -p deploy/public_html
mkdir -p deploy/backend

# Copier le frontend
echo -e "   Copie du frontend..."
cp -r frontend/dist/* deploy/public_html/

# Copier le backend
echo -e "   Copie du backend..."
cp -r backend/* deploy/backend/

# Nettoyer les fichiers inutiles du backend
rm -rf deploy/backend/node_modules
rm -rf deploy/backend/.git
rm -rf deploy/backend/var/cache/dev
rm -rf deploy/backend/tests

echo -e "${GREEN}✅ Dossier deploy créé${NC}"

# Résumé
echo -e "\n${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}✅ Build terminé avec succès !${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

echo -e "\n${BLUE}📤 Fichiers prêts pour l'upload :${NC}"
echo -e "   📁 ${YELLOW}deploy/public_html/${NC} → à uploader dans ${GREEN}public_html/${NC} sur le serveur"
echo -e "   📁 ${YELLOW}deploy/backend/${NC} → à uploader dans ${GREEN}backend/${NC} sur le serveur"

echo -e "\n${RED}⚠️  IMPORTANT : N'oublie pas de créer ${YELLOW}backend/.env.local${RED} sur le serveur !${NC}"
echo -e "   📄 Voir le fichier ${YELLOW}backend-env-local-PRODUCTION.txt${NC}"

echo -e "\n${BLUE}📖 Guide complet : ${YELLOW}GUIDE-DEPLOIEMENT-WEBATIF.md${NC}"
echo -e "\n${GREEN}🚀 Ton site sera accessible sur : ${YELLOW}https://wheeliam.webatif.fr${NC}\n"

