# PulseGuard Backend - Guía de Instalación Detallada

Esta guía te llevará paso a paso para configurar e iniciar el backend de PulseGuard.

## 📦 Instalación Completa (Desde Cero)

### Paso 1: Verificar Requisitos Previos

```bash
# Verificar Node.js (debe ser v20+)
node --version

# Verificar npm
npm --version

# Verificar Docker
docker --version
docker-compose --version
```

Si no tienes Docker instalado:
- **macOS**: Instala [Docker Desktop](https://www.docker.com/products/docker-desktop)
- **Linux**: Sigue la [guía oficial de Docker](https://docs.docker.com/engine/install/)

### Paso 2: Instalar Dependencias

```bash
cd backend
npm install
```

Esto instalará todas las dependencias necesarias:
- Express (servidor web)
- Prisma (ORM)
- PostgreSQL client
- Redis client (ioredis)
- Bull (job queues)
- JWT (autenticación)
- bcrypt (hash de passwords)
- Y muchas más...

### Paso 3: Configurar Variables de Entorno

1. Crea el archivo `.env`:

```bash
# Desde la carpeta backend/
touch .env
```

2. Genera secretos seguros para JWT:

```bash
# Ejecuta este comando 2 veces para generar 2 secretos diferentes
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

3. Copia el contenido de `.env.example` a `.env` y reemplaza los secretos:

```env
NODE_ENV=development
PORT=3000
API_VERSION=v1

DATABASE_URL="postgresql://postgres:password@localhost:5432/pulseguard?schema=public"

REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# IMPORTANTE: Reemplaza estos valores con los secretos generados
JWT_SECRET=<tu-secreto-generado-1>
JWT_REFRESH_SECRET=<tu-secreto-generado-2>
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

RATE_LIMIT_WINDOW_MS=3600000
RATE_LIMIT_MAX_REQUESTS=100

CORS_ORIGIN=http://localhost:3000,http://localhost:5173

LOG_LEVEL=info
```

### Paso 4: Iniciar Servicios Docker

```bash
# Iniciar PostgreSQL y Redis
docker-compose up -d

# Verificar que están corriendo
docker-compose ps

# Deberías ver algo como:
# NAME                   STATUS
# pulseguard-postgres    Up
# pulseguard-redis       Up
```

**Solución de problemas:**

Si el puerto 5432 o 6379 ya están en uso:

```bash
# Ver qué está usando el puerto
lsof -i :5432
lsof -i :6379

# Opción 1: Detener el servicio existente
# Opción 2: Cambiar el puerto en docker-compose.yml
```

### Paso 5: Configurar Base de Datos

```bash
# 1. Generar el cliente Prisma
npm run prisma:generate

# 2. Crear las tablas en la base de datos
npm run prisma:migrate

# Cuando pregunte por el nombre de la migración, escribe:
# initial_schema

# 3. Insertar datos de prueba
npm run prisma:seed
```

Esto creará:
- Un usuario de prueba: `test@pulseguard.app` / `Test123!@#`
- Un monitor de ejemplo

### Paso 6: Iniciar el Servidor

```bash
npm run dev
```

Deberías ver:

```
✅ Database connected successfully
✅ Redis connected successfully
✅ Queue "monitors" is ready
✅ Queue "notifications" is ready
✅ Queue "bill-processing" is ready
🚀 Server running on port 3000
📍 Environment: development
🔗 API Base URL: http://localhost:3000/api/v1
```

## ✅ Verificar la Instalación

### 1. Health Check

```bash
curl http://localhost:3000/api/v1/health
```

Respuesta esperada:

```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "timestamp": "2025-11-24T10:00:00.000Z",
    "uptime": 5.123
  }
}
```

### 2. Login con Usuario de Prueba

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@pulseguard.app",
    "password": "Test123!@#"
  }'
```

Deberías recibir un `accessToken` y `refreshToken`.

### 3. Probar Endpoint Protegido

```bash
# Reemplaza YOUR_TOKEN con el accessToken recibido
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🎯 Próximos Pasos

### Usar Prisma Studio (Explorador Visual de Base de Datos)

```bash
npm run prisma:studio
```

Abre en tu navegador: `http://localhost:5555`

Aquí puedes:
- Ver todas las tablas
- Crear, editar y eliminar registros
- Ejecutar queries
- Explorar relaciones

### Monitorear Logs

Los logs se guardan automáticamente en la carpeta `logs/`:

```bash
# Ver logs en tiempo real
tail -f logs/combined.log

# Ver solo errores
tail -f logs/error.log
```

### Probar API con Postman/Insomnia

1. Importa la siguiente colección base:

**Base URL**: `http://localhost:3000/api/v1`

**Headers comunes**:
```
Content-Type: application/json
Authorization: Bearer <token>  (para rutas protegidas)
```

2. Endpoints disponibles:
   - POST `/auth/register` - Registrar usuario
   - POST `/auth/login` - Login
   - GET `/auth/me` - Usuario actual (protegido)
   - PATCH `/users/me` - Actualizar perfil (protegido)
   - GET `/users/me/usage` - Estadísticas de uso (protegido)

## 🛠️ Comandos Útiles

### Desarrollo

```bash
# Iniciar servidor con hot-reload
npm run dev

# Ver logs de Docker
docker-compose logs -f

# Ver logs solo de Postgres
docker-compose logs -f postgres

# Ver logs solo de Redis
docker-compose logs -f redis
```

### Base de Datos

```bash
# Abrir Prisma Studio
npm run prisma:studio

# Crear nueva migración
npx prisma migrate dev --name nombre_migracion

# Resetear base de datos (CUIDADO: borra todo)
npx prisma migrate reset

# Ver estado de migraciones
npx prisma migrate status
```

### Linting y Formateo

```bash
# Ejecutar linter
npm run lint

# Corregir automáticamente
npm run lint:fix

# Formatear código
npm run format
```

### Docker

```bash
# Detener servicios
docker-compose down

# Detener y eliminar volúmenes (borra datos)
docker-compose down -v

# Reiniciar servicios
docker-compose restart

# Ver logs
docker-compose logs -f
```

## 🐛 Problemas Comunes

### "Error: connect ECONNREFUSED 127.0.0.1:5432"

**Causa**: PostgreSQL no está corriendo o no es accesible.

**Solución**:
```bash
docker-compose ps
docker-compose up -d postgres
```

### "Error: connect ECONNREFUSED 127.0.0.1:6379"

**Causa**: Redis no está corriendo.

**Solución**:
```bash
docker-compose up -d redis
```

### "Error: P1001: Can't reach database server"

**Causa**: La URL de conexión en `.env` es incorrecta.

**Solución**: Verifica que `DATABASE_URL` en `.env` coincida con las credenciales en `docker-compose.yml`.

### "Port 3000 already in use"

**Solución 1** (matar el proceso):
```bash
lsof -ti:3000 | xargs kill -9
```

**Solución 2** (cambiar puerto):
```bash
# En .env, cambia:
PORT=3001
```

### "Migration failed"

**Solución**:
```bash
# Resetear base de datos
npm run prisma:migrate reset

# Recrear migraciones
npm run prisma:migrate
```

### "JWT_SECRET is missing"

**Causa**: No has configurado las variables de entorno correctamente.

**Solución**:
```bash
# Genera secretos nuevos
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Actualiza .env con los valores generados
```

## 📚 Recursos Adicionales

- [Prisma Docs](https://www.prisma.io/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [JWT.io](https://jwt.io/) - Para decodificar tokens
- [Bull Queue Docs](https://github.com/OptimalBits/bull)

## 🎓 Tips para Desarrollo

1. **Mantén Docker corriendo**: Los servicios de base de datos deben estar activos siempre.

2. **Usa Prisma Studio**: Es excelente para inspeccionar y modificar datos durante desarrollo.

3. **Revisa los logs**: Si algo falla, los logs en la consola y en `logs/` son tu mejor amigo.

4. **Hot Reload**: Con `npm run dev`, el servidor se reinicia automáticamente cuando cambias código.

5. **Prueba con cURL primero**: Antes de construir el frontend, verifica que todos los endpoints funcionen con cURL.

## 🚀 Producción (Para el Futuro)

```bash
# Build
npm run build

# Iniciar en modo producción
NODE_ENV=production npm start
```

**Recuerda**:
- Cambiar `NODE_ENV=production` en `.env`
- Usar variables de entorno seguras (no compartir secretos)
- Configurar PostgreSQL y Redis en servicios cloud (no Docker local)
- Implementar backups de base de datos
- Configurar monitoring y alertas

---

¿Problemas? Revisa los logs y la sección de troubleshooting. Si sigues atascado, revisa la documentación de cada herramienta específica.

