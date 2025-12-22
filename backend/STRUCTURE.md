# 📁 Estructura del Proyecto Backend

```
backend/
│
├── 📂 prisma/                      # ORM y base de datos
│   ├── schema.prisma               # Definición de modelos y schema
│   └── seed.ts                     # Datos de prueba iniciales
│
├── 📂 src/                         # Código fuente principal
│   │
│   ├── 📂 config/                  # Configuraciones centralizadas
│   │   ├── database.ts             # Cliente Prisma y conexión DB
│   │   ├── env.ts                  # Variables de entorno validadas
│   │   ├── queue.ts                # Bull queues (jobs)
│   │   └── redis.ts                # Cliente Redis
│   │
│   ├── 📂 controllers/             # Controladores (lógica de endpoints)
│   │   ├── auth.controller.ts      # Autenticación (register, login, etc)
│   │   └── user.controller.ts      # Usuario (perfil, usage, etc)
│   │
│   ├── 📂 middleware/              # Middleware de Express
│   │   ├── auth.middleware.ts      # Autenticación JWT
│   │   ├── error.middleware.ts     # Manejo centralizado de errores
│   │   ├── rateLimit.middleware.ts # Rate limiting distribuido
│   │   └── validation.middleware.ts # Validación de requests
│   │
│   ├── 📂 routes/                  # Definición de rutas
│   │   ├── auth.routes.ts          # Rutas de autenticación
│   │   ├── user.routes.ts          # Rutas de usuario
│   │   └── index.ts                # Agregador de todas las rutas
│   │
│   ├── 📂 services/                # Lógica de negocio
│   │   └── auth.service.ts         # Servicio de autenticación
│   │
│   ├── 📂 types/                   # Tipos y interfaces TypeScript
│   │   └── index.ts                # Tipos compartidos del proyecto
│   │
│   ├── 📂 utils/                   # Utilidades y helpers
│   │   ├── asyncHandler.ts         # Wrapper para async/await
│   │   ├── jwt.ts                  # Generación y validación JWT
│   │   ├── logger.ts               # Winston logger
│   │   ├── password.ts             # Hash y validación de passwords
│   │   ├── response.ts             # Helpers de respuestas API
│   │   └── validation.ts           # Schemas Zod de validación
│   │
│   ├── app.ts                      # Configuración de Express app
│   └── index.ts                    # Entry point del servidor
│
├── 📂 scripts/                     # Scripts de ayuda
│   ├── check-setup.js              # Verificar configuración
│   └── generate-secrets.js         # Generar secretos JWT
│
├── 📂 logs/                        # Archivos de log (auto-generado)
│   ├── combined.log                # Todos los logs
│   ├── error.log                   # Solo errores
│   ├── exceptions.log              # Excepciones no capturadas
│   └── rejections.log              # Promise rejections
│
├── 📄 .dockerignore                # Archivos ignorados por Docker
├── 📄 .env                         # Variables de entorno (NO subir a git)
├── 📄 .env.example                 # Template de variables de entorno
├── 📄 .eslintrc.json               # Configuración ESLint
├── 📄 .gitignore                   # Archivos ignorados por Git
├── 📄 .prettierrc                  # Configuración Prettier
├── 📄 API_EXAMPLES.md              # Ejemplos de uso de la API
├── 📄 CHANGELOG.md                 # Historial de cambios
├── 📄 docker-compose.yml           # Servicios Docker (Postgres + Redis)
├── 📄 ENV_TEMPLATE.txt             # Documentación de variables env
├── 📄 package.json                 # Dependencias y scripts npm
├── 📄 QUICKSTART.md                # Guía rápida de inicio
├── 📄 README.md                    # Documentación principal
├── 📄 SETUP.md                     # Guía detallada de instalación
├── 📄 STRUCTURE.md                 # Este archivo
└── 📄 tsconfig.json                # Configuración TypeScript
```

## 🎯 Flujo de Requests

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT                               │
│              (Web App / Mobile App)                          │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            │ HTTP Request
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    MIDDLEWARE CHAIN                          │
├─────────────────────────────────────────────────────────────┤
│  1. Helmet (Security Headers)                                │
│  2. CORS                                                      │
│  3. Body Parser (JSON)                                        │
│  4. Morgan (Request Logging)                                  │
│  5. Rate Limiter (Redis)                                      │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                        ROUTES                                │
│                     (routes/*.ts)                            │
├─────────────────────────────────────────────────────────────┤
│  • Route matching                                            │
│  • Validation middleware                                      │
│  • Authentication middleware (if protected)                   │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                     CONTROLLER                               │
│                  (controllers/*.ts)                          │
├─────────────────────────────────────────────────────────────┤
│  • Extract request data                                      │
│  • Call service methods                                      │
│  • Format response                                           │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                       SERVICE                                │
│                   (services/*.ts)                            │
├─────────────────────────────────────────────────────────────┤
│  • Business logic                                            │
│  • Database operations (Prisma)                              │
│  • External API calls                                        │
│  • Queue jobs (Bull)                                         │
└───────────────────────────┬─────────────────────────────────┘
                            │
                    ┌───────┴────────┐
                    │                │
                    ▼                ▼
        ┌──────────────────┐  ┌──────────────┐
        │   PostgreSQL     │  │     Redis    │
        │   (via Prisma)   │  │  (ioredis)   │
        └──────────────────┘  └──────────────┘
```

## 📊 Modelos de Datos (Prisma)

```
┌──────────────┐
│     User     │
├──────────────┤
│ id           │───┐
│ email        │   │
│ passwordHash │   │
│ firstName    │   │
│ lastName     │   │
│ ...          │   │
└──────────────┘   │
                   │
        ┌──────────┴──────────┬──────────────┬──────────────┐
        │                     │              │              │
        ▼                     ▼              ▼              ▼
┌──────────────┐    ┌──────────────┐  ┌─────────┐  ┌──────────────┐
│RefreshToken  │    │   Monitor    │  │  Bill   │  │Subscription  │
├──────────────┤    ├──────────────┤  ├─────────┤  ├──────────────┤
│ id           │    │ id           │  │ id      │  │ id           │
│ userId       │◄───┤ userId       │◄─┤ userId  │◄─┤ userId       │
│ tokenHash    │    │ name         │  │ ...     │  │ name         │
│ expiresAt    │    │ url          │  └─────────┘  │ amount       │
│ ...          │    │ ...          │               │ ...          │
└──────────────┘    └──────┬───────┘               └──────────────┘
                           │
                           │
                           ▼
                    ┌──────────────┐
                    │ MonitorLog   │
                    ├──────────────┤
                    │ id           │
                    │ monitorId    │
                    │ status       │
                    │ changed      │
                    │ ...          │
                    └──────────────┘
```

## 🔐 Flujo de Autenticación

```
┌─────────┐                 ┌─────────────┐                ┌──────────┐
│ Client  │                 │   Backend   │                │    DB    │
└────┬────┘                 └──────┬──────┘                └────┬─────┘
     │                             │                            │
     │  POST /auth/register        │                            │
     │────────────────────────────>│  Hash password             │
     │                             │──────────┐                 │
     │                             │          │                 │
     │                             │<─────────┘                 │
     │                             │                            │
     │                             │  Create user               │
     │                             │───────────────────────────>│
     │                             │                            │
     │                             │  User created              │
     │                             │<───────────────────────────│
     │                             │                            │
     │                             │  Generate JWT tokens       │
     │                             │──────────┐                 │
     │                             │          │                 │
     │                             │<─────────┘                 │
     │                             │                            │
     │  {user, tokens}             │                            │
     │<────────────────────────────│                            │
     │                             │                            │
     │                             │                            │
     │  POST /auth/login           │                            │
     │────────────────────────────>│  Find user                 │
     │                             │───────────────────────────>│
     │                             │                            │
     │                             │  User data                 │
     │                             │<───────────────────────────│
     │                             │                            │
     │                             │  Compare password          │
     │                             │──────────┐                 │
     │                             │          │                 │
     │                             │<─────────┘                 │
     │                             │                            │
     │                             │  Generate tokens           │
     │                             │──────────┐                 │
     │                             │          │                 │
     │                             │<─────────┘                 │
     │                             │                            │
     │  {user, tokens}             │  Store refresh token       │
     │<────────────────────────────│───────────────────────────>│
     │                             │                            │
     │                             │                            │
     │  GET /auth/me               │                            │
     │  (Bearer: accessToken)      │                            │
     │────────────────────────────>│  Verify JWT                │
     │                             │──────────┐                 │
     │                             │          │                 │
     │                             │<─────────┘                 │
     │                             │                            │
     │                             │  Get user                  │
     │                             │───────────────────────────>│
     │                             │                            │
     │  {user}                     │  User data                 │
     │<────────────────────────────│<───────────────────────────│
     │                             │                            │
```

## 🛠️ Tecnologías Utilizadas

| Categoría | Tecnología | Propósito |
|-----------|-----------|-----------|
| **Runtime** | Node.js 20 | Entorno de ejecución |
| **Framework** | Express.js | Servidor web |
| **Lenguaje** | TypeScript | Tipado estático |
| **Base de datos** | PostgreSQL 15 | Base de datos principal |
| **ORM** | Prisma | Mapeo objeto-relacional |
| **Cache** | Redis 7 | Caché y rate limiting |
| **Queue** | Bull | Cola de trabajos |
| **Autenticación** | JWT | Tokens de acceso |
| **Hash** | bcrypt | Hash de passwords |
| **Validación** | Zod | Validación de esquemas |
| **Logging** | Winston | Sistema de logs |
| **Seguridad** | Helmet | Headers HTTP seguros |
| **CORS** | cors | Manejo de CORS |
| **Dev Tools** | ESLint, Prettier | Calidad de código |
| **Contenedores** | Docker Compose | Desarrollo local |

## 📝 Comandos Importantes

```bash
# Desarrollo
npm run dev                 # Iniciar servidor con hot-reload
npm run build               # Compilar TypeScript
npm start                   # Iniciar servidor en producción

# Base de datos
npm run prisma:generate     # Generar Prisma Client
npm run prisma:migrate      # Crear migración
npm run prisma:studio       # Abrir explorador visual de DB
npm run prisma:seed         # Insertar datos de prueba

# Docker
npm run docker:up           # Iniciar Postgres + Redis
npm run docker:down         # Detener servicios
npm run docker:logs         # Ver logs de contenedores

# Calidad de código
npm run lint                # Ejecutar ESLint
npm run lint:fix            # Corregir errores automáticamente
npm run format              # Formatear con Prettier

# Utilidades
npm run setup:check         # Verificar configuración
npm run setup:secrets       # Generar secretos JWT
```

---

**Tip**: Imprime este archivo o manténlo abierto mientras desarrollas para tener una referencia rápida de la estructura del proyecto.

