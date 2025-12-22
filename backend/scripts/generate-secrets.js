#!/usr/bin/env node

const crypto = require('crypto');

console.log('🔐 Generando secretos para JWT...\n');

const jwtSecret = crypto.randomBytes(32).toString('hex');
const jwtRefreshSecret = crypto.randomBytes(32).toString('hex');

console.log('Agrega estos valores a tu archivo .env:\n');
console.log('JWT_SECRET=' + jwtSecret);
console.log('JWT_REFRESH_SECRET=' + jwtRefreshSecret);
console.log('\n⚠️  IMPORTANTE: Estos secretos son para desarrollo. En producción, usa secretos más seguros.\n');

