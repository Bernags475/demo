# Feature Flow Diagrams

## PulseGuard - User Journey & Technical Flows

**Version:** 1.0  
**Date:** November 24, 2025

---

## 1. User Onboarding Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    APP LAUNCH (First Time)                   │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
              ┌────────────────┐
              │ Welcome Screen │
              │  - Logo        │
              │  - Tagline     │
              └────────┬───────┘
                       │
                       ▼
           ┌───────────────────────┐
           │  Feature Carousel     │
           │  1. Monitor websites  │
           │  2. Analyze bills     │
           │  3. Track subscriptions│
           └───────┬───────────────┘
                   │
                   ▼
        ┌─────────────────────────┐
        │   Sign Up / Log In      │
        │   - Email/Password      │
        │   - Google Sign In      │
        │   - Apple Sign In       │
        └────────┬────────────────┘
                 │
         ┌───────┴────────┐
         │                │
         ▼                ▼
    ┌────────┐      ┌──────────┐
    │Sign Up │      │ Log In   │
    └───┬────┘      └─────┬────┘
        │                 │
        ▼                 │
  ┌──────────────┐        │
  │Email Sent    │        │
  │"Verify Email"│        │
  └──────┬───────┘        │
         │                │
         └────────┬───────┘
                  │
                  ▼
         ┌────────────────┐
         │ Permission      │
         │ Requests        │
         │ - Notifications │
         │ - Camera (optional)│
         └────────┬────────┘
                  │
                  ▼
         ┌────────────────────┐
         │ Quick Tutorial     │
         │ (Skippable)        │
         │ - Create monitor   │
         │ - Upload bill      │
         │ - Add subscription │
         └────────┬───────────┘
                  │
                  ▼
         ┌────────────────┐
         │   Dashboard    │
         │  (Empty State) │
         └────────────────┘
                  │
                  ▼
       ┌──────────────────────┐
       │ Onboarding Prompts   │
       │ - "Create your first │
       │    monitor"          │
       │ - "Upload a bill"    │
       │ - "Add subscription" │
       └──────────────────────┘
```

---

## 2. Monitor Creation Flow

### 2.1 Basic Monitor Creation

```
┌──────────────────────┐
│   Dashboard          │
│   Click "+ Monitor"  │
└──────────┬───────────┘
           │
           ▼
┌────────────────────────┐
│  Monitor Creation      │
│  Step 1: URL Entry     │
│  ┌──────────────────┐  │
│  │ Enter URL...     │  │
│  └──────────────────┘  │
│  [Continue]            │
└──────────┬─────────────┘
           │
           ▼
   ┌───────────────┐
   │ Validate URL  │
   └───────┬───────┘
           │
    ┌──────┴──────┐
    │             │
    ▼             ▼
┌────────┐   ┌──────────┐
│ Valid  │   │ Invalid  │
└───┬────┘   └────┬─────┘
    │             │
    │             ▼
    │        ┌─────────────┐
    │        │ Show Error  │
    │        │ "Invalid URL"│
    │        └──────┬──────┘
    │               │
    │               ▼
    │          [Try Again]
    │               │
    └───────────────┘
           │
           ▼
┌────────────────────────────┐
│  Step 2: Element Selection │
│  Choose Method:            │
│  ○ Click on element        │
│  ○ CSS Selector            │
│  ○ XPath                   │
│  ○ Text pattern            │
│  ○ Screenshot region       │
└──────────┬─────────────────┘
           │
     ┌─────┴─────────────┐
     │                   │
     ▼                   ▼
┌─────────────┐   ┌──────────────┐
│ Click Mode  │   │ Manual Entry │
│ (Recommended)│   │  (Advanced)  │
└──────┬──────┘   └──────┬───────┘
       │                 │
       ▼                 │
┌──────────────┐         │
│ Load URL in  │         │
│ WebView with │         │
│ Overlay      │         │
└──────┬───────┘         │
       │                 │
       ▼                 │
┌──────────────────┐     │
│ User taps element│     │
│ System highlights│     │
│ selected element │     │
└──────┬───────────┘     │
       │                 │
       ▼                 │
┌───────────────────┐    │
│ Generate selector │    │
│ (CSS + XPath)     │    │
└──────┬────────────┘    │
       │                 │
       └─────────┬───────┘
                 │
                 ▼
        ┌────────────────┐
        │ Step 3: Test   │
        │ [Test Now]     │
        └────────┬───────┘
                 │
                 ▼
        ┌──────────────────┐
        │ Running test...  │
        │ (Loading spinner)│
        └────────┬─────────┘
                 │
          ┌──────┴──────┐
          │             │
          ▼             ▼
     ┌────────┐    ┌─────────┐
     │Success │    │ Failed  │
     └───┬────┘    └────┬────┘
         │              │
         ▼              ▼
  ┌────────────┐  ┌──────────────┐
  │ Show value │  │ Show error   │
  │ "In Stock" │  │ "Not found"  │
  │            │  │              │
  │ Screenshot │  │ Screenshot   │
  └─────┬──────┘  │              │
        │         │ [Try Again]  │
        │         └──────┬───────┘
        │                │
        └────────────────┘
                 │
                 ▼
      ┌──────────────────────┐
      │ Step 4: Configuration│
      │ - Name              │
      │ - Check interval    │
      │ - Notifications     │
      └──────────┬───────────┘
                 │
                 ▼
      ┌──────────────────┐
      │ Step 5: Review   │
      │ - URL            │
      │ - Element        │
      │ - Frequency      │
      │ [Create Monitor] │
      └──────────┬───────┘
                 │
                 ▼
        ┌────────────────┐
        │ Creating...    │
        └────────┬───────┘
                 │
                 ▼
     ┌───────────────────────┐
     │ Success! Monitor      │
     │ created and active    │
     │                       │
     │ [View Monitor]        │
     │ [Create Another]      │
     │ [Go to Dashboard]     │
     └───────────────────────┘
```

### 2.2 Advanced Monitor with Authentication

```
┌────────────────────────┐
│ Step 2.5: Authentication│
│ (If site requires login)│
│                        │
│ ⚠️ This site requires  │
│ login. We'll securely  │
│ store your credentials.│
└────────┬───────────────┘
         │
         ▼
┌─────────────────────────┐
│ Credential Entry        │
│ ┌─────────────────────┐ │
│ │ Username/Email...   │ │
│ ├─────────────────────┤ │
│ │ Password...         │ │
│ └─────────────────────┘ │
│                         │
│ ○ Session cookies only  │
│ ○ Store credentials     │
│   (encrypted)           │
│                         │
│ [Continue]              │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Test Login              │
│ Attempting to log in... │
└────────┬────────────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
┌────────┐ ┌──────────┐
│Success │ │ Failed   │
└───┬────┘ └────┬─────┘
    │           │
    │           ▼
    │      ┌─────────────┐
    │      │ Show error  │
    │      │ [Try Again] │
    │      └──────┬──────┘
    │             │
    └─────────────┘
         │
         ▼
  [Continue to Element Selection]
```

---

## 3. Element Detection & Monitoring Flow

### 3.1 Backend Monitoring Execution

```
┌────────────────────────┐
│ Scheduler checks       │
│ monitors due for run   │
└───────────┬────────────┘
            │
            ▼
   ┌────────────────────┐
   │ Enqueue monitor job│
   │ to Bull queue      │
   └───────┬────────────┘
           │
           ▼
   ┌───────────────────────┐
   │ Worker picks up job   │
   │ Load monitor config   │
   └───────┬───────────────┘
           │
           ▼
   ┌────────────────────────┐
   │ Select proxy based on: │
   │ - Domain risk score    │
   │ - Monitor history      │
   │ - User tier            │
   └───────┬────────────────┘
           │
           ▼
   ┌────────────────────────┐
   │ Launch browser         │
   │ (Playwright/Puppeteer) │
   │ with proxy & headers   │
   └───────┬────────────────┘
           │
           ▼
   ┌────────────────────┐
   │ Navigate to URL    │
   │ (30s timeout)      │
   └───────┬────────────┘
           │
      ┌────┴────┐
      │         │
      ▼         ▼
┌──────────┐ ┌────────┐
│ Success  │ │ Error  │
└────┬─────┘ └────┬───┘
     │            │
     │            ▼
     │    ┌───────────────┐
     │    │ Error Type?   │
     │    └───┬───────────┘
     │        │
     │  ┌─────┼─────┬─────────┐
     │  │     │     │         │
     │  ▼     ▼     ▼         ▼
     │ Timeout  403  429   CAPTCHA
     │  │       │     │         │
     │  │       │     │         ▼
     │  │       │     │   ┌─────────────┐
     │  │       │     │   │ Handle      │
     │  │       │     │   │ CAPTCHA     │
     │  │       │     │   └──────┬──────┘
     │  │       │     │          │
     │  └───────┴─────┴──────────┘
     │            │
     │            ▼
     │    ┌──────────────────┐
     │    │ Retry with better│
     │    │ proxy or schedule│
     │    │ for later        │
     │    └──────┬───────────┘
     │           │
     │           └──────┐
     │                  │
     ▼                  ▼
┌────────────────────────┐
│ Wait for network idle  │
│ or custom selector     │
└──────────┬─────────────┘
           │
           ▼
┌──────────────────────────┐
│ Execute selector:        │
│ - CSS query              │
│ - XPath evaluation       │
│ - Text extraction        │
│ - Screenshot capture     │
└──────────┬───────────────┘
           │
      ┌────┴────┐
      │         │
      ▼         ▼
┌───────────┐ ┌─────────────┐
│ Found     │ │ Not Found   │
└─────┬─────┘ └──────┬──────┘
      │              │
      ▼              ▼
┌────────────┐ ┌──────────────┐
│Extract value│ │ Log error    │
└─────┬──────┘ │ Increment    │
      │        │ error counter │
      │        └──────┬───────┘
      │               │
      ▼               ▼
┌─────────────────────────────┐
│ Load previous value from DB │
└──────────┬──────────────────┘
           │
           ▼
┌─────────────────────────┐
│ Compare values:         │
│ - Exact match?          │
│ - Text similarity?      │
│ - Image diff %?         │
│ - Apply user filters    │
└──────────┬──────────────┘
           │
      ┌────┴─────┐
      │          │
      ▼          ▼
┌──────────┐ ┌──────────┐
│ Changed  │ │ Same     │
└────┬─────┘ └────┬─────┘
     │            │
     ▼            ▼
┌─────────────┐ ┌──────────────┐
│ Create      │ │ Update       │
│ change event│ │ last_checked │
│ Store new   │ │ Increment    │
│ value       │ │ success_count│
│ Take        │ └──────────────┘
│ screenshot  │
└─────┬───────┘
      │
      ▼
┌───────────────────┐
│ Enqueue           │
│ notification job  │
└─────┬─────────────┘
      │
      ▼
┌──────────────────┐
│ Update monitor   │
│ status in DB     │
│ - last_checked_at│
│ - last_value     │
│ - success_count  │
└──────────────────┘
```

### 3.2 Notification Dispatch Flow

```
┌──────────────────────┐
│ Change detected      │
│ Notification job     │
│ created              │
└──────────┬───────────┘
           │
           ▼
┌─────────────────────────┐
│ Load user preferences   │
│ - Channels enabled      │
│ - Quiet hours           │
│ - Priority settings     │
└──────────┬──────────────┘
           │
           ▼
┌──────────────────────┐
│ Check quiet hours    │
└──────────┬───────────┘
           │
      ┌────┴────┐
      │         │
      ▼         ▼
┌──────────┐ ┌─────────────┐
│ Active   │ │ Quiet Hours │
│ Hours    │ └──────┬──────┘
└────┬─────┘        │
     │              ▼
     │      ┌──────────────┐
     │      │ Is Critical? │
     │      └───┬──────────┘
     │          │
     │     ┌────┴────┐
     │     │         │
     │     ▼         ▼
     │  ┌─────┐  ┌────────┐
     │  │ Yes │  │   No   │
     │  └──┬──┘  └───┬────┘
     │     │         │
     │     │         ▼
     │     │    ┌─────────────┐
     │     │    │ Buffer for  │
     │     │    │ digest      │
     │     │    └─────────────┘
     │     │
     └─────┘
           │
           ▼
┌──────────────────────────┐
│ Dispatch to channels     │
│ (parallel)               │
└────┬──────┬──────┬───────┘
     │      │      │
     ▼      ▼      ▼
┌────────┐┌────────┐┌──────┐
│  Push  ││ Email  ││ SMS  │
└───┬────┘└───┬────┘└───┬──┘
    │         │         │
    ▼         ▼         ▼
┌────────────────────────┐
│ Record delivery status │
│ Update notification DB │
└────────────────────────┘
```

---

## 4. Bill Upload & Analysis Flow

```
┌─────────────────┐
│ User taps       │
│ "Upload Bill"   │
└────────┬────────┘
         │
         ▼
┌──────────────────────┐
│ Choose Source:       │
│ ○ Take Photo         │
│ ○ Choose from Gallery│
│ ○ Select PDF         │
└────────┬─────────────┘
         │
    ┌────┴────────┬────────┐
    │             │        │
    ▼             ▼        ▼
┌────────┐  ┌──────────┐ ┌──────┐
│ Camera │  │ Gallery  │ │ Files│
└───┬────┘  └─────┬────┘ └───┬──┘
    │             │          │
    └─────────────┴──────────┘
                  │
                  ▼
          ┌───────────────┐
          │ Image Preview │
          │ (if image)    │
          │ [Retake]      │
          │ [Continue]    │
          └───────┬───────┘
                  │
                  ▼
          ┌──────────────┐
          │ Uploading... │
          │ (Progress)   │
          └──────┬───────┘
                 │
                 ▼
        ┌────────────────┐
        │ Upload to S3   │
        │ (encrypted)    │
        └────────┬───────┘
                 │
                 ▼
     ┌───────────────────────┐
     │ Create bill record    │
     │ Status: pending       │
     └───────┬───────────────┘
             │
             ▼
     ┌────────────────────┐
     │ Success message    │
     │ "Processing your   │
     │ bill. We'll notify │
     │ you when ready."   │
     │                    │
     │ [View Bills]       │
     └────────────────────┘
             │
             │ (Background Processing)
             │
             ▼
     ┌─────────────────────┐
     │ OCR Job (AI Worker) │
     └───────┬─────────────┘
             │
             ▼
     ┌──────────────────────┐
     │ Download from S3     │
     └───────┬──────────────┘
             │
        ┌────┴────┐
        │         │
        ▼         ▼
  ┌──────────┐ ┌──────┐
  │   PDF    │ │Image │
  └────┬─────┘ └───┬──┘
       │           │
       ▼           ▼
  ┌──────────┐ ┌────────────┐
  │Text layer│ │ AWS        │
  │ exists?  │ │ Textract   │
  └────┬─────┘ └─────┬──────┘
       │             │
    ┌──┴──┐          │
    │     │          │
    ▼     ▼          │
  ┌────┐┌────┐       │
  │Yes ││ No │       │
  └─┬──┘└──┬─┘       │
    │      │         │
    ▼      └─────────┘
┌────────────────┐    │
│ Extract text   │    │
└────────┬───────┘    │
         │            │
         └────────────┘
                 │
                 ▼
        ┌────────────────┐
        │ Store OCR text │
        │ & confidence   │
        └────────┬───────┘
                 │
                 ▼
     ┌───────────────────────┐
     │ AI Extraction Job     │
     │ (OpenAI GPT-4)        │
     └───────┬───────────────┘
             │
             ▼
     ┌────────────────────────┐
     │ Send OCR text to LLM   │
     │ with extraction prompt │
     └────────┬───────────────┘
             │
             ▼
     ┌──────────────────────┐
     │ Parse JSON response  │
     │ Validate schema      │
     └────────┬─────────────┘
             │
             ▼
     ┌────────────────────────┐
     │ Store extracted data:  │
     │ - Provider            │
     │ - Amount              │
     │ - Line items          │
     │ - Fees                │
     │ - Subscription details│
     └────────┬───────────────┘
             │
             ▼
     ┌───────────────────────┐
     │ Market Comparison Job │
     └───────┬───────────────┘
             │
             ▼
     ┌─────────────────────────┐
     │ Query market data DB    │
     │ Filter by:              │
     │ - Category              │
     │ - Region                │
     │ - Plan type             │
     └────────┬────────────────┘
             │
             ▼
     ┌────────────────────────┐
     │ Calculate percentile   │
     │ Find alternatives      │
     │ Estimate overpayment   │
     └────────┬───────────────┘
             │
             ▼
     ┌────────────────────────┐
     │ Update bill record     │
     │ Status: completed      │
     └────────┬───────────────┘
             │
             ▼
     ┌────────────────────────┐
     │ Check for subscription │
     │ If recurring → create  │
     │ subscription record    │
     └────────┬───────────────┘
             │
             ▼
     ┌────────────────────────┐
     │ Send notification      │
     │ "Bill analysis ready!" │
     └────────────────────────┘
```

---

## 5. Subscription Auto-Detection Flow

### 5.1 From Bill Analysis

```
┌──────────────────────┐
│ Bill analyzed        │
│ AI extraction complete│
└──────────┬───────────┘
           │
           ▼
┌──────────────────────────┐
│ Check extracted data:    │
│ - subscriptionDetails?   │
│ - recurring: true?       │
└──────────┬───────────────┘
           │
      ┌────┴────┐
      │         │
      ▼         ▼
┌──────────┐ ┌──────────┐
│ Yes      │ │ No       │
└────┬─────┘ └──────────┘
     │           │
     ▼           └─[End]
┌─────────────────────────┐
│ Extract:                │
│ - Service name          │
│ - Amount                │
│ - Billing frequency     │
│ - Renewal date          │
└──────────┬──────────────┘
           │
           ▼
┌────────────────────────┐
│ Check if subscription  │
│ already exists         │
└──────────┬─────────────┘
           │
      ┌────┴────┐
      │         │
      ▼         ▼
┌──────────┐ ┌───────────┐
│ Exists   │ │ New       │
└────┬─────┘ └─────┬─────┘
     │             │
     ▼             ▼
┌──────────────┐ ┌───────────────┐
│ Update       │ │ Create new    │
│ - Amount if  │ │ subscription  │
│   changed    │ │ with          │
│ - Renewal    │ │ confidence:   │
│   date       │ │ 0.95          │
│ - Link bill  │ └───────┬───────┘
└──────────────┘         │
     │                   │
     └───────────────────┘
                │
                ▼
       ┌────────────────────┐
       │ Send notification  │
       │ "New subscription  │
       │ detected: Netflix" │
       │                    │
       │ [Review] [Confirm] │
       └────────────────────┘
```

### 5.2 From Email Forwarding

```
┌──────────────────────────┐
│ Email received at        │
│ user-uuid@receipts.      │
│ pulseguard.app           │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Parse email:             │
│ - From address           │
│ - Subject                │
│ - Body text              │
│ - Attachments            │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Classify email type:     │
│ - Receipt                │
│ - Invoice                │
│ - Renewal notice         │
│ - Marketing              │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Send to LLM for          │
│ extraction               │
└──────────┬───────────────┘
           │
           ▼
┌─────────────────────────┐
│ Extract:                │
│ - Service name          │
│ - Amount charged        │
│ - Charge date           │
│ - Next renewal date     │
│ - Is subscription?      │
└──────────┬──────────────┘
           │
      ┌────┴────┐
      │         │
      ▼         ▼
┌──────────┐ ┌──────────┐
│ Is       │ │ Not      │
│ subscription│ │ subscription│
└────┬─────┘ └──────────┘
     │           │
     ▼           └─[Store as receipt]
┌──────────────────────────┐
│ Create/update            │
│ subscription with        │
│ confidence: 0.85         │
│ (pending confirmation)   │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Notify user:             │
│ "Subscription detected   │
│ from email: Spotify $10" │
│                          │
│ [Confirm] [Not a sub]    │
└──────────────────────────┘
```

### 5.3 From Bank Transactions (Plaid)

```
┌──────────────────────┐
│ Daily job runs       │
│ (6am user timezone)  │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────────┐
│ Fetch transactions       │
│ from last 7 days (Plaid) │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ For each transaction:    │
│ Loop                     │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Check if merchant already│
│ tracked                  │
└──────────┬───────────────┘
           │
      ┌────┴────┐
      │         │
      ▼         ▼
┌──────────┐ ┌──────────┐
│ Known    │ │ New      │
└────┬─────┘ └─────┬────┘
     │             │
     ▼             ▼
┌──────────────┐ ┌────────────────┐
│ Update       │ │ Pattern        │
│ last charge  │ │ detection:     │
│ Check if     │ │ Look for past  │
│ amount       │ │ charges from   │
│ changed      │ │ this merchant  │
└──────────────┘ └────────┬───────┘
     │                    │
     │                    ▼
     │           ┌────────────────┐
     │           │ Found pattern? │
     │           └────┬───────────┘
     │                │
     │           ┌────┴────┐
     │           │         │
     │           ▼         ▼
     │      ┌────────┐ ┌──────┐
     │      │ Yes    │ │ No   │
     │      │ (2+ in │ │      │
     │      │ 60days)│ └──────┘
     │      └───┬────┘    │
     │          │         └─[End]
     │          ▼
     │  ┌──────────────────┐
     │  │ Calculate:       │
     │  │ - Frequency      │
     │  │ - Average amount │
     │  │ - Next charge    │
     │  │   prediction     │
     │  └────────┬─────────┘
     │           │
     │           ▼
     │  ┌────────────────────┐
     │  │ Create suggested   │
     │  │ subscription with  │
     │  │ confidence: 0.70   │
     │  └────────┬───────────┘
     │           │
     └───────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ Batch suggestions  │
        │ Send weekly digest │
        │ "3 new subscriptions│
        │ detected"          │
        │                    │
        │ [Review All]       │
        └────────────────────┘
```

---

## 6. Renewal Alert Flow

```
┌──────────────────────┐
│ Daily cron job       │
│ runs at 6am (user TZ)│
└──────────┬───────────┘
           │
           ▼
┌────────────────────────────┐
│ Query subscriptions with   │
│ renewal_date in 7, 3, or   │
│ 1 day(s)                   │
└──────────┬─────────────────┘
           │
           ▼
┌──────────────────────┐
│ For each subscription│
│ Loop                 │
└──────────┬───────────┘
           │
           ▼
┌────────────────────────┐
│ Calculate days until   │
│ renewal                │
└──────────┬─────────────┘
           │
    ┌──────┼──────┬──────┐
    │      │      │      │
    ▼      ▼      ▼      ▼
┌──────┐┌─────┐┌─────┐┌──────┐
│7 days││3 days││1 day││Other │
└───┬──┘└──┬──┘└──┬──┘└──────┘
    │      │      │      │
    │      │      │      └─[End]
    │      │      │
    └──────┴──────┘
           │
           ▼
┌──────────────────────────┐
│ Check if alert already   │
│ sent for this milestone  │
└──────────┬───────────────┘
           │
      ┌────┴────┐
      │         │
      ▼         ▼
┌──────────┐ ┌──────────┐
│ Already  │ │ Not yet  │
│ sent     │ │          │
└──────────┘ └─────┬────┘
     │             │
     └─[End]       ▼
           ┌────────────────┐
           │ Create notification│
           │ payload          │
           └────────┬─────────┘
                    │
                    ▼
           ┌─────────────────────┐
           │ Notification content:│
           │ Title: "Netflix renews│
           │ in 3 days"           │
           │ Body: "$22.99 will be│
           │ charged on Dec 15"   │
           │                      │
           │ Actions:             │
           │ - View subscription  │
           │ - Cancel instructions│
           │ - Snooze             │
           └────────┬─────────────┘
                    │
                    ▼
           ┌──────────────────┐
           │ Dispatch to      │
           │ notification     │
           │ channels         │
           └────────┬─────────┘
                    │
                    ▼
           ┌──────────────────┐
           │ Update           │
           │ last_alerted_at  │
           └──────────────────┘
```

---

## 7. AI Negotiation Assistant Flow

```
┌──────────────────────┐
│ User views bill      │
│ details              │
│                      │
│ Sees: "You're paying │
│ 25% above market"    │
│                      │
│ [Get Negotiation     │
│  Script]             │
└──────────┬───────────┘
           │
           ▼
┌────────────────────────┐
│ Load bill data +       │
│ market comparison      │
└──────────┬─────────────┘
           │
           ▼
┌──────────────────────────┐
│ Send to LLM with prompt: │
│ "Generate negotiation    │
│ email and phone script"  │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ LLM generates:           │
│ - Email template         │
│ - Phone script           │
│ - Key talking points     │
│ - Competitor leverage    │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Display negotiation page:│
│                          │
│ 📧 Email Script          │
│ [Copy to Clipboard]      │
│                          │
│ 📞 Phone Script          │
│ [View Full Script]       │
│                          │
│ 💡 Tips                  │
│ - Call retention dept    │
│ - Mention competitors    │
│                          │
│ Success Rate: 67%        │
│ Avg Savings: $22/mo      │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ User actions:            │
│ ○ Copy email             │
│ ○ Share script           │
│ ○ Mark negotiation done  │
│ ○ Track outcome          │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Outcome tracking:        │
│ "Did you negotiate?"     │
│ ○ Yes, saved $XX/mo      │
│ ○ Yes, no savings        │
│ ○ No, rejected           │
│ ○ Haven't tried yet      │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Store outcome for:       │
│ - Success rate tracking  │
│ - Improve AI prompts     │
│ - Show social proof      │
└──────────────────────────┘
```

---

## 8. Payment & Subscription Tier Flow

```
┌──────────────────────┐
│ User hits limit      │
│ (e.g., 5 monitors)   │
│                      │
│ Alert: "Upgrade to   │
│ Pro for 50 monitors" │
│                      │
│ [Upgrade]  [Cancel]  │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────────┐
│ Pricing page             │
│                          │
│ ┌──────┐┌──────┐┌──────┐│
│ │ Free ││ Pro  ││Premium││
│ │  $0  ││$9.99 ││$24.99││
│ └──────┘└──────┘└──────┘│
│                          │
│ Feature comparison table │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Select plan: Pro         │
│ Select billing:          │
│ ○ Monthly ($9.99)        │
│ ● Yearly ($99 - save 17%)│
│                          │
│ [Continue]               │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Stripe Checkout          │
│ (Hosted page)            │
│                          │
│ Card details entry       │
│ Billing address          │
│                          │
│ [Subscribe]              │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│ Process payment          │
│ (Stripe)                 │
└──────────┬───────────────┘
           │
      ┌────┴────┐
      │         │
      ▼         ▼
┌──────────┐ ┌────────┐
│ Success  │ │ Failed │
└────┬─────┘ └────┬───┘
     │            │
     ▼            ▼
┌─────────────┐ ┌──────────────┐
│Webhook from │ │ Show error   │
│Stripe       │ │ "Payment     │
│             │ │ declined"    │
│customer.    │ │              │
│subscription │ │ [Try Again]  │
│.created     │ └──────────────┘
└──────┬──────┘
       │
       ▼
┌────────────────────┐
│ Update user record │
│ - tier: "pro"      │
│ - status: "active" │
│ - start_date       │
│ - end_date         │
└──────┬─────────────┘
       │
       ▼
┌────────────────────┐
│ Unlock features:   │
│ - Increase limits  │
│ - Enable SMS       │
│ - Faster checks    │
└──────┬─────────────┘
       │
       ▼
┌────────────────────┐
│ Welcome notification│
│ "Welcome to Pro!"  │
│                    │
│ Benefits unlocked: │
│ - 50 monitors      │
│ - 5-min checks     │
│ - SMS alerts       │
│                    │
│ [Get Started]      │
└────────────────────┘
```

---

These comprehensive flow diagrams cover all major user journeys and technical processes in PulseGuard. Each flow is designed for optimal user experience while maintaining system reliability and scalability.

