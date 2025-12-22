#!/bin/bash

echo "🚀 PulseGuard Backend - Script de Inicio"
echo "========================================"
echo ""

# Colores para output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar Node.js
echo "1️⃣  Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js no está instalado${NC}"
    echo "   Instala Node.js 20 desde: https://nodejs.org"
    exit 1
fi
echo -e "${GREEN}✅ Node.js $(node --version) encontrado${NC}"
echo ""

# Verificar npm
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm no está instalado${NC}"
    exit 1
fi
echo -e "${GREEN}✅ npm $(npm --version) encontrado${NC}"
echo ""

# Verificar Docker
echo "2️⃣  Verificando Docker..."
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker no está instalado${NC}"
    echo "   Instala Docker Desktop desde: https://www.docker.com/products/docker-desktop"
    exit 1
fi
echo -e "${GREEN}✅ Docker $(docker --version | cut -d' ' -f3 | tr -d ',') encontrado${NC}"
echo ""

# Instalar dependencias
echo "3️⃣  Instalando dependencias..."
if [ ! -d "node_modules" ]; then
    npm install
    echo -e "${GREEN}✅ Dependencias instaladas${NC}"
else
    echo -e "${GREEN}✅ Dependencias ya instaladas${NC}"
fi
echo ""

# Generar secretos JWT si es necesario
echo "4️⃣  Verificando secretos JWT..."
if grep -q "PLEASE_RUN_npm_run_setup_secrets" .env 2>/dev/null; then
    echo -e "${YELLOW}⚠️  Generando nuevos secretos JWT...${NC}"
    JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
    JWT_REFRESH_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
    
    # Reemplazar en .env
    sed -i.bak "s/JWT_SECRET=.*/JWT_SECRET=${JWT_SECRET}/" .env
    sed -i.bak "s/JWT_REFRESH_SECRET=.*/JWT_REFRESH_SECRET=${JWT_REFRESH_SECRET}/" .env
    rm .env.bak 2>/dev/null
    
    echo -e "${GREEN}✅ Secretos JWT generados y guardados en .env${NC}"
else
    echo -e "${GREEN}✅ Secretos JWT ya configurados${NC}"
fi
echo ""

# Iniciar Docker
echo "5️⃣  Iniciando servicios Docker..."
docker-compose up -d
sleep 3
echo -e "${GREEN}✅ PostgreSQL y Redis iniciados${NC}"
echo ""

# Verificar servicios Docker
echo "6️⃣  Verificando servicios..."
docker-compose ps
echo ""

# Configurar base de datos
echo "7️⃣  Configurando base de datos..."

if [ ! -d "node_modules/.prisma" ]; then
    echo "   Generando Prisma Client..."
    npm run prisma:generate
fi

if [ ! -d "prisma/migrations" ] || [ -z "$(ls -A prisma/migrations 2>/dev/null)" ]; then
    echo "   Creando tablas..."
    npm run prisma:migrate
fi

echo "   Insertando datos de prueba..."
npm run prisma:seed

echo -e "${GREEN}✅ Base de datos configurada${NC}"
echo ""

# Resumen
echo "========================================"
echo -e "${GREEN}🎉 ¡Todo listo!${NC}"
echo ""
echo "📡 El servidor se iniciará en: http://localhost:3000"
echo "📚 API Base URL: http://localhost:3000/api/v1"
echo ""
echo "👤 Usuario de prueba:"
echo "   Email: test@pulseguard.app"
echo "   Password: Test123!@#"
echo ""
echo "🧪 Probar con:"
echo "   curl http://localhost:3000/api/v1/health"
echo ""
echo "📊 Ver base de datos:"
echo "   npm run prisma:studio"
echo ""
echo "========================================"
echo ""
echo "Iniciando servidor..."
echo ""

# Iniciar servidor
npm run dev

