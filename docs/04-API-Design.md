# API Design & Documentation

## PulseGuard - REST API Specification

**Version:** 1.0  
**Date:** November 24, 2025  
**Base URL:** `https://api.pulseguard.app/v1`

---

## 1. Overview

This document specifies the complete REST API for PulseGuard, including authentication, endpoints, request/response schemas, error handling, and rate limiting.

### API Principles

1. **RESTful Design:** Resource-based URLs, HTTP verbs for actions
2. **JSON Format:** All requests and responses use JSON
3. **Versioning:** URL-based versioning (`/v1/`)
4. **Authentication:** JWT bearer tokens
5. **Idempotency:** Idempotency keys for critical operations
6. **Pagination:** Cursor-based pagination for lists
7. **Rate Limiting:** Tier-based limits with clear headers

---

## 2. Authentication

### 2.1 Authentication Flow

```
1. User registers or logs in
   ↓
2. Server returns access token (15min) + refresh token (7 days)
   ↓
3. Client stores tokens securely
   ↓
4. Client includes access token in Authorization header
   ↓
5. When access token expires, use refresh token to get new one
   ↓
6. If refresh token expires, user must log in again
```

### 2.2 Auth Endpoints

#### Register

```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecureP@ss123",
  "firstName": "John",
  "lastName": "Doe",
  "timezone": "America/New_York"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "emailVerified": false,
      "subscriptionTier": "free",
      "createdAt": "2025-11-24T10:30:00Z"
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "expiresIn": 900
    }
  }
}
```

**Validation Rules:**
- Email: Valid format, unique
- Password: Min 8 chars, 1 uppercase, 1 number, 1 symbol
- First/Last Name: Optional, max 100 chars each

---

#### Login

```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecureP@ss123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": { /* user object */ },
    "tokens": {
      "accessToken": "...",
      "refreshToken": "...",
      "expiresIn": 900
    }
  }
}
```

**Error Responses:**
- `401`: Invalid credentials
- `403`: Account locked (too many failed attempts)
- `403`: Email not verified

---

#### Refresh Token

```http
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "accessToken": "...",
    "expiresIn": 900
  }
}
```

---

#### Logout

```http
POST /auth/logout
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "refreshToken": "..."
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "message": "Logged out successfully"
  }
}
```

---

#### Verify Email

```http
POST /auth/verify-email
Content-Type: application/json

{
  "token": "abc123def456"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "message": "Email verified successfully"
  }
}
```

---

#### Forgot Password

```http
POST /auth/forgot-password
Content-Type: application/json

{
  "email": "user@example.com"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "message": "Password reset email sent"
  }
}
```

*Note: Always returns success even if email doesn't exist (security)*

---

#### Reset Password

```http
POST /auth/reset-password
Content-Type: application/json

{
  "token": "xyz789abc123",
  "newPassword": "NewSecureP@ss456"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "message": "Password reset successfully"
  }
}
```

---

### 2.3 Authorization Header

All authenticated requests must include:

```http
Authorization: Bearer {accessToken}
```

---

## 3. Monitor Endpoints

### 3.1 Create Monitor

```http
POST /monitors
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "name": "iPhone 15 Availability",
  "url": "https://www.apple.com/shop/buy-iphone/iphone-15",
  "selectorType": "css",
  "selectorValue": ".availability-message",
  "checkInterval": 300,
  "notificationChannels": ["push", "email"],
  "options": {
    "requiresAuth": false,
    "useProxy": true,
    "proxyType": "datacenter",
    "waitForSelector": null,
    "waitForTimeout": 30000,
    "javascriptEnabled": true,
    "comparisonMode": "exact",
    "ignoreCase": false,
    "ignoreWhitespace": true,
    "customHeaders": {}
  }
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "monitor": {
      "id": "650e8400-e29b-41d4-a716-446655440001",
      "userId": "550e8400-e29b-41d4-a716-446655440000",
      "name": "iPhone 15 Availability",
      "url": "https://www.apple.com/shop/buy-iphone/iphone-15",
      "selectorType": "css",
      "selectorValue": ".availability-message",
      "checkInterval": 300,
      "status": "active",
      "lastCheckedAt": null,
      "lastChangedAt": null,
      "lastValue": null,
      "errorCount": 0,
      "successCount": 0,
      "notificationChannels": ["push", "email"],
      "options": { /* full options object */ },
      "createdAt": "2025-11-24T10:35:00Z",
      "updatedAt": "2025-11-24T10:35:00Z"
    }
  }
}
```

**Validation:**
- Name: Required, max 255 chars
- URL: Required, valid URL format
- Selector Type: One of: `css`, `xpath`, `text`, `screenshot`, `api`
- Selector Value: Required
- Check Interval: Based on user tier (free: min 3600, pro: min 300, premium: min 10)

**Rate Limits:**
- Free: 5 monitors max
- Pro: 50 monitors max
- Premium: 200 monitors max

---

### 3.2 List Monitors

```http
GET /monitors?status=active&limit=20&cursor=eyJpZCI6IjY1MGU4NCJ9
Authorization: Bearer {accessToken}
```

**Query Parameters:**
- `status` (optional): Filter by status (`active`, `paused`, `error`)
- `limit` (optional): Items per page (default: 20, max: 100)
- `cursor` (optional): Pagination cursor from previous response

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "monitors": [
      {
        "id": "650e8400-e29b-41d4-a716-446655440001",
        "name": "iPhone 15 Availability",
        "url": "https://www.apple.com/shop/buy-iphone/iphone-15",
        "status": "active",
        "lastCheckedAt": "2025-11-24T10:30:00Z",
        "lastValue": "Out of Stock",
        "successCount": 142,
        "errorCount": 3,
        "createdAt": "2025-11-20T10:35:00Z"
      }
      // ... more monitors
    ],
    "meta": {
      "hasMore": true,
      "nextCursor": "eyJpZCI6IjY1MGU4NDAwLWUyOWItNDFkNCJ9"
    }
  }
}
```

---

### 3.3 Get Monitor Details

```http
GET /monitors/{monitorId}
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "monitor": {
      "id": "650e8400-e29b-41d4-a716-446655440001",
      "userId": "550e8400-e29b-41d4-a716-446655440000",
      "name": "iPhone 15 Availability",
      "url": "https://www.apple.com/shop/buy-iphone/iphone-15",
      "selectorType": "css",
      "selectorValue": ".availability-message",
      "checkInterval": 300,
      "status": "active",
      "lastCheckedAt": "2025-11-24T10:30:00Z",
      "lastChangedAt": "2025-11-23T14:20:00Z",
      "lastValue": "Out of Stock",
      "errorCount": 3,
      "successCount": 142,
      "notificationChannels": ["push", "email"],
      "options": { /* full options */ },
      "createdAt": "2025-11-20T10:35:00Z",
      "updatedAt": "2025-11-24T10:30:00Z"
    }
  }
}
```

---

### 3.4 Update Monitor

```http
PATCH /monitors/{monitorId}
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "name": "iPhone 15 Pro Availability",
  "checkInterval": 600,
  "notificationChannels": ["push"]
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "monitor": { /* updated monitor object */ }
  }
}
```

**Notes:**
- Only included fields are updated
- Cannot change `selectorType` or `selectorValue` (must create new monitor)
- Check interval must respect tier limits

---

### 3.5 Delete Monitor

```http
DELETE /monitors/{monitorId}
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "message": "Monitor deleted successfully"
  }
}
```

---

### 3.6 Pause Monitor

```http
POST /monitors/{monitorId}/pause
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "monitor": {
      /* monitor with status: "paused" */
    }
  }
}
```

---

### 3.7 Resume Monitor

```http
POST /monitors/{monitorId}/resume
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "monitor": {
      /* monitor with status: "active" */
    }
  }
}
```

---

### 3.8 Test Monitor

```http
POST /monitors/{monitorId}/test
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "test": {
      "success": true,
      "value": "Out of Stock",
      "executionTimeMs": 1234,
      "timestamp": "2025-11-24T10:35:00Z",
      "screenshotUrl": "https://cdn.pulseguard.app/screenshots/test-123.png"
    }
  }
}
```

**Error Response (if test fails):**
```json
{
  "success": true,
  "data": {
    "test": {
      "success": false,
      "error": "Selector not found",
      "errorType": "SELECTOR_NOT_FOUND",
      "executionTimeMs": 5678,
      "timestamp": "2025-11-24T10:35:00Z",
      "screenshotUrl": "https://cdn.pulseguard.app/screenshots/test-123.png"
    }
  }
}
```

---

### 3.9 Get Monitor History

```http
GET /monitors/{monitorId}/history?limit=50&cursor=eyJpZCI6MTIzNDU2fQ
Authorization: Bearer {accessToken}
```

**Query Parameters:**
- `changed` (optional): `true` to show only changes, `false` for all checks
- `limit` (optional): Default 50, max 200
- `cursor` (optional): Pagination cursor

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "history": [
      {
        "id": 123456,
        "monitorId": "650e8400-e29b-41d4-a716-446655440001",
        "timestamp": "2025-11-24T10:30:00Z",
        "status": "success",
        "changed": true,
        "valueBefore": "In Stock",
        "valueAfter": "Out of Stock",
        "executionTimeMs": 1234,
        "screenshotUrl": "https://cdn.pulseguard.app/screenshots/123456.png"
      }
      // ... more history entries
    ],
    "meta": {
      "hasMore": true,
      "nextCursor": "eyJpZCI6MTIzNDU1fQ"
    }
  }
}
```

---

### 3.10 Get Monitor Logs

```http
GET /monitors/{monitorId}/logs?limit=100&cursor=eyJpZCI6OTg3NjU0fQ
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "logs": [
      {
        "id": 987654,
        "monitorId": "650e8400-e29b-41d4-a716-446655440001",
        "timestamp": "2025-11-24T10:30:00Z",
        "status": "error",
        "errorMessage": "429 Too Many Requests",
        "errorType": "RATE_LIMITED",
        "executionTimeMs": 567,
        "proxyUsed": "123.45.67.89:8080",
        "responseCode": 429
      }
      // ... more logs
    ],
    "meta": {
      "hasMore": true,
      "nextCursor": "eyJpZCI6OTg3NjUzfQ"
    }
  }
}
```

---

## 4. Bill Analysis Endpoints

### 4.1 Upload Bill

```http
POST /bills/upload
Authorization: Bearer {accessToken}
Content-Type: multipart/form-data

file: [binary data]
fileName: "utility-bill-nov-2025.pdf"
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "bill": {
      "id": "750e8400-e29b-41d4-a716-446655440002",
      "userId": "550e8400-e29b-41d4-a716-446655440000",
      "fileName": "utility-bill-nov-2025.pdf",
      "fileUrl": "https://cdn.pulseguard.app/bills/750e8400-e29b-41d4-a716-446655440002.pdf",
      "fileType": "pdf",
      "fileSizeBytes": 245678,
      "uploadDate": "2025-11-24T10:40:00Z",
      "ocrStatus": "pending",
      "aiExtractionStatus": "pending",
      "createdAt": "2025-11-24T10:40:00Z"
    },
    "message": "Bill uploaded successfully. Processing will complete in 30-60 seconds."
  }
}
```

**Supported Formats:**
- PDF (max 10MB)
- JPG/JPEG (max 10MB)
- PNG (max 10MB)
- HEIC (max 10MB)

**Rate Limits:**
- Free: 10 bills/month
- Pro: 100 bills/month
- Premium: Unlimited

---

### 4.2 List Bills

```http
GET /bills?limit=20&cursor=eyJpZCI6IjY1MGU4NCJ9
Authorization: Bearer {accessToken}
```

**Query Parameters:**
- `provider` (optional): Filter by provider name
- `category` (optional): Filter by category
- `limit` (optional): Default 20, max 100
- `cursor` (optional): Pagination cursor

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "bills": [
      {
        "id": "750e8400-e29b-41d4-a716-446655440002",
        "fileName": "utility-bill-nov-2025.pdf",
        "providerName": "Electric Company",
        "billDate": "2025-11-01",
        "dueDate": "2025-11-20",
        "totalAmount": 145.67,
        "currency": "USD",
        "ocrStatus": "completed",
        "aiExtractionStatus": "completed",
        "aiConfidence": 0.95,
        "marketPercentile": 78,
        "estimatedOverpayment": 23.50,
        "uploadDate": "2025-11-24T10:40:00Z"
      }
      // ... more bills
    ],
    "meta": {
      "hasMore": false,
      "nextCursor": null
    }
  }
}
```

---

### 4.3 Get Bill Details

```http
GET /bills/{billId}
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "bill": {
      "id": "750e8400-e29b-41d4-a716-446655440002",
      "userId": "550e8400-e29b-41d4-a716-446655440000",
      "fileName": "utility-bill-nov-2025.pdf",
      "fileUrl": "https://cdn.pulseguard.app/bills/750e8400.pdf",
      "fileType": "pdf",
      "fileSizeBytes": 245678,
      "uploadDate": "2025-11-24T10:40:00Z",
      
      "ocrText": "Electric Company\nAccount #123456\n...",
      "ocrConfidence": 0.98,
      "ocrStatus": "completed",
      
      "providerName": "Electric Company",
      "accountNumber": "123456",
      "billDate": "2025-11-01",
      "dueDate": "2025-11-20",
      "totalAmount": 145.67,
      "currency": "USD",
      
      "lineItems": [
        {
          "description": "Electricity Usage (450 kWh)",
          "amount": 67.50,
          "category": "usage"
        },
        {
          "description": "Distribution Charge",
          "amount": 45.20,
          "category": "fee"
        },
        {
          "description": "Regulatory Fee",
          "amount": 12.97,
          "category": "fee"
        },
        {
          "description": "Late Payment Fee",
          "amount": 20.00,
          "category": "fee",
          "flagged": true
        }
      ],
      
      "fees": [
        {
          "name": "Regulatory Fee",
          "amount": 12.97,
          "type": "mandatory"
        },
        {
          "name": "Late Payment Fee",
          "amount": 20.00,
          "type": "avoidable",
          "flagged": true
        }
      ],
      
      "aiExtractionStatus": "completed",
      "aiConfidence": 0.95,
      
      "marketPercentile": 78,
      "estimatedOverpayment": 23.50,
      "cheaperAlternatives": [
        {
          "provider": "Green Energy Co",
          "planName": "Basic Plan",
          "estimatedMonthly": 115.00,
          "potentialSavings": 30.67,
          "features": ["100% renewable", "No long-term contract"],
          "rating": 4.5,
          "affiliateLink": "https://greenenergy.com/signup?ref=pulseguard"
        }
      ],
      
      "createdAt": "2025-11-24T10:40:00Z",
      "updatedAt": "2025-11-24T10:41:30Z"
    }
  }
}
```

---

### 4.4 Reanalyze Bill

```http
POST /bills/{billId}/reanalyze
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "message": "Reanalysis started. Results will be available in 30-60 seconds.",
    "bill": {
      /* bill object with aiExtractionStatus: "processing" */
    }
  }
}
```

---

### 4.5 Get Market Comparison

```http
GET /bills/{billId}/comparison
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "comparison": {
      "billId": "750e8400-e29b-41d4-a716-446655440002",
      "yourAmount": 145.67,
      "currency": "USD",
      "category": "utilities",
      "subcategory": "electricity",
      "region": "US-NY",
      
      "marketData": {
        "average": 120.00,
        "median": 115.00,
        "percentile25": 95.00,
        "percentile75": 138.00,
        "percentile90": 155.00,
        "yourPercentile": 78
      },
      
      "verdict": "above_average",
      "estimatedOverpayment": 25.67,
      "savings Message": "You're paying 21% more than the median user in your area.",
      
      "alternatives": [
        {
          "provider": "Green Energy Co",
          "planName": "Basic Plan",
          "price": 115.00,
          "savings": 30.67,
          "annualSavings": 368.04,
          "rating": 4.5,
          "reviewCount": 1234,
          "switchingDifficulty": "easy",
          "affiliateLink": "https://..."
        }
      ]
    }
  }
}
```

---

### 4.6 Generate Negotiation Script

```http
GET /bills/{billId}/negotiation
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "negotiation": {
      "billId": "750e8400-e29b-41d4-a716-446655440002",
      "provider": "Electric Company",
      "currentAmount": 145.67,
      "targetAmount": 115.00,
      "potentialSavings": 30.67,
      
      "emailScript": {
        "subject": "Request for Rate Review - Account #123456",
        "body": "Dear Electric Company Customer Service,\n\nI have been a loyal customer for [X years] and recently noticed my monthly bill has increased to $145.67. After researching comparable plans in my area, I found that the average rate is approximately $115.00 per month.\n\nI would appreciate if you could:\n1. Review my current plan and usage\n2. Provide options for more competitive rates\n3. Consider matching the market average rate\n\nI value your service and would prefer to continue as your customer if we can find a mutually agreeable solution.\n\nThank you for your consideration.\n\nBest regards,\n[Your Name]\nAccount #123456"
      },
      
      "phoneScript": {
        "opening": "Hi, I'm calling about my account #123456. I've noticed my bill has increased and I'd like to discuss more competitive rate options.",
        "keyPoints": [
          "Mention you've been a loyal customer",
          "State your current rate ($145.67/month)",
          "Reference market average ($115/month)",
          "Ask specifically about promotional rates or discounts",
          "Be polite but firm about considering switching if no options available"
        ],
        "competitorLeverage": "I've researched Green Energy Co and they're offering $115/month for similar service. I'd prefer to stay with you if we can match that rate.",
        "closingLine": "I appreciate your time. Can you check what options are available for my account?"
      },
      
      "tips": [
        "Call during non-peak hours (10am-2pm weekdays)",
        "Be polite and patient with representatives",
        "Don't accept the first offer - ask if there are additional discounts",
        "If unsuccessful, ask to speak to a supervisor or retention department",
        "Document the conversation (date, time, representative name, outcome)"
      ],
      
      "successRate": 67,
      "averageSavings": 22.50
    }
  }
}
```

---

### 4.7 Delete Bill

```http
DELETE /bills/{billId}
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "message": "Bill deleted successfully"
  }
}
```

---

## 5. Subscription Endpoints

### 5.1 List Subscriptions

```http
GET /subscriptions?status=active&category=streaming
Authorization: Bearer {accessToken}
```

**Query Parameters:**
- `status` (optional): Filter by status (`active`, `paused`, `cancelled`)
- `category` (optional): Filter by category
- `sortBy` (optional): `amount`, `renewalDate`, `name` (default: `renewalDate`)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "subscriptions": [
      {
        "id": "850e8400-e29b-41d4-a716-446655440003",
        "userId": "550e8400-e29b-41d4-a716-446655440000",
        "name": "Netflix Premium",
        "provider": "Netflix",
        "category": "streaming",
        "amount": 22.99,
        "currency": "USD",
        "billingFrequency": "monthly",
        "startDate": "2024-01-15",
        "nextRenewalDate": "2025-12-15",
        "status": "active",
        "detectionSource": "bank_transaction",
        "confidenceScore": 0.98,
        "daysUntilRenewal": 21,
        "cancellationDifficulty": "easy",
        "createdAt": "2025-11-01T08:20:00Z"
      }
      // ... more subscriptions
    ],
    "summary": {
      "totalActive": 12,
      "totalPaused": 2,
      "totalCancelled": 5,
      "monthlyTotal": 147.89,
      "yearlyTotal": 1774.68
    }
  }
}
```

---

### 5.2 Create Subscription (Manual)

```http
POST /subscriptions
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "name": "Spotify Premium",
  "provider": "Spotify",
  "category": "streaming",
  "amount": 10.99,
  "currency": "USD",
  "billingFrequency": "monthly",
  "startDate": "2025-01-01",
  "nextRenewalDate": "2025-12-01",
  "userNotes": "Family plan shared with 3 others"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "subscription": {
      "id": "850e8400-e29b-41d4-a716-446655440004",
      "name": "Spotify Premium",
      "provider": "Spotify",
      "category": "streaming",
      "amount": 10.99,
      "currency": "USD",
      "billingFrequency": "monthly",
      "startDate": "2025-01-01",
      "nextRenewalDate": "2025-12-01",
      "status": "active",
      "detectionSource": "manual",
      "createdAt": "2025-11-24T10:45:00Z"
    }
  }
}
```

---

### 5.3 Get Subscription Details

```http
GET /subscriptions/{subscriptionId}
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "subscription": {
      /* full subscription object */
      "linkedBills": [
        {
          "billId": "750e8400-e29b-41d4-a716-446655440002",
          "billDate": "2025-11-01",
          "amount": 10.99
        }
      ],
      "paymentHistory": [
        {
          "date": "2025-11-01",
          "amount": 10.99,
          "source": "bank_transaction"
        }
      ],
      "lifetimeCost": 131.88,
      "projectedYearlyCost": 131.88
    }
  }
}
```

---

### 5.4 Update Subscription

```http
PATCH /subscriptions/{subscriptionId}
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "amount": 11.99,
  "nextRenewalDate": "2025-12-15",
  "userNotes": "Price increased"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "subscription": { /* updated subscription */ }
  }
}
```

---

### 5.5 Cancel Subscription (in app)

```http
PATCH /subscriptions/{subscriptionId}/cancel
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "subscription": {
      /* subscription with status: "cancelled" */
    }
  }
}
```

*Note: This marks it cancelled in PulseGuard; doesn't actually cancel with provider*

---

### 5.6 Get Cancellation Instructions

```http
GET /subscriptions/{subscriptionId}/cancel-instructions
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "instructions": {
      "subscriptionId": "850e8400-e29b-41d4-a716-446655440003",
      "provider": "Netflix",
      "difficulty": "easy",
      "estimatedTime": "2 minutes",
      
      "steps": [
        "Log in to netflix.com",
        "Click your profile icon (top right)",
        "Select 'Account'",
        "Scroll to 'Membership & Billing'",
        "Click 'Cancel Membership'",
        "Confirm cancellation"
      ],
      
      "directLink": "https://www.netflix.com/cancelplan",
      
      "tips": [
        "You'll retain access until the end of your billing period",
        "No refunds for partial months",
        "You can reactivate anytime without penalty"
      ],
      
      "warnings": [
        "Downloaded content will no longer be accessible after cancellation",
        "Your viewing history and preferences will be saved for 10 months"
      ]
    }
  }
}
```

---

### 5.7 Get Alternatives

```http
GET /subscriptions/{subscriptionId}/alternatives
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "alternatives": [
      {
        "provider": "Hulu",
        "planName": "Hulu (No Ads)",
        "price": 17.99,
        "savings": 5.00,
        "annualSavings": 60.00,
        "billingFrequency": "monthly",
        "features": [
          "Ad-free streaming",
          "Access to Hulu Originals",
          "Next-day access to current shows",
          "Downloadable content"
        ],
        "missingFeatures": [
          "No 4K streaming",
          "Smaller content library"
        ],
        "rating": 4.2,
        "reviewCount": 5678,
        "trialAvailable": true,
        "trialDays": 30,
        "affiliateLink": "https://hulu.com/signup?ref=pulseguard"
      }
    ]
  }
}
```

---

### 5.8 Get Analytics

```http
GET /subscriptions/analytics
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "analytics": {
      "totalSubscriptions": 12,
      "activeSubscriptions": 10,
      "pausedSubscriptions": 1,
      "cancelledSubscriptions": 1,
      
      "costBreakdown": {
        "monthly": 147.89,
        "yearly": 1774.68,
        "lifetimeTotal": 5234.56
      },
      
      "byCategory": [
        {
          "category": "streaming",
          "count": 4,
          "monthlyTotal": 58.96,
          "percentage": 39.9
        },
        {
          "category": "software",
          "count": 3,
          "monthlyTotal": 45.00,
          "percentage": 30.4
        }
      ],
      
      "upcomingRenewals": [
        {
          "subscriptionId": "850e8400-e29b-41d4-a716-446655440003",
          "name": "Netflix Premium",
          "amount": 22.99,
          "renewalDate": "2025-12-15",
          "daysUntil": 21
        }
      ],
      
      "savingsOpportunities": [
        {
          "subscriptionId": "850e8400-e29b-41d4-a716-446655440005",
          "name": "Adobe Creative Cloud",
          "currentAmount": 54.99,
          "alternativeAmount": 39.99,
          "potentialMonthlySavings": 15.00,
          "potentialAnnualSavings": 180.00
        }
      ],
      
      "unusedSubscriptions": [
        {
          "subscriptionId": "850e8400-e29b-41d4-a716-446655440006",
          "name": "Gym Membership",
          "amount": 49.99,
          "reason": "No activity detected in last 60 days"
        }
      ]
    }
  }
}
```

---

## 6. Notification Endpoints

### 6.1 List Notifications

```http
GET /notifications?unread=true&limit=50
Authorization: Bearer {accessToken}
```

**Query Parameters:**
- `unread` (optional): `true` for unread only
- `type` (optional): Filter by notification type
- `limit` (optional): Default 50, max 200

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "notifications": [
      {
        "id": "950e8400-e29b-41d4-a716-446655440007",
        "userId": "550e8400-e29b-41d4-a716-446655440000",
        "type": "monitor_changed",
        "title": "iPhone 15 Availability changed!",
        "body": "From: Out of Stock → To: In Stock",
        "data": {
          "monitorId": "650e8400-e29b-41d4-a716-446655440001",
          "before": "Out of Stock",
          "after": "In Stock",
          "url": "https://www.apple.com/shop/buy-iphone/iphone-15"
        },
        "readAt": null,
        "createdAt": "2025-11-24T10:50:00Z"
      }
    ],
    "meta": {
      "unreadCount": 5,
      "hasMore": false
    }
  }
}
```

---

### 6.2 Mark as Read

```http
PATCH /notifications/{notificationId}/read
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "notification": {
      /* notification with readAt timestamp */
    }
  }
}
```

---

### 6.3 Mark All as Read

```http
POST /notifications/read-all
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "markedCount": 12
  }
}
```

---

### 6.4 Test Notification

```http
POST /notifications/test
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "channel": "push"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "message": "Test notification sent to push channel",
    "delivered": true
  }
}
```

---

## 7. User & Settings Endpoints

### 7.1 Get Current User

```http
GET /users/me
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "emailVerified": true,
      "phoneNumber": "+15551234567",
      "phoneVerified": false,
      "timezone": "America/New_York",
      "language": "en",
      "subscriptionTier": "pro",
      "subscriptionStatus": "active",
      "subscriptionStartDate": "2025-10-01T00:00:00Z",
      "subscriptionEndDate": "2025-11-01T00:00:00Z",
      "stripeCustomerId": "cus_ABC123",
      "createdAt": "2025-09-15T10:30:00Z",
      "lastLoginAt": "2025-11-24T09:00:00Z"
    }
  }
}
```

---

### 7.2 Update User Profile

```http
PATCH /users/me
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "firstName": "Jonathan",
  "timezone": "America/Los_Angeles",
  "language": "en"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": { /* updated user object */ }
  }
}
```

---

### 7.3 Get Notification Preferences

```http
GET /users/me/preferences/notifications
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "preferences": {
      "push": {
        "enabled": true,
        "monitorChanges": true,
        "subscriptionRenewals": true,
        "billAnalysisComplete": true,
        "tips": false
      },
      "email": {
        "enabled": true,
        "monitorChanges": true,
        "subscriptionRenewals": true,
        "billAnalysisComplete": false,
        "weeklyDigest": true,
        "monthlyReport": true,
        "marketing": false
      },
      "sms": {
        "enabled": true,
        "monitorChanges": true,
        "subscriptionRenewals": true
      },
      "quietHours": {
        "enabled": true,
        "startTime": "22:00",
        "endTime": "08:00",
        "applyToAllChannels": false,
        "excludeCritical": true
      }
    }
  }
}
```

---

### 7.4 Update Notification Preferences

```http
PATCH /users/me/preferences/notifications
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "push": {
    "enabled": true,
    "tips": false
  },
  "quietHours": {
    "enabled": true,
    "startTime": "23:00",
    "endTime": "07:00"
  }
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "preferences": { /* updated preferences */ }
  }
}
```

---

### 7.5 Get Usage Stats

```http
GET /users/me/usage
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "usage": {
      "currentPeriodStart": "2025-11-01T00:00:00Z",
      "currentPeriodEnd": "2025-12-01T00:00:00Z",
      
      "monitors": {
        "count": 23,
        "limit": 50,
        "percentUsed": 46
      },
      
      "bills": {
        "count": 8,
        "limit": 100,
        "percentUsed": 8
      },
      
      "smsNotifications": {
        "count": 12,
        "limit": 50,
        "percentUsed": 24
      },
      
      "apiRequests": {
        "count": 234,
        "limit": 1000,
        "percentUsed": 23.4
      }
    }
  }
}
```

---

### 7.6 Delete Account

```http
DELETE /users/me
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "password": "userPassword",
  "reason": "No longer needed"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "message": "Account scheduled for deletion. All data will be permanently removed in 30 days. You can cancel this by logging in before then."
  }
}
```

---

## 8. Subscription Billing Endpoints

### 8.1 Get Plans

```http
GET /billing/plans
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "plans": [
      {
        "id": "price_free",
        "name": "Free",
        "price": 0,
        "currency": "USD",
        "interval": "month",
        "features": {
          "monitors": 5,
          "minCheckInterval": 3600,
          "billsPerMonth": 10,
          "pushNotifications": true,
          "emailNotifications": true,
          "smsNotifications": false,
          "apiAccess": false
        }
      },
      {
        "id": "price_pro_monthly",
        "name": "Pro",
        "price": 9.99,
        "currency": "USD",
        "interval": "month",
        "features": {
          "monitors": 50,
          "minCheckInterval": 300,
          "billsPerMonth": 100,
          "pushNotifications": true,
          "emailNotifications": true,
          "smsNotifications": 50,
          "apiAccess": true,
          "prioritySupport": true
        }
      },
      {
        "id": "price_premium_monthly",
        "name": "Premium",
        "price": 24.99,
        "currency": "USD",
        "interval": "month",
        "features": {
          "monitors": 200,
          "minCheckInterval": 10,
          "billsPerMonth": "unlimited",
          "pushNotifications": true,
          "emailNotifications": true,
          "smsNotifications": 500,
          "apiAccess": true,
          "prioritySupport": true,
          "dedicatedProxies": true,
          "advancedAnalytics": true
        }
      }
    ]
  }
}
```

---

### 8.2 Create Subscription

```http
POST /billing/subscribe
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "priceId": "price_pro_monthly",
  "paymentMethodId": "pm_123456789"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "subscription": {
      "id": "sub_ABC123",
      "status": "active",
      "currentPeriodEnd": "2025-12-24T10:00:00Z",
      "tier": "pro"
    },
    "clientSecret": "seti_123_secret_456" // for 3D Secure if needed
  }
}
```

---

### 8.3 Cancel Subscription

```http
POST /billing/cancel
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "reason": "Too expensive",
  "feedback": "The pro plan is great but I can't afford it right now."
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "subscription": {
      "status": "cancelled",
      "cancelAt": "2025-12-24T10:00:00Z",
      "message": "You'll retain Pro access until December 24, 2025"
    }
  }
}
```

---

### 8.4 Get Billing Portal

```http
POST /billing/portal
Authorization: Bearer {accessToken}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "url": "https://billing.stripe.com/session/ABC123"
  }
}
```

---

## 9. Error Responses

### Standard Error Format

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": {
      "email": "Email format is invalid",
      "password": "Password must be at least 8 characters"
    }
  }
}
```

### Error Codes

| HTTP Status | Error Code | Description |
|-------------|------------|-------------|
| 400 | `VALIDATION_ERROR` | Invalid request data |
| 400 | `INVALID_REQUEST` | Malformed request |
| 401 | `UNAUTHORIZED` | Missing or invalid token |
| 401 | `TOKEN_EXPIRED` | Access token has expired |
| 403 | `FORBIDDEN` | Insufficient permissions |
| 403 | `EMAIL_NOT_VERIFIED` | Email verification required |
| 404 | `NOT_FOUND` | Resource not found |
| 409 | `CONFLICT` | Resource already exists |
| 409 | `LIMIT_EXCEEDED` | Tier limit reached |
| 429 | `RATE_LIMIT_EXCEEDED` | Too many requests |
| 500 | `INTERNAL_ERROR` | Server error |
| 503 | `SERVICE_UNAVAILABLE` | Temporary unavailability |

---

## 10. Rate Limiting

### Headers

All API responses include rate limit headers:

```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 987
X-RateLimit-Reset: 1700830800
```

### Limits by Tier

| Tier | Requests/Hour | Burst |
|------|---------------|-------|
| Free | 100 | 20 |
| Pro | 1,000 | 100 |
| Premium | 5,000 | 500 |

### Rate Limit Exceeded Response

```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Rate limit exceeded. Please try again in 45 seconds.",
    "retryAfter": 45
  }
}
```

---

## 11. Pagination

### Cursor-Based Pagination

PulseGuard uses cursor-based pagination for consistent results:

```http
GET /monitors?limit=20&cursor=eyJpZCI6IjY1MGU4NCJ9
```

**Response:**
```json
{
  "data": {
    "monitors": [...],
    "meta": {
      "hasMore": true,
      "nextCursor": "eyJpZCI6IjY1MGU4NDAwLWUyOWItNDFkNCJ9"
    }
  }
}
```

To get next page:
```http
GET /monitors?limit=20&cursor=eyJpZCI6IjY1MGU4NDAwLWUyOWItNDFkNCJ9
```

---

## 12. Webhooks (Optional - Phase 3)

### Webhook Events

- `monitor.changed`
- `monitor.error`
- `subscription.renewal_upcoming`
- `bill.analysis_complete`
- `user.subscription_updated`

### Webhook Payload

```json
{
  "id": "evt_123456",
  "type": "monitor.changed",
  "createdAt": "2025-11-24T10:50:00Z",
  "data": {
    "monitorId": "650e8400-e29b-41d4-a716-446655440001",
    "name": "iPhone 15 Availability",
    "valueBefore": "Out of Stock",
    "valueAfter": "In Stock",
    "url": "https://www.apple.com/shop/buy-iphone/iphone-15"
  }
}
```

### Webhook Signature Verification

```javascript
const crypto = require('crypto');

function verifyWebhookSignature(payload, signature, secret) {
  const hmac = crypto.createHmac('sha256', secret);
  const digest = hmac.update(payload).digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(digest)
  );
}
```

---

## 13. API Versioning

### Current Version: v1

Base URL: `https://api.pulseguard.app/v1`

### Version Header (Alternative)

```http
GET /monitors
Authorization: Bearer {accessToken}
Accept: application/vnd.pulseguard.v1+json
```

### Deprecation Policy

- 6 months notice before deprecating endpoints
- Deprecated endpoints return `Warning` header
- Documentation clearly marks deprecated features

---

This completes the comprehensive API design for PulseGuard. All endpoints follow RESTful conventions, include proper error handling, and are designed for scalability.

