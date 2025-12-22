# 🚀 PulseGuard Backend - Quick Start

**Tiempo estimado**: 10 minutos

## ✅ Requisitos Previos

- Node.js 20+ instalado
- Docker Desktop instalado y corriendo

## 📦 Instalación en 5 Pasos

### 1️⃣ Instalar dependencias

```bash
cd backend
npm install
```

### 2️⃣ Generar secretos JWT

```bash
npm run setup:secrets
```

Copia los secretos generados.

### 3️⃣ Configurar variables de entorno

```bash
# Crea el archivo .env
cp .env.example .env

# Abre .env y pega los secretos JWT generados
# Reemplaza JWT_SECRET y JWT_REFRESH_SECRET
```

### 4️⃣ Iniciar servicios Docker

```bash
npm run docker:up
```

Esto inicia PostgreSQL y Redis.

### 5️⃣ Configurar base de datos

```bash
# Generar Prisma Client
npm run prisma:generate

# Crear tablas
npm run prisma:migrate

# Insertar datos de prueba
npm run prisma:seed
```

## ▶️ Iniciar el Servidor

```bash
npm run dev
```

Deberías ver:

```
✅ Database connected successfully
✅ Redis connected successfully
🚀 Server running on port 3000
```

## 🧪 Probar la API

```bash
# Health check
curl http://localhost:3000/api/v1/health

# Login con usuario de prueba
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@pulseguard.app",
    "password": "Test123!@#"
  }'
```

## 🎯 ¿Qué Tengo Ahora?

✅ **API REST funcional** con 9 endpoints  
✅ **Autenticación JWT** con refresh tokens  
✅ **Base de datos PostgreSQL** con 7 modelos  
✅ **Redis + Bull Queues** para jobs en background  
✅ **Rate limiting** distribuido  
✅ **Logging** completo con Winston  
✅ **Validación** de entrada con Zod  
✅ **Seguridad** con Helmet, CORS, bcrypt  

## 📚 Siguiente: Explorar

1. **Ver datos**: `npm run prisma:studio` → http://localhost:5555
2. **Leer ejemplos de API**: Abre `API_EXAMPLES.md`
3. **Documentación completa**: Lee `README.md`
4. **Guía detallada**: Revisa `SETUP.md`

## 🐛 ¿Problemas?

```bash
# Verificar configuración
npm run setup:check

# Ver logs de Docker
npm run docker:logs

# Reiniciar servicios
npm run docker:down
npm run docker:up
```

## 🆘 Ayuda Rápida

**Error "Can't reach database"**: Ejecuta `npm run docker:up`  
**Error "JWT_SECRET missing"**: Ejecuta `npm run setup:secrets` y actualiza `.env`  
**Puerto 3000 ocupado**: Cambia `PORT=3001` en `.env`

---

**¿Todo funcionando?** 🎉  
Ahora puedes conectar el frontend o seguir con la Fase 2 (workers, scraping, notificaciones).

**Más ayuda**: Lee `SETUP.md` para troubleshooting detallado.

