# PulseGuard Backend API

Backend infrastructure for PulseGuard - a platform for monitoring web elements and financial optimization.

## 🚀 Features

- **Authentication System**: JWT + Refresh Tokens with bcrypt password hashing
- **RESTful API**: Clean, versioned API following best practices
- **Database**: PostgreSQL with Prisma ORM
- **Caching & Queues**: Redis + Bull for job processing
- **Security**: Helmet, CORS, rate limiting, input validation
- **Logging**: Winston logger with file and console transports
- **TypeScript**: Fully typed with strict configuration
- **Error Handling**: Centralized error handling with custom error types

## 📋 Prerequisites

- Node.js 20+ (LTS)
- Docker & Docker Compose (for local development)
- PostgreSQL 15+ (or use Docker)
- Redis 7+ (or use Docker)

## 🛠️ Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Variables

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

**Important**: Update the following variables in `.env`:

- `JWT_SECRET` - Generate a secure random string (min 32 chars)
- `JWT_REFRESH_SECRET` - Generate another secure random string (min 32 chars)
- `DATABASE_URL` - Update if using different credentials

To generate secure secrets:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Start Docker Services

Start PostgreSQL and Redis:

```bash
docker-compose up -d
```

Verify services are running:

```bash
docker-compose ps
```

### 4. Database Setup

Generate Prisma client:

```bash
npm run prisma:generate
```

Run database migrations:

```bash
npm run prisma:migrate
```

Seed database with test data:

```bash
npm run prisma:seed
```

### 5. Start Development Server

```bash
npm run dev
```

The API will be available at: `http://localhost:3000`

## 📡 API Endpoints

### Base URL

```
http://localhost:3000/api/v1
```

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login user | No |
| POST | `/auth/refresh` | Refresh access token | No |
| POST | `/auth/logout` | Logout user | No |
| GET | `/auth/me` | Get current user | Yes |
| POST | `/auth/forgot-password` | Request password reset | No |
| POST | `/auth/reset-password` | Reset password | No |

### User Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/users/me` | Get user profile | Yes |
| PATCH | `/users/me` | Update user profile | Yes |
| GET | `/users/me/usage` | Get usage statistics | Yes |
| DELETE | `/users/me` | Delete account | Yes |

### Health Check

```
GET /api/v1/health
```

## 🧪 Testing the API

### Using cURL

**Register a new user:**

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!@#",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

**Login:**

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!@#"
  }'
```

**Get current user (requires token):**

```bash
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Test User Credentials

After running `npm run prisma:seed`, you can login with:

- **Email**: `test@pulseguard.app`
- **Password**: `Test123!@#`
- **Tier**: Pro

## 🗄️ Database Management

### Prisma Studio (Database GUI)

```bash
npm run prisma:studio
```

Opens a visual database editor at `http://localhost:5555`

### Create a Migration

```bash
npx prisma migrate dev --name your_migration_name
```

### Reset Database

```bash
npx prisma migrate reset
```

## 🔧 Development Tools

### Linting

```bash
npm run lint
npm run lint:fix
```

### Formatting

```bash
npm run format
```

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## 📁 Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seed data
├── src/
│   ├── config/                # Configuration files
│   │   ├── database.ts        # Prisma client
│   │   ├── env.ts             # Environment variables
│   │   ├── queue.ts           # Bull queue setup
│   │   └── redis.ts           # Redis client
│   ├── controllers/           # Route controllers
│   │   ├── auth.controller.ts
│   │   └── user.controller.ts
│   ├── middleware/            # Express middleware
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   ├── rateLimit.middleware.ts
│   │   └── validation.middleware.ts
│   ├── routes/                # API routes
│   │   ├── auth.routes.ts
│   │   ├── user.routes.ts
│   │   └── index.ts
│   ├── services/              # Business logic
│   │   └── auth.service.ts
│   ├── types/                 # TypeScript types
│   │   └── index.ts
│   ├── utils/                 # Helper functions
│   │   ├── asyncHandler.ts
│   │   ├── jwt.ts
│   │   ├── logger.ts
│   │   ├── password.ts
│   │   ├── response.ts
│   │   └── validation.ts
│   ├── app.ts                 # Express app configuration
│   └── index.ts               # Server entry point
├── logs/                      # Log files (auto-generated)
├── .env                       # Environment variables
├── .env.example               # Environment variables template
├── docker-compose.yml         # Docker services
├── package.json
├── tsconfig.json
└── README.md
```

## 🔒 Security Features

- **Helmet**: Secure HTTP headers
- **CORS**: Configurable cross-origin resource sharing
- **Rate Limiting**: Redis-backed distributed rate limiting
- **JWT Authentication**: Access + Refresh token mechanism
- **Password Hashing**: bcrypt with salt rounds
- **Input Validation**: Zod schema validation
- **SQL Injection Protection**: Prisma parameterized queries

## 📊 Monitoring & Logging

Logs are stored in the `logs/` directory:

- `combined.log` - All logs
- `error.log` - Error logs only
- `exceptions.log` - Uncaught exceptions
- `rejections.log` - Unhandled promise rejections

## 🚀 Next Steps (Phase 2)

The following features are planned for future implementation:

1. **Monitor Service**: Web scraping with Playwright/Puppeteer
2. **Notification Service**: Push, Email, SMS notifications
3. **Bill Analysis Service**: OCR + AI extraction
4. **Subscription Management**: Auto-detection and tracking
5. **Worker Processes**: Background job processing
6. **S3 Integration**: File storage for bills and screenshots
7. **Email Service**: SendGrid integration
8. **Webhook System**: Event notifications

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Check if PostgreSQL is running
docker-compose ps

# View logs
docker-compose logs postgres

# Restart services
docker-compose restart
```

### Redis Connection Issues

```bash
# Check Redis
docker-compose logs redis

# Test Redis connection
redis-cli ping
```

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or change PORT in .env file
PORT=3001
```

## 📝 API Response Format

### Success Response

```json
{
  "success": true,
  "data": {
    // Response data
  }
}
```

### Error Response

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {
      // Optional error details
    }
  }
}
```

## 🤝 Contributing

This is a Phase 1 MVP implementation. Future contributions should:

- Follow the existing code structure
- Maintain TypeScript strict mode
- Include proper error handling
- Add validation for all inputs
- Write clean, documented code

## 📄 License

ISC License

---

**Built with ❤️ for PulseGuard**

