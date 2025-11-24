# Technology Stack Recommendations

## PulseGuard - Complete Tech Stack

**Version:** 1.0  
**Date:** November 24, 2025

---

## 1. Executive Summary

This document outlines the complete technology stack for PulseGuard, with justifications for each choice based on scalability, performance, developer experience, and cost considerations.

### Decision Criteria

1. **Scalability:** Must handle 10,000+ concurrent monitors
2. **Reliability:** >99.5% uptime target
3. **Performance:** Sub-30-second notification latency
4. **Developer Experience:** Well-documented, active community
5. **Cost-Efficiency:** Optimize for startup budget
6. **Hiring:** Common technologies with large talent pools

---

## 2. Frontend Stack

### 2.1 Mobile Application

**Recommendation: React Native**

**Justification:**
- ✅ Single codebase for iOS and Android
- ✅ Large ecosystem and community
- ✅ Excellent performance for this use case
- ✅ Good developer experience with hot reload
- ✅ Easy to find React Native developers
- ✅ Great libraries for push notifications, camera, file uploads

**Alternative Considered: Flutter**
- ❌ Dart has smaller talent pool
- ❌ Less mature third-party package ecosystem
- ✅ Better performance (but not critical for our use case)
- ❌ Team already skilled in JavaScript ecosystem

**Framework:** Expo (for rapid development, can eject if needed)

**Key Libraries:**
```json
{
  "dependencies": {
    "expo": "^49.0.0",
    "react-native": "^0.72.0",
    "react-navigation": "^6.0.0",
    "react-query": "^3.39.0",
    "axios": "^1.4.0",
    "zustand": "^4.3.0",
    "react-native-paper": "^5.9.0",
    "expo-notifications": "^0.20.0",
    "expo-camera": "^13.4.0",
    "expo-document-picker": "^11.5.0",
    "react-native-webview": "^13.3.0",
    "expo-secure-store": "^12.3.0",
    "react-native-charts-wrapper": "^0.5.11"
  }
}
```

**UI Component Library:** React Native Paper
- Material Design components
- Themeable and accessible
- Well-documented

**State Management:** Zustand
- Lightweight (simpler than Redux)
- TypeScript-first
- Easy to learn
- Perfect for app of this scale

**API Communication:** React Query + Axios
- Automatic caching and refetching
- Optimistic updates
- Pagination and infinite scrolling support
- Loading/error state management

---

### 2.2 Web Application

**Recommendation: React + Vite**

**Key Technologies:**
- **Framework:** React 18
- **Build Tool:** Vite (faster than Webpack/CRA)
- **Routing:** React Router v6
- **State Management:** Zustand
- **UI Library:** Material-UI (MUI) v5
- **Data Fetching:** React Query + Axios
- **Charts:** Recharts
- **Forms:** React Hook Form + Zod validation

**Dependencies:**
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.15.0",
    "zustand": "^4.3.0",
    "@tanstack/react-query": "^4.32.0",
    "axios": "^1.4.0",
    "@mui/material": "^5.14.0",
    "@emotion/react": "^11.11.0",
    "@emotion/styled": "^11.11.0",
    "react-hook-form": "^7.45.0",
    "zod": "^3.21.0",
    "recharts": "^2.7.0",
    "date-fns": "^2.30.0"
  },
  "devDependencies": {
    "vite": "^4.4.0",
    "@vitejs/plugin-react": "^4.0.0",
    "typescript": "^5.1.0",
    "eslint": "^8.46.0",
    "prettier": "^3.0.0"
  }
}
```

---

### 2.3 Browser Extension

**Recommendation: Manifest V3 with React**

**Purpose:** Element selector and local monitoring fallback

**Structure:**
```
extension/
├── manifest.json          # V3 manifest
├── background.js          # Service worker
├── content/
│   ├── content.js        # Injected into target pages
│   └── selector-ui.tsx   # Element selector overlay
├── popup/
│   └── popup.tsx         # Extension popup UI
└── options/
    └── options.tsx       # Settings page
```

**Key Features:**
- DOM element selection overlay
- Screenshot capture
- Local monitoring (bypass proxies)
- Cookie/session storage for authenticated monitoring
- Secure communication with backend

**Cross-Browser Support:** Chrome, Firefox, Edge (Manifest V3 compatible)

---

## 3. Backend Stack

### 3.1 Primary Backend Language

**Recommendation: Node.js (v20 LTS) with TypeScript**

**Justification:**
- ✅ JavaScript across entire stack (code sharing)
- ✅ Excellent for I/O-heavy operations (monitoring jobs)
- ✅ Massive ecosystem (npm packages)
- ✅ Event-driven architecture fits our needs
- ✅ Easy to scale horizontally
- ✅ Great for microservices
- ✅ Large talent pool

**Alternative Considered: Python FastAPI**
- ✅ Better for AI/ML workloads
- ✅ Excellent async support
- ❌ Slower than Node.js for I/O
- ❌ Less suitable for real-time notifications
- **Decision:** Use Python for AI service only

**Alternative Considered: Go**
- ✅ Superior performance
- ✅ Great for concurrent operations
- ❌ Smaller ecosystem
- ❌ Harder to find developers
- ❌ Less flexible for rapid iteration
- **Decision:** Consider for future optimization

---

### 3.2 Backend Framework

**Recommendation: Express.js**

**Justification:**
- Minimalist and unopinionated
- Most popular Node.js framework
- Extensive middleware ecosystem
- Easy to test

**Project Structure:**
```
backend/
├── services/
│   ├── auth/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   ├── models/
│   │   │   ├── middleware/
│   │   │   └── routes/
│   │   ├── tests/
│   │   └── package.json
│   ├── monitors/
│   ├── notifications/
│   └── subscriptions/
├── workers/
│   ├── monitoring-worker/
│   ├── notification-worker/
│   └── ai-worker/
├── shared/
│   ├── database/
│   ├── queue/
│   ├── types/
│   └── utils/
└── docker-compose.yml
```

**Key Packages:**
```json
{
  "dependencies": {
    "express": "^4.18.0",
    "typescript": "^5.1.0",
    "dotenv": "^16.3.0",
    "helmet": "^7.0.0",
    "cors": "^2.8.5",
    "express-rate-limit": "^6.9.0",
    "express-validator": "^7.0.0",
    "jsonwebtoken": "^9.0.0",
    "bcrypt": "^5.1.0",
    "pg": "^8.11.0",
    "knex": "^2.5.0",
    "ioredis": "^5.3.0",
    "bull": "^4.11.0",
    "puppeteer": "^21.0.0",
    "axios": "^1.4.0",
    "winston": "^3.10.0",
    "prom-client": "^14.2.0"
  }
}
```

---

### 3.3 API Design Pattern

**Recommendation: RESTful API (not GraphQL)**

**Justification:**
- ✅ Simpler to implement and debug
- ✅ Better caching with HTTP
- ✅ More suitable for CRUD operations
- ✅ Easier rate limiting
- ✅ Better third-party integration support
- ❌ GraphQL advantages (flexible queries) not critical for our use case

**API Versioning Strategy:** URL-based (`/api/v1/`)

**Response Format:**
```typescript
{
  success: boolean;
  data?: any;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    page?: number;
    perPage?: number;
    total?: number;
  };
}
```

---

## 4. Databases

### 4.1 Primary Database

**Recommendation: PostgreSQL 15**

**Justification:**
- ✅ Excellent JSONB support (flexible schema when needed)
- ✅ Robust indexing and query optimization
- ✅ ACID compliance (critical for financial data)
- ✅ Mature replication and backup tools
- ✅ Great performance for complex queries
- ✅ Open-source with commercial support available
- ✅ TimescaleDB extension for time-series data

**Hosting:** Self-hosted on AWS RDS or Supabase

**Configuration:**
```ini
# postgresql.conf optimizations
max_connections = 200
shared_buffers = 4GB
effective_cache_size = 12GB
maintenance_work_mem = 1GB
work_mem = 16MB
random_page_cost = 1.1  # SSD optimization
effective_io_concurrency = 200
max_worker_processes = 8
max_parallel_workers_per_gather = 4
```

**Extensions:**
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";  -- Fuzzy text search
CREATE EXTENSION IF NOT EXISTS "timescaledb";  -- Time-series optimization
```

---

### 4.2 Time-Series Database

**Recommendation: TimescaleDB (PostgreSQL extension)**

**Justification:**
- ✅ PostgreSQL compatible (same connection, same queries)
- ✅ Automatic partitioning (hypertables)
- ✅ Excellent compression
- ✅ Perfect for monitor logs and analytics
- ✅ No need to learn new query language

**Use Cases:**
- Monitor execution logs
- Change history
- Analytics events
- User activity tracking

**Hypertable Setup:**
```sql
CREATE TABLE monitor_logs (
  time TIMESTAMPTZ NOT NULL,
  monitor_id UUID NOT NULL,
  status VARCHAR(20),
  value TEXT,
  execution_time_ms INT
);

SELECT create_hypertable('monitor_logs', 'time');

-- Automatic compression after 7 days
ALTER TABLE monitor_logs SET (
  timescaledb.compress,
  timescaledb.compress_segmentby = 'monitor_id'
);

SELECT add_compression_policy('monitor_logs', INTERVAL '7 days');
```

---

### 4.3 Cache & Queue

**Recommendation: Redis 7**

**Justification:**
- ✅ In-memory speed for caching
- ✅ Built-in pub/sub for real-time features
- ✅ Perfect for session storage
- ✅ Bull queue backed by Redis
- ✅ Atomic operations for rate limiting

**Use Cases:**
- Session storage (JWT blacklist, refresh tokens)
- API rate limiting counters
- Job queues (Bull)
- Real-time pub/sub
- Caching frequent queries
- Temporary data (OTP codes, email verification)

**Configuration:**
```redis
maxmemory 4gb
maxmemory-policy allkeys-lru
save 900 1
save 300 10
save 60 10000
appendonly yes
appendfsync everysec
```

---

### 4.4 Object Storage

**Recommendation: AWS S3**

**Justification:**
- ✅ Industry standard
- ✅ 99.999999999% durability
- ✅ Automatic scaling
- ✅ CDN integration (CloudFront)
- ✅ Lifecycle policies for cost optimization
- ✅ Strong security features

**Alternative:** Backblaze B2 (1/4 the cost of S3)

**Use Cases:**
- Uploaded bills (PDFs, images)
- Monitor screenshots
- Database backups
- User profile images

**Bucket Structure:**
```
pulseguard-production/
├── bills/
│   └── {userId}/
│       └── {billId}-{timestamp}.pdf
├── screenshots/
│   └── {monitorId}/
│       └── {timestamp}.png
├── backups/
│   └── database/
│       └── {date}.sql.gz
└── avatars/
    └── {userId}.jpg
```

**Lifecycle Policy:**
```json
{
  "Rules": [
    {
      "Id": "ArchiveOldBills",
      "Status": "Enabled",
      "Transitions": [
        {
          "Days": 90,
          "StorageClass": "GLACIER"
        }
      ]
    },
    {
      "Id": "DeleteOldScreenshots",
      "Status": "Enabled",
      "Expiration": {
        "Days": 30
      },
      "Filter": {
        "Prefix": "screenshots/"
      }
    }
  ]
}
```

---

## 5. Monitoring Engine

### 5.1 Web Scraping

**Recommendation: Playwright**

**Justification:**
- ✅ Better than Puppeteer for modern SPAs
- ✅ Built-in wait mechanisms
- ✅ Auto-waiting for elements
- ✅ Better stealth mode
- ✅ Network interception built-in
- ✅ Screenshot and PDF generation
- ✅ Multi-browser support (Chromium, Firefox, WebKit)

**Alternative: Puppeteer**
- Still good, but Playwright is more modern
- Use Puppeteer if team is already experienced with it

**Configuration:**
```typescript
import { chromium } from 'playwright';

const browser = await chromium.launch({
  headless: true,
  proxy: {
    server: proxyUrl
  },
  args: [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--disable-accelerated-2d-canvas',
    '--disable-gpu'
  ]
});

const context = await browser.newContext({
  userAgent: randomUserAgent(),
  viewport: { width: 1920, height: 1080 },
  locale: 'en-US',
  timezoneId: 'America/New_York',
  permissions: [],
  geolocation: { latitude: 40.7128, longitude: -74.0060 }
});
```

---

### 5.2 Job Queue

**Recommendation: Bull**

**Justification:**
- ✅ Redis-backed (already in stack)
- ✅ Excellent priority queue support
- ✅ Job retries and backoff strategies
- ✅ Web UI for monitoring (Bull Board)
- ✅ Delayed jobs and cron-like scheduling
- ✅ TypeScript support

**Alternative: BullMQ** (newer version, consider for new projects)

**Setup:**
```typescript
import Queue from 'bull';

const monitorQueue = new Queue('monitors', {
  redis: {
    host: process.env.REDIS_HOST,
    port: 6379,
    password: process.env.REDIS_PASSWORD
  },
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000
    },
    removeOnComplete: 100,
    removeOnFail: 500
  }
});

// Add job
await monitorQueue.add('check', 
  { monitorId, url, selector },
  { priority: userTier === 'premium' ? 1 : 10 }
);

// Process job
monitorQueue.process('check', 10, async (job) => {
  return await executeMonitor(job.data);
});
```

---

### 5.3 Proxy Services

**Recommendation: Multi-Provider Strategy**

**Primary Provider: Bright Data (formerly Luminati)**
- Largest proxy network (72M+ IPs)
- Residential, mobile, and datacenter
- Pay-per-GB pricing
- Excellent for hard-to-scrape sites

**Secondary Provider: Oxylabs**
- Good backup option
- Similar pricing
- Better customer support

**Budget Option: Smartproxy**
- Cheaper residential proxies
- Good for lower-risk sites

**Self-Hosted Datacenter:** DigitalOcean droplets in multiple regions
- Cheapest option for low-risk sites
- Full control
- Can rotate IP addresses

**Proxy Rotation Library:**
```typescript
import { HttpsProxyAgent } from 'https-proxy-agent';
import axios from 'axios';

class ProxyRotator {
  private pools = {
    datacenter: [], // Self-hosted
    residential: [], // Bright Data
    mobile: [] // Oxylabs mobile
  };
  
  async fetch(url: string, tier: 'datacenter' | 'residential' | 'mobile') {
    const proxy = this.pools[tier].next();
    const agent = new HttpsProxyAgent(proxy.url);
    
    return axios.get(url, {
      httpAgent: agent,
      httpsAgent: agent,
      timeout: 30000
    });
  }
}
```

---

## 6. AI/ML Stack

### 6.1 Document OCR

**Recommendation: AWS Textract**

**Justification:**
- ✅ Best accuracy for financial documents
- ✅ Table and form detection
- ✅ Handles low-quality images well
- ✅ Pay-per-page pricing (scales with usage)
- ✅ No infrastructure management

**Cost:** ~$0.015 per page

**Alternative: Google Cloud Vision API**
- Similar accuracy and pricing
- Consider if already using GCP

**Fallback: Tesseract.js (open-source)**
- Free option for MVP
- Lower accuracy
- Good for budget-conscious phase

**Implementation:**
```typescript
import { TextractClient, AnalyzeDocumentCommand } from "@aws-sdk/client-textract";

async function extractText(s3Key: string) {
  const client = new TextractClient({ region: 'us-east-1' });
  
  const command = new AnalyzeDocumentCommand({
    Document: {
      S3Object: {
        Bucket: 'pulseguard-bills',
        Name: s3Key
      }
    },
    FeatureTypes: ['TABLES', 'FORMS']
  });
  
  const response = await client.send(command);
  return parseTextractResponse(response);
}
```

---

### 6.2 LLM for Data Extraction

**Recommendation: OpenAI GPT-4**

**Justification:**
- ✅ Best accuracy for structured extraction
- ✅ Strong reasoning for fee detection
- ✅ JSON mode for structured output
- ✅ Large context window (128k tokens)
- ✅ Function calling support

**Cost:** ~$0.03 per 1k input tokens, ~$0.06 per 1k output tokens

**Alternative: Anthropic Claude 3.5 Sonnet**
- Similar pricing and performance
- Larger context (200k tokens)
- Good for very long documents
- **Decision:** Use as fallback or A/B test

**Alternative: Open-source (Llama 3)**
- Free after hosting costs
- Requires GPU infrastructure
- Lower accuracy
- **Decision:** Consider after product-market fit

**Implementation:**
```typescript
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function extractBillData(ocrText: string) {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'system',
        content: 'Extract structured data from bills. Return valid JSON.'
      },
      {
        role: 'user',
        content: `Extract from this bill:\n\n${ocrText}`
      }
    ],
    temperature: 0.1,
    max_tokens: 2000
  });
  
  return JSON.parse(completion.choices[0].message.content);
}
```

---

## 7. Notification Stack

### 7.1 Push Notifications

**Recommendation: Firebase Cloud Messaging (FCM)**

**Justification:**
- ✅ Free for unlimited notifications
- ✅ Works on both iOS (via APNS) and Android
- ✅ Excellent reliability
- ✅ Built-in analytics
- ✅ Topic-based subscriptions
- ✅ React Native library available

**Setup:**
```typescript
import admin from 'firebase-admin';

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

async function sendPush(token: string, notification: any) {
  const message = {
    token,
    notification: {
      title: notification.title,
      body: notification.body
    },
    data: notification.data,
    apns: {
      payload: {
        aps: {
          sound: 'default',
          badge: 1
        }
      }
    },
    android: {
      priority: 'high',
      notification: {
        sound: 'default',
        channelId: 'pulseguard-alerts'
      }
    }
  };
  
  return await admin.messaging().send(message);
}
```

---

### 7.2 SMS Notifications

**Recommendation: Twilio**

**Justification:**
- ✅ Most reliable SMS provider
- ✅ Global coverage
- ✅ Excellent deliverability
- ✅ Good developer experience
- ✅ Programmable messaging

**Cost:** ~$0.0075 per SMS (US)

**Alternative: AWS SNS**
- Cheaper (~$0.00645 per SMS)
- Less reliable delivery
- **Decision:** Use Twilio for better UX

**Implementation:**
```typescript
import twilio from 'twilio';

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

async function sendSMS(to: string, message: string) {
  return await client.messages.create({
    to,
    from: process.env.TWILIO_PHONE_NUMBER,
    body: message
  });
}
```

---

### 7.3 Email

**Recommendation: SendGrid**

**Justification:**
- ✅ Excellent deliverability
- ✅ Template management
- ✅ Analytics and tracking
- ✅ 100 emails/day free tier
- ✅ Easy dynamic templates

**Cost:** Free tier → $19.95/mo for 50k emails

**Alternative: AWS SES**
- Much cheaper ($0.10 per 1,000 emails)
- More setup required
- Lower deliverability initially (reputation building)
- **Decision:** Start with SendGrid, migrate to SES at scale

**Template Example:**
```html
<html>
  <body>
    <h2>{{monitorName}} Changed!</h2>
    <p>Hi {{firstName}},</p>
    <p>Your monitor detected a change:</p>
    <table>
      <tr><td><strong>Before:</strong></td><td>{{before}}</td></tr>
      <tr><td><strong>After:</strong></td><td>{{after}}</td></tr>
      <tr><td><strong>URL:</strong></td><td><a href="{{url}}">View Page</a></td></tr>
    </table>
    <a href="{{deepLink}}" class="button">View in App</a>
  </body>
</html>
```

---

## 8. Payment Processing

**Recommendation: Stripe**

**Justification:**
- ✅ Industry standard
- ✅ Excellent developer experience
- ✅ Built-in subscription management
- ✅ Supports multiple currencies
- ✅ Strong fraud protection
- ✅ Customer portal out-of-the-box
- ✅ Webhooks for automation

**Cost:** 2.9% + $0.30 per transaction

**Implementation:**
```typescript
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Create subscription
async function createSubscription(customerId: string, priceId: string) {
  const subscription = await stripe.subscriptions.create({
    customer: customerId,
    items: [{ price: priceId }],
    payment_behavior: 'default_incomplete',
    expand: ['latest_invoice.payment_intent']
  });
  
  return subscription;
}

// Webhook handler
async function handleWebhook(event: Stripe.Event) {
  switch (event.type) {
    case 'customer.subscription.created':
      await upgradeUser(event.data.object);
      break;
    case 'customer.subscription.deleted':
      await downgradeUser(event.data.object);
      break;
    case 'invoice.payment_failed':
      await notifyPaymentFailure(event.data.object);
      break;
  }
}
```

---

## 9. Authentication

**Recommendation: JWT + Refresh Tokens (custom implementation)**

**Justification:**
- ✅ Full control over auth flow
- ✅ No vendor lock-in
- ✅ No extra costs
- ✅ Perfect for our needs (not complex auth requirements)

**Alternative: Auth0**
- ✅ Social logins out-of-the-box
- ✅ MFA built-in
- ❌ Expensive at scale ($240/mo for 1,000 MAU)
- ❌ Not necessary for MVP

**Alternative: Supabase Auth**
- ✅ Free tier generous
- ✅ Easy integration if using Supabase
- ✅ Social logins included
- **Decision:** Consider if using Supabase for database

**Implementation:**
```typescript
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

// Generate tokens
function generateTokens(userId: string) {
  const accessToken = jwt.sign(
    { userId, type: 'access' },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );
  
  const refreshToken = jwt.sign(
    { userId, type: 'refresh' },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  );
  
  return { accessToken, refreshToken };
}

// Middleware
async function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.userId);
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}
```

---

## 10. Bank Integration

**Recommendation: Plaid (optional, Phase 2)**

**Justification:**
- ✅ Industry standard for bank connections
- ✅ Supports 12,000+ institutions
- ✅ Secure OAuth flow
- ✅ Transaction data access
- ✅ Good developer documentation

**Cost:** $0.10 - $0.50 per item per month (depending on tier)

**Alternative: Teller**
- Similar functionality
- More developer-friendly
- Slightly cheaper

**Decision:** Start without bank integration (upload CSV), add in Phase 2

---

## 11. Infrastructure & DevOps

### 11.1 Hosting

**Recommendation: AWS**

**Services Used:**
- **EC2/ECS:** Application servers
- **RDS:** PostgreSQL hosting
- **ElastiCache:** Redis hosting
- **S3:** Object storage
- **CloudFront:** CDN
- **Route53:** DNS
- **SES:** Email (future migration from SendGrid)
- **Textract:** OCR
- **Secrets Manager:** Environment variables

**Alternative: DigitalOcean**
- ✅ Simpler interface
- ✅ Cheaper for small scale
- ❌ Less services available
- ❌ Harder to scale globally
- **Decision:** Use for non-production environments

**Container Orchestration:** Kubernetes (EKS) or Docker Swarm

For MVP: **Docker Compose** on single VPS is sufficient

---

### 11.2 CI/CD

**Recommendation: GitHub Actions**

**Justification:**
- ✅ Free for public repos, cheap for private
- ✅ Integrated with GitHub
- ✅ YAML configuration
- ✅ Large action marketplace
- ✅ Good performance

**Alternative: GitLab CI**
- Similar features
- Better if using GitLab

**Pipeline Stages:**
1. Lint & Format
2. Unit Tests
3. Integration Tests
4. Build Docker Images
5. Push to Registry
6. Deploy to Staging
7. E2E Tests
8. Deploy to Production

---

### 11.3 Monitoring & Observability

**Application Monitoring: Sentry**
- Error tracking
- Performance monitoring
- User feedback
- Free tier: 5,000 errors/month

**Infrastructure Monitoring: Prometheus + Grafana**
- Custom metrics
- Alerting
- Self-hosted (cost-effective)

**Logging: Fluentd → Elasticsearch → Kibana (ELK Stack)**
- Centralized logging
- Log search and analysis
- Self-hosted

**Alternative: DataDog**
- All-in-one solution
- Expensive at scale ($15/host/month minimum)
- **Decision:** Use ELK for cost savings

**Uptime Monitoring: UptimeRobot**
- Free tier: 50 monitors
- HTTP, ping, port monitoring
- Email/SMS alerts

---

### 11.4 Analytics

**Recommendation: PostHog**

**Justification:**
- ✅ Open-source
- ✅ Self-hosted or cloud
- ✅ Product analytics + feature flags + A/B testing
- ✅ Session recording
- ✅ GDPR compliant (self-hosted)
- ✅ Free tier: 1M events/month

**Alternative: Mixpanel**
- More mature
- Better UI
- Expensive ($20+ per month)

**Alternative: Google Analytics 4**
- Free
- Privacy concerns
- Not product-focused

---

## 12. Development Tools

### 12.1 Version Control

- **Git** + **GitHub**
- **Branch Strategy:** Git Flow
  - `main`: production
  - `develop`: integration branch
  - `feature/*`: feature branches
  - `hotfix/*`: urgent fixes

### 12.2 Code Quality

**Linting:**
- **ESLint** (JavaScript/TypeScript)
- **Pylint** (Python AI service)

**Formatting:**
- **Prettier** (opinionated formatter)
- **Configuration:** `.prettierrc`

**Pre-commit Hooks:**
- **Husky** + **lint-staged**
- Run linting before commit

### 12.3 Testing

**Unit Testing:**
- **Jest** (Node.js)
- **React Testing Library** (React components)

**Integration Testing:**
- **Supertest** (API testing)

**E2E Testing:**
- **Playwright Test** (web app)
- **Detox** (React Native)

**Coverage Target:** >80%

### 12.4 Documentation

**API Documentation:**
- **Swagger/OpenAPI** 3.0
- Auto-generated from code annotations

**Code Documentation:**
- **JSDoc** comments
- **TypeDoc** for TypeScript

**Internal Wiki:**
- **Notion** or **GitBook**

---

## 13. Cost Estimation (Monthly)

### MVP Phase (1,000 active users, 5,000 monitors)

| Service | Cost |
|---------|------|
| AWS EC2 (3x t3.medium) | $90 |
| AWS RDS (PostgreSQL, db.t3.medium) | $65 |
| AWS ElastiCache (Redis, cache.t3.micro) | $15 |
| AWS S3 + CloudFront | $20 |
| OpenAI API (5,000 bills/month) | $150 |
| AWS Textract (5,000 pages) | $75 |
| Bright Data Proxies (100GB) | $50 |
| Twilio SMS (1,000 SMS) | $7.50 |
| SendGrid (20k emails) | $20 |
| Stripe fees (50 paid users, $10 avg) | $17 |
| Sentry | Free tier |
| Domain + SSL | $2 |
| **Total** | **~$511/month** |

### Scale Phase (10,000 active users, 50,000 monitors)

| Service | Cost |
|---------|------|
| AWS EKS Cluster | $200 |
| AWS EC2 (10x c5.xlarge workers) | $1,200 |
| AWS RDS (db.r5.xlarge) | $400 |
| AWS ElastiCache (cache.r5.large) | $120 |
| AWS S3 + CloudFront | $200 |
| OpenAI API (50,000 bills) | $1,500 |
| AWS Textract | $750 |
| Bright Data Proxies (1TB) | $500 |
| Twilio SMS (10,000 SMS) | $75 |
| SendGrid (200k emails) | $90 |
| Stripe fees (800 paid users, $12 avg) | $310 |
| Sentry (Team plan) | $26 |
| DataDog (optional) | $300 |
| **Total** | **~$5,671/month** |

**Revenue at Scale:** 800 paid users × $12 = $9,600/month  
**Gross Margin:** ~41%

---

## 14. Technology Decision Matrix

| Category | Choice | Runner-up | Rationale |
|----------|--------|-----------|-----------|
| Mobile | React Native | Flutter | JavaScript ecosystem, faster hiring |
| Backend | Node.js + TypeScript | Python FastAPI | I/O performance, full-stack JS |
| Database | PostgreSQL | MongoDB | ACID compliance, JSONB flexibility |
| Cache/Queue | Redis | RabbitMQ | Speed, simplicity, Bull integration |
| Scraping | Playwright | Puppeteer | Better SPA support, auto-waiting |
| OCR | AWS Textract | Google Vision | Best accuracy for financial docs |
| LLM | OpenAI GPT-4 | Claude 3.5 | Proven accuracy for extraction |
| Push Notif | FCM | OneSignal | Free, reliable, official SDK |
| SMS | Twilio | AWS SNS | Deliverability > cost |
| Email | SendGrid | AWS SES | Ease of use initially |
| Payments | Stripe | Paddle | Industry standard, best DX |
| Auth | Custom JWT | Auth0 | Cost savings, simple requirements |
| Hosting | AWS | DigitalOcean | Scalability, service breadth |
| CI/CD | GitHub Actions | GitLab CI | Integration with GitHub |
| Monitoring | Sentry + Prometheus | DataDog | Cost-effective, flexible |

---

## 15. Technology Roadmap

### Month 1-3 (MVP)
- ✅ Stick to recommended core stack
- ✅ Avoid premature optimization
- ✅ Use managed services (RDS, ElastiCache)
- ✅ Single VPS deployment acceptable
- ✅ Manual scaling OK

### Month 3-6 (Growth)
- → Migrate to Kubernetes
- → Add horizontal pod autoscaling
- → Implement comprehensive monitoring
- → Optimize proxy usage
- → Consider Claude as GPT-4 alternative

### Month 6-12 (Scale)
- → Global CDN and multi-region deployment
- → Custom ML models for extraction
- → Migrate email to AWS SES
- → Build proprietary proxy network
- → Consider Go rewrite for workers

---

This completes the technology stack recommendations. All choices are production-ready, cost-effective for a startup, and scalable to millions of users.

