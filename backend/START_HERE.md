# 🚀 INICIAR BACKEND - SIGUE ESTOS PASOS

## ⚠️ ANTES DE EMPEZAR

Necesitas instalar 2 cosas:

### 1. Node.js 20 LTS ⬇️

**Opción más fácil (Homebrew):**
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
brew install node@20
```

**O descarga desde:** https://nodejs.org (versión 20.x LTS)

### 2. Docker Desktop ⬇️

**Descarga e instala:** https://www.docker.com/products/docker-desktop

- Descarga el instalador
- Ábrelo y sigue las instrucciones
- Inicia Docker Desktop

---

## ✅ UNA VEZ INSTALADO TODO

### Opción A: Script Automático (Recomendado)

Abre una terminal y ejecuta:

```bash
cd /Users/bernardogarza/Desktop/App/backend
./start.sh
```

¡Eso es todo! El script hace todo automáticamente. 🎉

---

### Opción B: Paso a Paso Manual

Si prefieres ver cada paso:

```bash
# 1. Ve a la carpeta
cd /Users/bernardogarza/Desktop/App/backend

# 2. Instala dependencias
npm install

# 3. Genera secretos JWT
npm run setup:secrets
# Copia los secretos generados

# 4. Edita .env y pega los secretos
nano .env
# Reemplaza JWT_SECRET y JWT_REFRESH_SECRET con los valores generados
# Presiona Ctrl+X, luego Y, luego Enter para guardar

# 5. Inicia Docker (PostgreSQL y Redis)
docker-compose up -d

# 6. Configura la base de datos
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed

# 7. ¡Inicia el servidor!
npm run dev
```

---

## 🧪 VERIFICAR QUE FUNCIONA

Una vez el servidor esté corriendo, abre una **NUEVA terminal** y prueba:

```bash
# Health check
curl http://localhost:3000/api/v1/health

# Login con usuario de prueba
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@pulseguard.app","password":"Test123!@#"}'
```

Deberías ver respuestas en JSON.

---

## 📊 VER LA BASE DE DATOS

En otra terminal:

```bash
cd /Users/bernardogarza/Desktop/App/backend
npm run prisma:studio
```

Abre en tu navegador: http://localhost:5555

---

## 🛑 DETENER EL SERVIDOR

En la terminal donde está corriendo, presiona: **Ctrl + C**

Para detener Docker:

```bash
cd /Users/bernardogarza/Desktop/App/backend
docker-compose down
```

---

## 🆘 PROBLEMAS COMUNES

### "command not found: node"
➡️ Node.js no está instalado. Instálalo desde https://nodejs.org

### "Cannot connect to the Docker daemon"
➡️ Docker Desktop no está corriendo. Ábrelo desde Aplicaciones

### "Port 3000 already in use"
➡️ Algo está usando el puerto 3000. Cámbialo en `.env`:
```
PORT=3001
```

### "JWT_SECRET missing"
➡️ Ejecuta `npm run setup:secrets` y actualiza `.env` con los secretos generados

---

## 📱 ENDPOINTS DISPONIBLES

- `GET /api/v1/health` - Health check
- `POST /api/v1/auth/register` - Registrar usuario
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/refresh` - Renovar token
- `GET /api/v1/auth/me` - Usuario actual (requiere token)
- `GET /api/v1/users/me` - Perfil (requiere token)
- `PATCH /api/v1/users/me` - Actualizar perfil (requiere token)

**Ver todos los ejemplos:** `API_EXAMPLES.md`

---

## 👤 USUARIO DE PRUEBA

Después de hacer seed:

```
Email: test@pulseguard.app
Password: Test123!@#
Tier: Pro
```

---

## 📚 MÁS AYUDA

- `README.md` - Documentación completa
- `API_EXAMPLES.md` - Ejemplos de uso
- `SETUP.md` - Guía detallada
- `QUICKSTART.md` - Inicio rápido

---

**¿Todo funcionando?** 🎉 ¡Ahora puedes conectar el frontend o continuar con la Fase 2!

