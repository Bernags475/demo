#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔍 Verificando configuración de PulseGuard Backend...\n');

let hasErrors = false;

// 1. Check Node.js version
console.log('1️⃣  Verificando Node.js...');
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.split('.')[0].substring(1));
if (majorVersion >= 20) {
  console.log(`   ✅ Node.js ${nodeVersion} (OK)\n`);
} else {
  console.log(`   ❌ Node.js ${nodeVersion} - Se requiere v20 o superior\n`);
  hasErrors = true;
}

// 2. Check if .env exists
console.log('2️⃣  Verificando archivo .env...');
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  console.log('   ✅ Archivo .env encontrado\n');
  
  // Check if JWT secrets are set
  const envContent = fs.readFileSync(envPath, 'utf-8');
  if (envContent.includes('your-super-secret-jwt-key-change-this-in-production')) {
    console.log('   ⚠️  ADVERTENCIA: JWT_SECRET usa el valor por defecto');
    console.log('   📝 Ejecuta: node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"');
    console.log('      y actualiza JWT_SECRET y JWT_REFRESH_SECRET en .env\n');
    hasErrors = true;
  }
} else {
  console.log('   ❌ Archivo .env no encontrado');
  console.log('   📝 Copia .env.example a .env y configura las variables\n');
  hasErrors = true;
}

// 3. Check Docker
console.log('3️⃣  Verificando Docker...');
try {
  execSync('docker --version', { stdio: 'ignore' });
  console.log('   ✅ Docker instalado\n');
} catch (error) {
  console.log('   ❌ Docker no encontrado');
  console.log('   📝 Instala Docker Desktop desde https://www.docker.com/products/docker-desktop\n');
  hasErrors = true;
}

// 4. Check Docker Compose
console.log('4️⃣  Verificando Docker Compose...');
try {
  execSync('docker-compose --version', { stdio: 'ignore' });
  console.log('   ✅ Docker Compose instalado\n');
} catch (error) {
  console.log('   ❌ Docker Compose no encontrado\n');
  hasErrors = true;
}

// 5. Check if Docker services are running
console.log('5️⃣  Verificando servicios Docker...');
try {
  const output = execSync('docker-compose ps --services --filter "status=running"', { 
    encoding: 'utf-8',
    cwd: path.join(__dirname, '..'),
  });
  const runningServices = output.trim().split('\n').filter(s => s);
  
  if (runningServices.includes('postgres')) {
    console.log('   ✅ PostgreSQL corriendo');
  } else {
    console.log('   ⚠️  PostgreSQL no está corriendo');
    console.log('   📝 Ejecuta: docker-compose up -d');
  }
  
  if (runningServices.includes('redis')) {
    console.log('   ✅ Redis corriendo\n');
  } else {
    console.log('   ⚠️  Redis no está corriendo');
    console.log('   📝 Ejecuta: docker-compose up -d\n');
  }
} catch (error) {
  console.log('   ⚠️  No se pudo verificar servicios Docker');
  console.log('   📝 Ejecuta: docker-compose up -d\n');
}

// 6. Check node_modules
console.log('6️⃣  Verificando dependencias...');
const nodeModulesPath = path.join(__dirname, '..', 'node_modules');
if (fs.existsSync(nodeModulesPath)) {
  console.log('   ✅ Dependencias instaladas\n');
} else {
  console.log('   ❌ Dependencias no instaladas');
  console.log('   📝 Ejecuta: npm install\n');
  hasErrors = true;
}

// 7. Check Prisma client
console.log('7️⃣  Verificando Prisma Client...');
const prismaClientPath = path.join(__dirname, '..', 'node_modules', '.prisma', 'client');
if (fs.existsSync(prismaClientPath)) {
  console.log('   ✅ Prisma Client generado\n');
} else {
  console.log('   ⚠️  Prisma Client no generado');
  console.log('   📝 Ejecuta: npm run prisma:generate\n');
}

// Summary
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
if (hasErrors) {
  console.log('❌ Configuración incompleta. Revisa los errores arriba.');
  console.log('\n📖 Para más ayuda, revisa SETUP.md');
  process.exit(1);
} else {
  console.log('✅ Todo listo! El backend está correctamente configurado.');
  console.log('\n🚀 Para iniciar el servidor, ejecuta: npm run dev');
  process.exit(0);
}

