# PulseGuard API - Ejemplos de Uso

Esta guía contiene ejemplos prácticos de cómo usar la API de PulseGuard.

## Base URL

```
http://localhost:3000/api/v1
```

## 🔐 Autenticación

### 1. Registrar un nuevo usuario

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@ejemplo.com",
    "password": "MiPassword123!",
    "firstName": "Juan",
    "lastName": "Pérez",
    "timezone": "America/Mexico_City"
  }'
```

**Respuesta exitosa (201):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid-del-usuario",
      "email": "usuario@ejemplo.com",
      "firstName": "Juan",
      "lastName": "Pérez",
      "emailVerified": false,
      "subscriptionTier": "free",
      "createdAt": "2025-11-24T10:00:00.000Z"
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIs...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
      "expiresIn": 900
    }
  }
}
```

### 2. Iniciar sesión

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@ejemplo.com",
    "password": "MiPassword123!"
  }'
```

**Respuesta exitosa (200):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid-del-usuario",
      "email": "usuario@ejemplo.com",
      ...
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIs...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
      "expiresIn": 900
    }
  }
}
```

### 3. Renovar token de acceso

Cuando el `accessToken` expira (después de 15 minutos), úsalo para obtener uno nuevo:

```bash
curl -X POST http://localhost:3000/api/v1/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "tu-refresh-token-aqui"
  }'
```

**Respuesta exitosa (200):**

```json
{
  "success": true,
  "data": {
    "tokens": {
      "accessToken": "nuevo-access-token",
      "expiresIn": 900
    }
  }
}
```

### 4. Cerrar sesión

```bash
curl -X POST http://localhost:3000/api/v1/auth/logout \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "tu-refresh-token-aqui"
  }'
```

### 5. Obtener usuario actual

```bash
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer tu-access-token-aqui"
```

### 6. Recuperar contraseña

```bash
curl -X POST http://localhost:3000/api/v1/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@ejemplo.com"
  }'
```

### 7. Restablecer contraseña

```bash
curl -X POST http://localhost:3000/api/v1/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "token": "token-recibido-por-email",
    "newPassword": "NuevoPassword123!"
  }'
```

## 👤 Usuario

### 1. Obtener perfil

```bash
curl -X GET http://localhost:3000/api/v1/users/me \
  -H "Authorization: Bearer tu-access-token-aqui"
```

### 2. Actualizar perfil

```bash
curl -X PATCH http://localhost:3000/api/v1/users/me \
  -H "Authorization: Bearer tu-access-token-aqui" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Carlos",
    "timezone": "America/Los_Angeles",
    "language": "es"
  }'
```

### 3. Obtener estadísticas de uso

```bash
curl -X GET http://localhost:3000/api/v1/users/me/usage \
  -H "Authorization: Bearer tu-access-token-aqui"
```

**Respuesta:**

```json
{
  "success": true,
  "data": {
    "usage": {
      "currentPeriodStart": "2025-11-01T00:00:00.000Z",
      "currentPeriodEnd": "2025-11-30T23:59:59.999Z",
      "monitors": {
        "count": 3,
        "limit": 5,
        "percentUsed": 60
      },
      "bills": {
        "count": 2,
        "limit": 10,
        "percentUsed": 20
      }
    }
  }
}
```

### 4. Eliminar cuenta

```bash
curl -X DELETE http://localhost:3000/api/v1/users/me \
  -H "Authorization: Bearer tu-access-token-aqui"
```

## 🏥 Health Check

```bash
curl http://localhost:3000/api/v1/health
```

**Respuesta:**

```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "timestamp": "2025-11-24T10:00:00.000Z",
    "uptime": 3600.5
  }
}
```

## 🚨 Manejo de Errores

### Error de validación (400)

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation error",
    "details": {
      "email": "Invalid email format",
      "password": "Password must be at least 8 characters"
    }
  }
}
```

### Error de autenticación (401)

```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid token"
  }
}
```

### Error de rate limiting (429)

```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Please try again later."
  }
}
```

### Recurso no encontrado (404)

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Route /api/v1/invalid not found"
  }
}
```

## 🔑 Usando Variables con cURL

Para facilitar las pruebas, puedes guardar el token en una variable:

```bash
# 1. Login y extraer token
TOKEN=$(curl -s -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@pulseguard.app",
    "password": "Test123!@#"
  }' | jq -r '.data.tokens.accessToken')

# 2. Usar el token en requests subsecuentes
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

## 📱 Ejemplo con JavaScript (Fetch)

```javascript
// Login
const login = async () => {
  const response = await fetch('http://localhost:3000/api/v1/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: 'test@pulseguard.app',
      password: 'Test123!@#',
    }),
  });

  const data = await response.json();
  
  if (data.success) {
    // Guardar tokens
    localStorage.setItem('accessToken', data.data.tokens.accessToken);
    localStorage.setItem('refreshToken', data.data.tokens.refreshToken);
    return data.data.user;
  } else {
    throw new Error(data.error.message);
  }
};

// Obtener perfil
const getProfile = async () => {
  const token = localStorage.getItem('accessToken');
  
  const response = await fetch('http://localhost:3000/api/v1/auth/me', {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  const data = await response.json();
  return data.data.user;
};

// Renovar token automáticamente
const refreshToken = async () => {
  const refreshToken = localStorage.getItem('refreshToken');
  
  const response = await fetch('http://localhost:3000/api/v1/auth/refresh', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ refreshToken }),
  });

  const data = await response.json();
  
  if (data.success) {
    localStorage.setItem('accessToken', data.data.tokens.accessToken);
  }
};
```

## 🎯 Postman / Insomnia

### Configuración de Entorno

Crea un entorno con las siguientes variables:

```json
{
  "baseUrl": "http://localhost:3000/api/v1",
  "accessToken": "",
  "refreshToken": ""
}
```

### Request Templates

**Login:**
- Method: POST
- URL: `{{baseUrl}}/auth/login`
- Body (JSON):
```json
{
  "email": "test@pulseguard.app",
  "password": "Test123!@#"
}
```

**Get Profile:**
- Method: GET
- URL: `{{baseUrl}}/auth/me`
- Headers:
  - `Authorization`: `Bearer {{accessToken}}`

## 📚 Tips

1. **Guarda tus tokens**: El `accessToken` expira en 15 minutos, el `refreshToken` en 7 días
2. **Maneja errores 401**: Cuando recibas un 401, usa el refresh token para obtener un nuevo access token
3. **Rate limiting**: Máximo 100 requests por hora (tier free)
4. **Validación**: Todos los endpoints validan la entrada, revisa los errores 400
5. **CORS**: Asegúrate de que tu origen esté en la lista de `CORS_ORIGIN` en `.env`

---

¿Necesitas más ejemplos? Revisa la documentación completa en `README.md` o la API Design en `docs/04-API-Design.md`.

