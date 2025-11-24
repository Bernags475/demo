# System Architecture

## PulseGuard - Technical Architecture Document

**Version:** 1.0  
**Date:** November 24, 2025

---

## 1. System Overview

PulseGuard is built as a modern, scalable, event-driven microservices architecture optimized for high-frequency monitoring tasks, real-time notifications, and AI-powered document processing.

### Architecture Principles

1. **Scalability:** Horizontally scalable worker pools for monitoring
2. **Reliability:** Fault-tolerant with automatic retries and fallbacks
3. **Performance:** Sub-30-second notification latency
4. **Security:** End-to-end encryption for sensitive data
5. **Observability:** Comprehensive logging and monitoring
6. **Cost-Efficiency:** Smart resource allocation and caching

---

## 2. High-Level System Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER                               │
├─────────────────────────────────────────────────────────────────────┤
│  Mobile App (React Native)  │  Web App (React)  │  Browser Extension │
│  - iOS / Android            │  - Dashboard       │  - Element Selector │
│  - Push Notifications       │  - Analytics       │  - Local Monitoring │
└──────────────────┬──────────────────────────────────────────────────┘
                   │
                   │ HTTPS / WSS
                   │
┌──────────────────▼──────────────────────────────────────────────────┐
│                         API GATEWAY LAYER                            │
├─────────────────────────────────────────────────────────────────────┤
│  NGINX / Kong API Gateway                                            │
│  - Rate Limiting                                                     │
│  - Authentication (JWT Validation)                                   │
│  - Request Routing                                                   │
│  - SSL Termination                                                   │
│  - DDoS Protection (Cloudflare)                                      │
└──────────────────┬──────────────────────────────────────────────────┘
                   │
    ┌──────────────┼──────────────┬──────────────┐
    │              │              │              │
    ▼              ▼              ▼              ▼
┌─────────┐  ┌─────────┐  ┌─────────┐  ┌──────────────┐
│  Auth   │  │Monitor  │  │  Bill   │  │Subscription  │
│ Service │  │Service  │  │Analysis │  │   Service    │
│         │  │         │  │Service  │  │              │
└────┬────┘  └────┬────┘  └────┬────┘  └──────┬───────┘
     │            │            │              │
     │            │            │              │
┌────▼────────────▼────────────▼──────────────▼────────┐
│              MESSAGE QUEUE (Redis + Bull)             │
│  - Monitor Jobs                                       │
│  - Notification Jobs                                  │
│  - Document Processing Jobs                           │
│  - Subscription Detection Jobs                        │
└───────────────────────┬───────────────────────────────┘
                        │
         ┌──────────────┼──────────────┐
         │              │              │
         ▼              ▼              ▼
┌──────────────┐ ┌─────────────┐ ┌────────────────┐
│  Monitoring  │ │Notification │ │   AI/OCR       │
│   Workers    │ │   Workers   │ │   Workers      │
│  (Cluster)   │ │  (Cluster)  │ │  (Cluster)     │
└──────┬───────┘ └──────┬──────┘ └────────┬───────┘
       │                │                  │
       │                │                  │
       ▼                ▼                  ▼
┌───────────┐    ┌────────────┐    ┌────────────┐
│  Proxy    │    │ Push/SMS/  │    │   OpenAI   │
│  Pool     │    │   Email    │    │  Textract  │
│  Manager  │    │  Services  │    │  Services  │
└───────────┘    └────────────┘    └────────────┘
       │                │                  │
       └────────────────┼──────────────────┘
                        │
┌───────────────────────▼───────────────────────────────┐
│                  DATA LAYER                           │
├───────────────────────────────────────────────────────┤
│  PostgreSQL (Primary)      TimescaleDB (Time-Series)  │
│  - Users, Monitors         - Monitor Logs             │
│  - Subscriptions           - Change History           │
│  - Bills, Documents        - Analytics Events         │
│                                                        │
│  Redis (Cache & Queue)     S3 (Object Storage)        │
│  - Session Storage         - Uploaded Documents       │
│  - Rate Limit Counters     - Screenshots              │
│  - Job Queues              - Backups                  │
└────────────────────────────────────────────────────────┘
```

---

## 3. Microservices Architecture

### 3.1 Auth Service

**Responsibility:** User authentication, authorization, and session management

**Tech Stack:**
- Node.js + Express
- JWT + Refresh Tokens
- bcrypt for password hashing
- Redis for token storage

**Key Endpoints:**
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `POST /auth/verify-email`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`
- `GET /auth/me`

**Database Tables:**
- `users` - User accounts
- `refresh_tokens` - Active refresh tokens
- `email_verifications` - Pending email verifications
- `password_resets` - Password reset tokens

**Security Features:**
- Rate limiting (5 failed login attempts → 15min lockout)
- Email verification required
- Password strength validation (min 8 chars, uppercase, number, symbol)
- JWT expiry: 15 minutes (access), 7 days (refresh)
- Device fingerprinting for suspicious login detection

---

### 3.2 Monitor Service

**Responsibility:** CRUD operations for monitors, scheduling, and configuration

**Tech Stack:**
- Node.js + Express
- Bull (Redis-based job queue)
- PostgreSQL for persistence

**Key Endpoints:**
- `POST /monitors` - Create monitor
- `GET /monitors` - List user's monitors
- `GET /monitors/:id` - Get monitor details
- `PATCH /monitors/:id` - Update monitor
- `DELETE /monitors/:id` - Delete monitor
- `POST /monitors/:id/pause` - Pause monitoring
- `POST /monitors/:id/resume` - Resume monitoring
- `POST /monitors/:id/test` - Test monitor immediately
- `GET /monitors/:id/history` - Get change history
- `GET /monitors/:id/logs` - Get execution logs

**Job Scheduling:**
- Uses Bull to create recurring jobs
- Schedules stored in Redis
- Distributed across worker cluster
- Priority queue (paid users get priority)

**Monitor Types Supported:**
1. CSS Selector monitoring
2. XPath monitoring
3. Text pattern (regex) monitoring
4. Screenshot region monitoring
5. API endpoint monitoring
6. Multi-element monitoring

---

### 3.3 Monitoring Workers (Scraping Engine)

**Responsibility:** Execute monitor jobs, detect changes, trigger notifications

**Tech Stack:**
- Node.js + Puppeteer/Playwright
- Cluster mode (multiple workers)
- Proxy rotation library (Bright Data / Oxylabs SDK)

**Architecture:**

```
Worker Pool (Auto-scaling)
├── Worker 1 → Browser Instance Pool (5 browsers)
├── Worker 2 → Browser Instance Pool (5 browsers)
├── Worker 3 → Browser Instance Pool (5 browsers)
└── Worker N → Browser Instance Pool (5 browsers)

Each Worker:
1. Pull job from queue (Bull)
2. Load monitor configuration
3. Select proxy from pool
4. Launch browser (or reuse from pool)
5. Navigate to URL
6. Execute monitoring logic
7. Compare with previous state
8. Detect changes
9. Enqueue notification job (if changed)
10. Update monitor status
11. Log results
12. Return browser to pool
```

**Browser Pool Management:**
- Pre-warmed browser instances
- Maximum 5 concurrent pages per browser
- Browser restart every 50 pages (memory management)
- Stealth mode enabled (evade detection)

**Proxy Rotation Strategy:**

```javascript
ProxyManager {
  pools: {
    datacenter: [...],    // Fast, cheap, easily blocked
    residential: [...],   // Slower, expensive, rarely blocked
    mobile: [...]         // Very slow, very expensive, never blocked
  },
  
  selectProxy(domain, monitorId) {
    // Check domain's block history
    if (isHighRisk(domain)) {
      return residential or mobile proxy
    }
    
    // Check monitor's failure history
    if (hasRecentFailures(monitorId)) {
      return higher quality proxy
    }
    
    return datacenter proxy (default)
  }
}
```

**Change Detection Algorithm:**

```
1. Fetch current element state
2. Load previous state from database
3. Compare based on monitor type:
   - Text: Exact match or similarity threshold
   - Attribute: Direct comparison
   - Screenshot: Pixel diff percentage
   - DOM Hash: Hash comparison
4. Apply user-defined filters (ignore whitespace, case, etc.)
5. If changed:
   a. Store new state
   b. Create change event
   c. Enqueue notification
6. If error:
   a. Increment retry counter
   b. Schedule retry with backoff
   c. Alert if exceeds threshold
```

**Error Handling:**
- Retry logic: 3 attempts with exponential backoff
- CAPTCHA detection → enqueue for manual solving or 2Captcha
- 403/429 errors → rotate proxy, increase interval
- Timeout (30s default) → retry with datacenter proxy
- DNS errors → skip this cycle, alert if persistent

**Performance Optimizations:**
- Browser instance reuse
- Connection pooling
- Request interception (block images, ads for faster loads)
- Conditional resource loading
- Intelligent scrolling (lazy load trigger)

---

### 3.4 Notification Service

**Responsibility:** Multi-channel notification delivery

**Tech Stack:**
- Node.js + Express
- Bull for job queue
- Firebase Cloud Messaging (FCM)
- Apple Push Notification Service (APNS)
- Twilio (SMS)
- SendGrid (Email)

**Key Endpoints:**
- `POST /notifications/send` - Trigger notification (internal)
- `GET /notifications` - Get user notification history
- `PATCH /notifications/:id/read` - Mark as read
- `POST /notifications/test` - Test notification delivery

**Notification Flow:**

```
1. Monitoring Worker detects change
   ↓
2. Creates notification job in queue
   {
     userId: "uuid",
     monitorId: "uuid",
     type: "element_changed",
     data: {
       before: "...",
       after: "...",
       url: "...",
       timestamp: "..."
     },
     channels: ["push", "email", "sms"]
   }
   ↓
3. Notification Worker processes job
   ↓
4. Check user preferences
   - Is channel enabled?
   - Is user in quiet hours?
   - Is notification priority high enough?
   ↓
5. Parallel dispatch to channels
   ├── Push: FCM/APNS
   ├── Email: SendGrid with template
   └── SMS: Twilio (premium only)
   ↓
6. Store notification record
   ↓
7. Update delivery status
```

**Notification Templates:**

```javascript
{
  element_changed: {
    push: {
      title: "🔔 {monitorName} changed!",
      body: "From: {before} → To: {after}",
      data: { monitorId, deepLink }
    },
    email: {
      subject: "Monitor Alert: {monitorName}",
      template: "monitor_change",
      variables: { before, after, url, timestamp }
    },
    sms: {
      message: "PulseGuard: {monitorName} changed. {url}"
    }
  },
  
  subscription_renewal: {
    push: {
      title: "💰 {subscriptionName} renews in {days} days",
      body: "{amount} will be charged on {date}",
      data: { subscriptionId, deepLink }
    },
    // ... email and SMS templates
  }
}
```

**Delivery Guarantees:**
- At-least-once delivery (job retries)
- Idempotency keys prevent duplicates
- Failed deliveries logged for manual review
- SLA: 95% delivered within 30 seconds

---

### 3.5 Bill Analysis Service

**Responsibility:** Document upload, OCR, AI extraction, and market comparison

**Tech Stack:**
- Python + FastAPI
- AWS Textract (OCR)
- OpenAI GPT-4 (extraction)
- Anthropic Claude (alternative)
- PostgreSQL for storage
- S3 for document storage

**Key Endpoints:**
- `POST /bills/upload` - Upload document(s)
- `GET /bills` - List user's bills
- `GET /bills/:id` - Get bill details
- `POST /bills/:id/reanalyze` - Re-run AI extraction
- `GET /bills/:id/comparison` - Get market comparison
- `GET /bills/:id/negotiation` - Generate negotiation script
- `DELETE /bills/:id` - Delete bill

**Document Processing Pipeline:**

```
1. Upload
   ├── Validate file type (PDF, JPG, PNG, HEIC)
   ├── Virus scan (ClamAV)
   ├── Size check (max 10MB)
   └── Store in S3 (encrypted)
   
2. OCR Phase
   ├── If PDF with text layer → Extract text directly
   ├── If PDF without text or image → AWS Textract
   ├── Store raw OCR output
   └── Calculate confidence score
   
3. Pre-processing
   ├── Text cleaning (remove headers/footers)
   ├── Table detection and extraction
   ├── Line item separation
   └── Structure identification
   
4. AI Extraction
   ├── Send to OpenAI GPT-4 with structured prompt
   ├── Request JSON schema output:
   │   {
   │     "provider": string,
   │     "accountNumber": string,
   │     "billDate": date,
   │     "dueDate": date,
   │     "totalAmount": number,
   │     "currency": string,
   │     "lineItems": [
   │       {
   │         "description": string,
   │         "amount": number,
   │         "category": string
   │       }
   │     ],
   │     "fees": [...],
   │     "subscriptionDetails": {
   │       "planName": string,
   │       "recurring": boolean,
   │       "renewalDate": date,
   │       "renewalAmount": number
   │     }
   │   }
   ├── Validation & sanitization
   └── Confidence scoring
   
5. Market Comparison
   ├── Query market data API (custom aggregator)
   ├── Compare by:
   │   - Service category
   │   - Plan type
   │   - Geographic region
   │   - Usage tier
   ├── Calculate percentile ranking
   └── Find cheaper alternatives
   
6. Store Results
   ├── Save to PostgreSQL
   ├── Link to user account
   ├── Trigger subscription auto-detect
   └── Generate notification if overpaying detected
```

**AI Extraction Prompt Template:**

```
You are a financial document analyst. Extract structured data from this bill/invoice.

Document text:
{ocr_text}

Extract the following information in JSON format:
- Provider name and contact info
- Account/customer number
- Bill date and due date
- All charges with descriptions and amounts
- Any fees (late fees, service fees, etc.)
- Subscription details if applicable (plan name, renewal terms)
- Price increases mentioned
- Promotional pricing and expiration dates
- Hidden charges in fine print

Important:
- Use null for missing data
- Provide confidence score (0-1) for each field
- Flag any suspicious or unusual charges
- Identify if this is a subscription service

Return valid JSON only.
```

**Market Data Sources:**
- Web scraping of provider pricing pages (cached)
- User-submitted pricing data (anonymized)
- Public datasets and APIs
- Affiliate partner feeds
- Manual research team input

---

### 3.6 Subscription Service

**Responsibility:** Track subscriptions, detect from various sources, manage renewals

**Tech Stack:**
- Node.js + Express
- PostgreSQL for storage
- Bull for periodic jobs
- Plaid SDK (optional bank integration)

**Key Endpoints:**
- `GET /subscriptions` - List all subscriptions
- `POST /subscriptions` - Manually add subscription
- `PATCH /subscriptions/:id` - Update subscription
- `DELETE /subscriptions/:id` - Remove subscription
- `GET /subscriptions/analytics` - Cost analysis
- `POST /subscriptions/:id/cancel-request` - Get cancellation help
- `GET /subscriptions/alternatives/:id` - Find cheaper options

**Auto-Detection Sources:**

**1. Bill Upload Detection**
```
When bill is analyzed:
1. Check if `subscriptionDetails.recurring == true`
2. Create or update subscription record
3. Link bill to subscription
4. Update renewal date if more recent
```

**2. Email Forwarding**
```
User gets unique email: user-uuid@receipts.pulseguard.app

Incoming email processing:
1. Parse headers (from, subject, date)
2. Extract body and attachments
3. Identify as receipt, invoice, or renewal notice
4. Use LLM to extract:
   - Service name
   - Amount
   - Charge date
   - Next renewal date
5. Create subscription or update existing
6. Store email for history
```

**3. Bank Transaction Integration (via Plaid)**
```
Periodic job (daily):
1. Fetch transactions from last 7 days
2. Identify recurring patterns:
   - Same merchant name
   - Similar amount
   - Regular interval (weekly/monthly/yearly)
3. Cross-reference with subscription database
4. Suggest new subscriptions for user confirmation
5. Update amounts if changed
```

**Renewal Alert System:**

```javascript
// Runs daily at 6am user local time
async function checkRenewals() {
  const subscriptions = await getSubscriptionsWithUpcomingRenewals();
  
  for (const sub of subscriptions) {
    const daysUntil = daysBetween(today, sub.renewalDate);
    
    // Alert schedule
    if (daysUntil === 7) {
      sendNotification(sub, "renewal_7_days");
    }
    if (daysUntil === 3) {
      sendNotification(sub, "renewal_3_days");
    }
    if (daysUntil === 1) {
      sendNotification(sub, "renewal_tomorrow");
    }
    
    // Post-renewal tracking
    if (daysUntil === -1) {
      checkIfCharged(sub);
    }
  }
}
```

**Alternative Recommendation Engine:**

```
1. Identify subscription category
2. Query alternatives database
3. Score alternatives by:
   - Price savings
   - Feature similarity
   - User ratings
   - Switching difficulty
4. Rank by composite score
5. Return top 5 with comparison table
```

---

## 4. Database Schemas

### 4.1 PostgreSQL Schema

**Users Table**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  email_verified BOOLEAN DEFAULT FALSE,
  phone_number VARCHAR(20),
  phone_verified BOOLEAN DEFAULT FALSE,
  timezone VARCHAR(50) DEFAULT 'UTC',
  language VARCHAR(10) DEFAULT 'en',
  subscription_tier VARCHAR(20) DEFAULT 'free',
  subscription_status VARCHAR(20) DEFAULT 'active',
  subscription_start_date TIMESTAMP,
  subscription_end_date TIMESTAMP,
  stripe_customer_id VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_login_at TIMESTAMP,
  deleted_at TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_stripe_customer ON users(stripe_customer_id);
```

**Monitors Table**
```sql
CREATE TABLE monitors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  url TEXT NOT NULL,
  selector_type VARCHAR(20) NOT NULL, -- 'css', 'xpath', 'text', 'screenshot', 'api'
  selector_value TEXT NOT NULL,
  check_interval INTEGER NOT NULL, -- seconds
  status VARCHAR(20) DEFAULT 'active', -- 'active', 'paused', 'error'
  last_checked_at TIMESTAMP,
  last_changed_at TIMESTAMP,
  last_value TEXT,
  error_count INTEGER DEFAULT 0,
  success_count INTEGER DEFAULT 0,
  notification_channels JSONB DEFAULT '["push", "email"]',
  
  -- Advanced settings
  requires_auth BOOLEAN DEFAULT FALSE,
  auth_credentials BYTEA, -- encrypted
  use_proxy BOOLEAN DEFAULT TRUE,
  proxy_type VARCHAR(20), -- 'datacenter', 'residential', 'mobile'
  wait_for_selector VARCHAR(255),
  wait_for_timeout INTEGER DEFAULT 30000,
  javascript_enabled BOOLEAN DEFAULT TRUE,
  screenshot_region JSONB, -- {x, y, width, height}
  comparison_mode VARCHAR(20) DEFAULT 'exact', -- 'exact', 'contains', 'regex', 'visual'
  ignore_case BOOLEAN DEFAULT FALSE,
  ignore_whitespace BOOLEAN DEFAULT FALSE,
  custom_headers JSONB,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  deleted_at TIMESTAMP
);

CREATE INDEX idx_monitors_user_id ON monitors(user_id);
CREATE INDEX idx_monitors_status ON monitors(status);
CREATE INDEX idx_monitors_next_check ON monitors(last_checked_at, check_interval);
```

**Monitor Logs Table (TimescaleDB hypertable)**
```sql
CREATE TABLE monitor_logs (
  id BIGSERIAL,
  monitor_id UUID NOT NULL REFERENCES monitors(id) ON DELETE CASCADE,
  timestamp TIMESTAMP NOT NULL DEFAULT NOW(),
  status VARCHAR(20) NOT NULL, -- 'success', 'error', 'changed'
  execution_time_ms INTEGER,
  value_before TEXT,
  value_after TEXT,
  changed BOOLEAN DEFAULT FALSE,
  error_message TEXT,
  proxy_used VARCHAR(100),
  response_code INTEGER,
  screenshot_url TEXT,
  PRIMARY KEY (timestamp, id)
);

-- Convert to TimescaleDB hypertable for efficient time-series queries
SELECT create_hypertable('monitor_logs', 'timestamp');

CREATE INDEX idx_monitor_logs_monitor_id ON monitor_logs(monitor_id, timestamp DESC);
CREATE INDEX idx_monitor_logs_changed ON monitor_logs(monitor_id, changed, timestamp DESC);
```

**Notifications Table**
```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  monitor_id UUID REFERENCES monitors(id) ON DELETE CASCADE,
  subscription_id UUID REFERENCES subscriptions(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  data JSONB,
  channels JSONB NOT NULL, -- ['push', 'email', 'sms']
  delivery_status JSONB DEFAULT '{}', -- {push: 'sent', email: 'delivered', sms: 'failed'}
  read_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id, created_at DESC);
CREATE INDEX idx_notifications_unread ON notifications(user_id, read_at) WHERE read_at IS NULL;
```

**Bills Table**
```sql
CREATE TABLE bills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL,
  file_url TEXT NOT NULL, -- S3 URL
  file_type VARCHAR(20) NOT NULL, -- 'pdf', 'jpg', 'png'
  file_size_bytes INTEGER NOT NULL,
  upload_date TIMESTAMP DEFAULT NOW(),
  
  -- OCR data
  ocr_text TEXT,
  ocr_confidence DECIMAL(5,4), -- 0.0 to 1.0
  ocr_status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'processing', 'completed', 'failed'
  
  -- Extracted data
  provider_name VARCHAR(255),
  account_number VARCHAR(100),
  bill_date DATE,
  due_date DATE,
  total_amount DECIMAL(10,2),
  currency VARCHAR(3) DEFAULT 'USD',
  line_items JSONB,
  fees JSONB,
  
  -- AI analysis
  ai_extraction_status VARCHAR(20) DEFAULT 'pending',
  ai_confidence DECIMAL(5,4),
  ai_raw_response JSONB,
  
  -- Market comparison
  market_percentile INTEGER, -- 1-100
  estimated_overpayment DECIMAL(10,2),
  cheaper_alternatives JSONB,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  deleted_at TIMESTAMP
);

CREATE INDEX idx_bills_user_id ON bills(user_id, bill_date DESC);
CREATE INDEX idx_bills_provider ON bills(provider_name);
```

**Subscriptions Table**
```sql
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  provider VARCHAR(255),
  category VARCHAR(50), -- 'streaming', 'software', 'utilities', 'insurance', etc.
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  billing_frequency VARCHAR(20) NOT NULL, -- 'monthly', 'yearly', 'quarterly'
  start_date DATE NOT NULL,
  next_renewal_date DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'active', -- 'active', 'paused', 'cancelled'
  
  -- Detection metadata
  detection_source VARCHAR(50), -- 'manual', 'bill', 'email', 'bank_transaction'
  linked_bill_id UUID REFERENCES bills(id),
  confidence_score DECIMAL(5,4), -- for auto-detected
  
  -- Alerts
  renewal_alert_7_days BOOLEAN DEFAULT TRUE,
  renewal_alert_3_days BOOLEAN DEFAULT TRUE,
  renewal_alert_1_day BOOLEAN DEFAULT TRUE,
  last_alerted_at TIMESTAMP,
  
  -- Notes
  cancellation_difficulty VARCHAR(20), -- 'easy', 'medium', 'hard'
  cancellation_instructions TEXT,
  user_notes TEXT,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  deleted_at TIMESTAMP
);

CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_renewal_date ON subscriptions(next_renewal_date, status);
CREATE INDEX idx_subscriptions_status ON subscriptions(user_id, status);
```

**Refresh Tokens Table**
```sql
CREATE TABLE refresh_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash VARCHAR(255) NOT NULL UNIQUE,
  device_info JSONB, -- {deviceType, os, browser, ip}
  expires_at TIMESTAMP NOT NULL,
  revoked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id);
CREATE INDEX idx_refresh_tokens_token_hash ON refresh_tokens(token_hash);
```

**Market Data Table**
```sql
CREATE TABLE market_data (
  id SERIAL PRIMARY KEY,
  provider VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL,
  plan_name VARCHAR(255),
  price DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  billing_frequency VARCHAR(20) NOT NULL,
  region VARCHAR(10) DEFAULT 'US',
  features JSONB,
  last_updated TIMESTAMP DEFAULT NOW(),
  source VARCHAR(100), -- 'official_website', 'user_submitted', 'manual'
  
  UNIQUE(provider, plan_name, region, billing_frequency)
);

CREATE INDEX idx_market_data_category ON market_data(category, price);
CREATE INDEX idx_market_data_provider ON market_data(provider);
```

---

### 4.2 Redis Schema

**Cache Keys:**
```
user:{userId}:session                    # User session data, TTL: 15min
user:{userId}:preferences                # User preferences, TTL: 1hr
monitor:{monitorId}:last_value          # Last monitored value, TTL: based on interval
monitor:{monitorId}:lock                # Distributed lock, TTL: 2min
rate_limit:user:{userId}:monitors       # Monitor creation rate limit
rate_limit:ip:{ip}:api                  # API rate limit counter
notification:{userId}:digest            # Batched notifications, TTL: 1hr
proxy:{domain}:failures                 # Domain-specific proxy failures, TTL: 1hr
```

**Bull Queue Names:**
```
monitors:scheduled                       # Scheduled monitor checks
monitors:priority                        # Priority/paid user monitors
notifications:push                       # Push notifications
notifications:email                      # Email notifications
notifications:sms                        # SMS notifications
bills:ocr                               # OCR processing
bills:ai_extraction                     # AI extraction
subscriptions:detection                 # Subscription auto-detection
subscriptions:renewal_alerts            # Daily renewal check job
```

---

## 5. Monitoring Job Scheduler

### Architecture

```
┌─────────────────────────────────────────────────────┐
│              Scheduler Service                       │
│  (Separate process, runs continuously)               │
└───────────────────┬─────────────────────────────────┘
                    │
                    │ Every 10 seconds
                    ▼
        ┌───────────────────────┐
        │   Query Database      │
        │   for due monitors    │
        └───────────┬───────────┘
                    │
        SELECT * FROM monitors
        WHERE status = 'active'
        AND (
          last_checked_at IS NULL
          OR 
          last_checked_at + (check_interval * INTERVAL '1 second') <= NOW()
        )
        LIMIT 1000
                    │
                    ▼
        ┌───────────────────────┐
        │   Enqueue Jobs        │
        │   to Bull Queue       │
        └───────────┬───────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
   Priority Queue          Standard Queue
   (Paid users)           (Free users)
```

### Intelligent Scheduling

**Priority System:**
```javascript
function calculatePriority(monitor, user) {
  let priority = 0;
  
  // User tier
  if (user.tier === 'premium') priority += 100;
  if (user.tier === 'pro') priority += 50;
  
  // Monitor importance (user can star monitors)
  if (monitor.starred) priority += 25;
  
  // Recent changes (hot monitors get priority)
  const daysSinceLastChange = daysBetween(monitor.last_changed_at, now());
  if (daysSinceLastChange < 1) priority += 20;
  
  // Check interval (faster intervals = higher priority)
  if (monitor.check_interval < 60) priority += 30;
  else if (monitor.check_interval < 300) priority += 15;
  
  // Error rate (struggling monitors get lower priority)
  const errorRate = monitor.error_count / (monitor.success_count + monitor.error_count);
  if (errorRate > 0.5) priority -= 20;
  
  return priority;
}
```

**Dynamic Interval Adjustment:**
```javascript
// Automatically adjust check frequency based on change patterns
function adjustInterval(monitor) {
  const changes = getRecentChanges(monitor.id, days = 7);
  
  if (changes.length === 0) {
    // No changes in a week → slow down
    if (monitor.check_interval < 3600) {
      return Math.min(monitor.check_interval * 2, 3600);
    }
  }
  
  if (changes.length > 10) {
    // Frequent changes → speed up (if user tier allows)
    if (canUserHaveFasterInterval(monitor.user_id, monitor.check_interval / 2)) {
      return Math.max(monitor.check_interval / 2, userMinInterval);
    }
  }
  
  return monitor.check_interval;
}
```

---

## 6. Proxy Rotation System

### Proxy Pool Manager

```javascript
class ProxyPoolManager {
  constructor() {
    this.pools = {
      datacenter: new ProxyPool('datacenter', {
        provider: 'BrightData',
        count: 100,
        cost_per_gb: 0.5
      }),
      residential: new ProxyPool('residential', {
        provider: 'Oxylabs',
        count: 1000,
        cost_per_gb: 7.0
      }),
      mobile: new ProxyPool('mobile', {
        provider: 'Smartproxy',
        count: 500,
        cost_per_gb: 15.0
      })
    };
    
    this.domainRiskScores = new Map(); // domain → risk score (0-100)
    this.proxyHealthScores = new Map(); // proxy → health score (0-100)
  }
  
  async selectProxy(domain, monitorId) {
    const riskScore = await this.getDomainRiskScore(domain);
    const monitorFailures = await this.getMonitorRecentFailures(monitorId);
    
    // Decision tree
    if (riskScore > 80 || monitorFailures > 3) {
      return this.pools.mobile.getHealthyProxy();
    } else if (riskScore > 50 || monitorFailures > 1) {
      return this.pools.residential.getHealthyProxy();
    } else {
      return this.pools.datacenter.getHealthyProxy();
    }
  }
  
  async recordFailure(proxy, domain, errorType) {
    // Update proxy health score
    this.proxyHealthScores.set(proxy.id, 
      (this.proxyHealthScores.get(proxy.id) || 100) - 10
    );
    
    // Update domain risk score
    if (errorType === '403' || errorType === '429' || errorType === 'CAPTCHA') {
      this.domainRiskScores.set(domain,
        (this.domainRiskScores.get(domain) || 0) + 15
      );
    }
    
    // Retire unhealthy proxies
    if (this.proxyHealthScores.get(proxy.id) < 20) {
      await this.retireProxy(proxy);
    }
  }
  
  async recordSuccess(proxy, domain) {
    // Improve scores
    this.proxyHealthScores.set(proxy.id,
      Math.min((this.proxyHealthScores.get(proxy.id) || 100) + 2, 100)
    );
    
    this.domainRiskScores.set(domain,
      Math.max((this.domainRiskScores.get(domain) || 0) - 1, 0)
    );
  }
}
```

### CAPTCHA Handling

```javascript
async function handleCAPTCHA(page, monitor) {
  // Detect CAPTCHA presence
  const captchaDetected = await detectCAPTCHA(page);
  
  if (!captchaDetected) return true;
  
  // Strategy 1: Retry with better proxy
  if (monitor.retries < 2) {
    await closePage(page);
    const betterProxy = await proxyManager.selectProxy(monitor.url, monitor.id, forceUpgrade=true);
    return { retry: true, proxy: betterProxy };
  }
  
  // Strategy 2: Use CAPTCHA solving service
  if (monitor.user.tier === 'premium' || monitor.user.tier === 'pro') {
    const solved = await solve2Captcha(page);
    if (solved) return true;
  }
  
  // Strategy 3: Notify user to solve manually (browser extension flow)
  await notifyUser(monitor.user_id, {
    type: 'captcha_required',
    monitorId: monitor.id,
    url: monitor.url
  });
  
  return false;
}

async function detectCAPTCHA(page) {
  // Check for common CAPTCHA indicators
  const indicators = [
    'iframe[src*="recaptcha"]',
    'iframe[src*="hcaptcha"]',
    '.g-recaptcha',
    '#cf-challenge-running', // Cloudflare
    'div[id*="captcha"]'
  ];
  
  for (const selector of indicators) {
    if (await page.$(selector)) {
      return true;
    }
  }
  
  // Check page title for CAPTCHA keywords
  const title = await page.title();
  if (title.includes('Captcha') || title.includes('verify you are human')) {
    return true;
  }
  
  return false;
}
```

---

## 7. Notification System Architecture

### Multi-Channel Dispatcher

```javascript
class NotificationDispatcher {
  async dispatch(notification) {
    const { userId, channels, type, data } = notification;
    
    // Load user preferences
    const user = await User.findById(userId);
    const prefs = await getUserNotificationPreferences(userId);
    
    // Check quiet hours
    if (this.isQuietHours(user.timezone, prefs.quietHours)) {
      if (notification.priority !== 'critical') {
        await this.bufferForDigest(notification);
        return;
      }
    }
    
    // Dispatch in parallel to all enabled channels
    const promises = [];
    
    if (channels.includes('push') && prefs.push_enabled) {
      promises.push(this.sendPush(user, notification));
    }
    
    if (channels.includes('email') && prefs.email_enabled) {
      promises.push(this.sendEmail(user, notification));
    }
    
    if (channels.includes('sms') && prefs.sms_enabled && user.tier !== 'free') {
      promises.push(this.sendSMS(user, notification));
    }
    
    // Wait for all and record results
    const results = await Promise.allSettled(promises);
    await this.recordDeliveryStatus(notification.id, results);
  }
  
  async sendPush(user, notification) {
    const devices = await getUserDevices(user.id);
    const tokens = devices.map(d => d.pushToken);
    
    const message = {
      notification: {
        title: notification.title,
        body: notification.body,
      },
      data: {
        type: notification.type,
        ...notification.data,
        deepLink: this.generateDeepLink(notification)
      },
      tokens
    };
    
    // Send via FCM (Android) and APNS (iOS)
    const response = await firebaseAdmin.messaging().sendMulticast(message);
    
    // Handle invalid tokens
    if (response.failureCount > 0) {
      await this.cleanupInvalidTokens(devices, response.responses);
    }
    
    return response;
  }
  
  async sendEmail(user, notification) {
    const template = this.getEmailTemplate(notification.type);
    
    const email = {
      to: user.email,
      from: 'alerts@pulseguard.app',
      subject: notification.title,
      templateId: template.id,
      dynamicTemplateData: {
        firstName: user.first_name,
        ...notification.data
      }
    };
    
    return await sendgrid.send(email);
  }
  
  async sendSMS(user, notification) {
    const message = this.formatSMSMessage(notification);
    
    return await twilio.messages.create({
      to: user.phone_number,
      from: process.env.TWILIO_PHONE_NUMBER,
      body: message
    });
  }
}
```

---

## 8. Rate Limiting Strategy

### API Rate Limits

```javascript
const rateLimits = {
  free: {
    requests_per_hour: 100,
    monitors: 5,
    min_check_interval: 3600, // 1 hour
    bills_per_month: 10,
    api_access: false
  },
  
  pro: {
    requests_per_hour: 1000,
    monitors: 50,
    min_check_interval: 300, // 5 minutes
    bills_per_month: 100,
    sms_notifications: 50,
    api_access: true,
    api_requests_per_day: 1000
  },
  
  premium: {
    requests_per_hour: 5000,
    monitors: 200,
    min_check_interval: 10, // 10 seconds
    bills_per_month: 'unlimited',
    sms_notifications: 500,
    api_access: true,
    api_requests_per_day: 10000
  }
};

// Express middleware
function apiRateLimiter(req, res, next) {
  const userId = req.user.id;
  const tier = req.user.subscription_tier;
  const limit = rateLimits[tier].requests_per_hour;
  
  const key = `rate_limit:user:${userId}:api`;
  const count = await redis.incr(key);
  
  if (count === 1) {
    await redis.expire(key, 3600); // 1 hour
  }
  
  res.setHeader('X-RateLimit-Limit', limit);
  res.setHeader('X-RateLimit-Remaining', Math.max(0, limit - count));
  
  if (count > limit) {
    return res.status(429).json({
      error: 'Rate limit exceeded',
      retryAfter: await redis.ttl(key)
    });
  }
  
  next();
}
```

---

## 9. Error Handling & Logging

### Centralized Error Handler

```javascript
class ErrorHandler {
  async handle(error, context) {
    // Classify error
    const classification = this.classifyError(error);
    
    // Log to appropriate system
    await this.log(error, context, classification);
    
    // Alert if critical
    if (classification.severity === 'critical') {
      await this.alertOncall(error, context);
    }
    
    // Record metrics
    await this.recordMetric(classification);
    
    // Determine retry strategy
    return this.shouldRetry(error, context);
  }
  
  classifyError(error) {
    if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
      return { type: 'network', severity: 'medium', retryable: true };
    }
    
    if (error.status === 403 || error.status === 429) {
      return { type: 'blocked', severity: 'high', retryable: true };
    }
    
    if (error.message?.includes('CAPTCHA')) {
      return { type: 'captcha', severity: 'medium', retryable: true };
    }
    
    if (error.name === 'TimeoutError') {
      return { type: 'timeout', severity: 'low', retryable: true };
    }
    
    if (error.code === 'SELECTOR_NOT_FOUND') {
      return { type: 'selector_missing', severity: 'high', retryable: false };
    }
    
    return { type: 'unknown', severity: 'critical', retryable: false };
  }
  
  async log(error, context, classification) {
    const logEntry = {
      timestamp: new Date(),
      error: {
        name: error.name,
        message: error.message,
        stack: error.stack
      },
      context: {
        monitorId: context.monitorId,
        userId: context.userId,
        url: context.url,
        proxy: context.proxy
      },
      classification
    };
    
    // Log to structured logging system (e.g., ElasticSearch, DataDog)
    await logger.error(logEntry);
    
    // Store in database for user-facing error history
    if (context.monitorId) {
      await MonitorLog.create({
        monitor_id: context.monitorId,
        status: 'error',
        error_message: error.message,
        timestamp: new Date()
      });
    }
  }
}
```

### Logging Stack

```
Application Logs
    ↓
Winston/Pino Logger (Node.js)
    ↓
Fluentd (Log Aggregator)
    ↓
  ┌─┴─┐
  │   │
  ▼   ▼
Elasticsearch  ←→  Kibana (Visualization)
  ↓
Alerts → PagerDuty/Slack
```

---

## 10. Observability & Monitoring

### Metrics Collection

```javascript
// Prometheus metrics
const metrics = {
  monitorsExecuted: new promClient.Counter({
    name: 'monitors_executed_total',
    help: 'Total number of monitor executions',
    labelNames: ['status', 'tier']
  }),
  
  monitorDuration: new promClient.Histogram({
    name: 'monitor_execution_duration_seconds',
    help: 'Monitor execution duration',
    buckets: [0.1, 0.5, 1, 2, 5, 10, 30]
  }),
  
  notificationLatency: new promClient.Histogram({
    name: 'notification_latency_seconds',
    help: 'Time from change detection to notification delivery',
    buckets: [1, 5, 10, 30, 60, 120]
  }),
  
  proxyFailures: new promClient.Counter({
    name: 'proxy_failures_total',
    help: 'Total proxy failures',
    labelNames: ['proxy_type', 'error_type']
  }),
  
  aiExtractionAccuracy: new promClient.Gauge({
    name: 'ai_extraction_confidence',
    help: 'AI extraction confidence score',
    labelNames: ['document_type']
  })
};
```

### Health Check Endpoints

```javascript
app.get('/health', async (req, res) => {
  const checks = await Promise.all([
    checkDatabase(),
    checkRedis(),
    checkS3(),
    checkExternalAPIs()
  ]);
  
  const healthy = checks.every(c => c.status === 'healthy');
  
  res.status(healthy ? 200 : 503).json({
    status: healthy ? 'healthy' : 'degraded',
    checks,
    timestamp: new Date()
  });
});

async function checkDatabase() {
  try {
    await db.raw('SELECT 1');
    return { service: 'database', status: 'healthy' };
  } catch (error) {
    return { service: 'database', status: 'unhealthy', error: error.message };
  }
}
```

---

## 11. Security Architecture

### Data Encryption

```javascript
// At-rest encryption
class EncryptionService {
  constructor() {
    this.algorithm = 'aes-256-gcm';
    this.masterKey = process.env.MASTER_ENCRYPTION_KEY; // From KMS
  }
  
  encrypt(plaintext) {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(this.algorithm, this.masterKey, iv);
    
    let encrypted = cipher.update(plaintext, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const authTag = cipher.getAuthTag();
    
    return {
      iv: iv.toString('hex'),
      encrypted,
      authTag: authTag.toString('hex')
    };
  }
  
  decrypt(encryptedData) {
    const decipher = crypto.createDecipheriv(
      this.algorithm,
      this.masterKey,
      Buffer.from(encryptedData.iv, 'hex')
    );
    
    decipher.setAuthTag(Buffer.from(encryptedData.authTag, 'hex'));
    
    let decrypted = decipher.update(encryptedData.encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }
}

// Usage: Encrypt sensitive monitor credentials
async function saveMonitorWithAuth(monitor, credentials) {
  const encrypted = encryptionService.encrypt(JSON.stringify(credentials));
  
  await Monitor.create({
    ...monitor,
    requires_auth: true,
    auth_credentials: Buffer.from(JSON.stringify(encrypted))
  });
}
```

### Role-Based Access Control (RBAC)

```javascript
const permissions = {
  user: [
    'monitors:read:own',
    'monitors:create',
    'monitors:update:own',
    'monitors:delete:own',
    'subscriptions:read:own',
    'subscriptions:manage:own',
    'bills:upload',
    'bills:read:own'
  ],
  
  admin: [
    '*:*:*' // All permissions
  ],
  
  support: [
    'users:read:all',
    'monitors:read:all',
    'subscriptions:read:all'
  ]
};

function authorize(requiredPermission) {
  return (req, res, next) => {
    const userPermissions = permissions[req.user.role];
    
    if (userPermissions.includes('*:*:*')) {
      return next(); // Admin
    }
    
    const [resource, action, scope] = requiredPermission.split(':');
    
    // Check exact match
    if (userPermissions.includes(requiredPermission)) {
      return next();
    }
    
    // Check wildcard matches
    if (userPermissions.includes(`${resource}:${action}:*`)) {
      return next();
    }
    
    // Check ownership for 'own' scoped permissions
    if (scope === 'own' && req.params.userId === req.user.id) {
      return next();
    }
    
    return res.status(403).json({ error: 'Forbidden' });
  };
}

// Usage
app.delete('/monitors/:id', 
  authenticate, 
  authorize('monitors:delete:own'), 
  deleteMonitor
);
```

---

## 12. Deployment Architecture

### Infrastructure (Kubernetes)

```yaml
# Deployment overview
apiVersion: v1
kind: Namespace
metadata:
  name: pulseguard

---

# API Service Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-service
  namespace: pulseguard
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api-service
  template:
    metadata:
      labels:
        app: api-service
    spec:
      containers:
      - name: api
        image: pulseguard/api:latest
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: database-credentials
              key: url
        resources:
          requests:
            memory: "512Mi"
            cpu: "500m"
          limits:
            memory: "1Gi"
            cpu: "1000m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 3000
          initialDelaySeconds: 10
          periodSeconds: 5

---

# Monitoring Workers Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: monitoring-workers
  namespace: pulseguard
spec:
  replicas: 10 # Horizontal Pod Autoscaler will adjust
  selector:
    matchLabels:
      app: monitoring-worker
  template:
    metadata:
      labels:
        app: monitoring-worker
    spec:
      containers:
      - name: worker
        image: pulseguard/monitoring-worker:latest
        env:
        - name: REDIS_URL
          valueFrom:
            configMapKeyRef:
              name: redis-config
              key: url
        - name: PROXY_API_KEY
          valueFrom:
            secretKeyRef:
              name: proxy-credentials
              key: api-key
        resources:
          requests:
            memory: "2Gi"
            cpu: "1000m"
          limits:
            memory: "4Gi"
            cpu: "2000m"

---

# Horizontal Pod Autoscaler
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: monitoring-workers-hpa
  namespace: pulseguard
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: monitoring-workers
  minReplicas: 5
  maxReplicas: 50
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Pods
    pods:
      metric:
        name: queue_length
      target:
        type: AverageValue
        averageValue: "100"
```

### CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run tests
        run: |
          npm install
          npm test
          npm run test:integration

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build Docker images
        run: |
          docker build -t pulseguard/api:${{ github.sha }} ./services/api
          docker build -t pulseguard/monitoring-worker:${{ github.sha }} ./services/monitoring-worker
      - name: Push to registry
        run: |
          echo ${{ secrets.DOCKER_PASSWORD }} | docker login -u ${{ secrets.DOCKER_USERNAME }} --password-stdin
          docker push pulseguard/api:${{ github.sha }}
          docker push pulseguard/monitoring-worker:${{ github.sha }}

  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Kubernetes
        run: |
          kubectl set image deployment/api-service api=pulseguard/api:${{ github.sha }} -n pulseguard
          kubectl set image deployment/monitoring-workers worker=pulseguard/monitoring-worker:${{ github.sha }} -n pulseguard
          kubectl rollout status deployment/api-service -n pulseguard
          kubectl rollout status deployment/monitoring-workers -n pulseguard
```

---

This architecture provides a solid, scalable foundation for PulseGuard. Next, I'll create the detailed tech stack recommendations document.

