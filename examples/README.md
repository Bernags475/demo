# PulseGuard Code Examples

This directory contains production-ready code examples demonstrating the core functionality of PulseGuard.

## Directory Structure

```
examples/
├── monitoring/
│   ├── playwright-monitor.ts          # Complete monitoring engine with Playwright
│   └── dom-diff-detection.ts          # Detect changes on dynamic websites
├── ai-analysis/
│   └── pdf-extraction.ts              # AI-powered bill extraction pipeline
├── notifications/
│   └── push-notification.ts           # Multi-channel notification system
├── subscription-detection/
│   └── pattern-recognition.ts         # Auto-detect subscriptions from transactions
└── README.md                          # This file
```

## Examples Overview

### 1. Monitoring Examples

#### `monitoring/playwright-monitor.ts`

Demonstrates the complete website monitoring flow:
- Browser automation with Playwright
- Proxy rotation and selection
- Multiple selector types (CSS, XPath, text pattern, screenshot)
- Authentication handling
- Error classification and retry logic
- Screenshot capture

**Key Features:**
- Stealth mode to avoid detection
- Smart proxy selection based on domain risk
- Encrypted credential storage
- Comprehensive error handling

**Usage:**
```typescript
import MonitoringEngine from './monitoring/playwright-monitor';

const engine = new MonitoringEngine();
const result = await engine.executeMonitor(monitor);

if (result.success) {
  console.log('Value:', result.value);
  // Compare with previous value and trigger notification if changed
} else {
  console.error('Error:', result.error);
  // Implement retry logic or alert user
}
```

#### `monitoring/dom-diff-detection.ts`

Handles dynamic websites where CSS classes change but structure remains:
- Structural hashing that ignores generated class names
- Text similarity calculation using Levenshtein distance
- Configurable comparison thresholds
- Filters out insignificant changes (formatting only)

**Usage:**
```typescript
import DOMDiffDetector from './monitoring/dom-diff-detection';

const detector = new DOMDiffDetector();

// Generate hash from current page
const currentHash = detector.generateStructuralHash(html, selector);

// Compare with previous state
const result = detector.detectChange(
  previousHash,
  currentHash,
  previousText,
  currentText,
  {
    ignoreCase: true,
    ignoreWhitespace: true,
    similarityThreshold: 0.95
  }
);

if (result.changed) {
  console.log('Significant change detected!');
  // Trigger notification
}
```

---

### 2. AI Analysis Examples

#### `ai-analysis/pdf-extraction.ts`

Complete pipeline for extracting structured data from bill documents:
- AWS Textract for OCR
- OpenAI GPT-4 for intelligent extraction
- Table and form detection
- Structured data validation
- Confidence scoring

**Pipeline Steps:**
1. **OCR:** Extract text from PDF/image using Textract
2. **Preprocessing:** Clean and format OCR output
3. **AI Extraction:** Use LLM with structured prompts to extract:
   - Provider information
   - Account details
   - Charges and fees
   - Subscription details
   - Renewal terms
4. **Validation:** Verify and format extracted data

**Usage:**
```typescript
import BillExtractionPipeline from './ai-analysis/pdf-extraction';

const pipeline = new BillExtractionPipeline();
const billData = await pipeline.extractBillData('bills/user-123/bill.pdf');

console.log('Provider:', billData.provider);
console.log('Amount:', billData.totalAmount);
console.log('Fees:', billData.fees);
console.log('Confidence:', billData.confidence);

// Store in database and trigger market comparison
```

**Key Features:**
- Handles poor-quality scans
- Extracts table data
- Identifies hidden fees
- Detects subscription terms
- Provides confidence scores for each field

---

### 3. Notification Examples

#### `notifications/push-notification.ts`

Multi-channel notification system supporting push, email, and SMS:
- Firebase Cloud Messaging (FCM) for push notifications
- SendGrid for email with dynamic templates
- Twilio for SMS
- Quiet hours handling
- Platform-specific optimizations (iOS, Android, Web)

**Features:**
- **Push Notifications:**
  - Platform-specific payloads (iOS vs Android)
  - Deep linking to app content
  - Rich notifications with actions
  - Badge management

- **Email:**
  - Dynamic templates with SendGrid
  - Personalization
  - Unsubscribe links
  - Responsive design

- **SMS:**
  - Concise message formatting (160 char optimization)
  - Cost tracking
  - Usage limits enforcement

**Usage:**
```typescript
import NotificationService from './notifications/push-notification';

const service = new NotificationService();

await service.send({
  userId: 'user-123',
  type: 'monitor_changed',
  title: 'iPhone 15 Pro Available!',
  body: 'Out of Stock → In Stock',
  data: {
    monitorId: 'monitor-456',
    monitorName: 'iPhone 15 Pro',
    valueBefore: 'Out of Stock',
    valueAfter: 'In Stock',
    url: 'https://apple.com/...'
  },
  channels: ['push', 'email'],
  priority: 'high'
});
```

**Quiet Hours:**
Automatically handles user quiet hours preferences:
- Buffers non-critical notifications
- Sends digest instead of individual notifications
- Critical alerts bypass quiet hours

---

### 4. Subscription Detection Examples

#### `subscription-detection/pattern-recognition.ts`

Automatically detect recurring subscriptions from bank transactions:
- Pattern recognition algorithm
- Merchant name normalization
- Frequency detection (weekly, monthly, quarterly, yearly)
- Confidence scoring
- Next charge prediction

**Algorithm:**
1. **Group Transactions:** Normalize and group by merchant name
2. **Analyze Patterns:** Look for consistent intervals between charges
3. **Determine Frequency:** Calculate average interval and variance
4. **Calculate Confidence:** Based on:
   - Number of transactions
   - Interval consistency
   - Amount consistency
5. **Predict Next Charge:** Based on detected frequency

**Usage:**
```typescript
import SubscriptionDetector from './subscription-detection/pattern-recognition';

const detector = new SubscriptionDetector();
const patterns = await detector.detectSubscriptions(transactions, 90);

for (const pattern of patterns) {
  if (pattern.confidence >= 0.8) {
    console.log('High-confidence subscription detected:');
    console.log(`  Merchant: ${pattern.merchant}`);
    console.log(`  Frequency: ${pattern.frequency}`);
    console.log(`  Amount: $${pattern.averageAmount.toFixed(2)}`);
    console.log(`  Next charge: ${pattern.nextExpectedDate.toLocaleDateString()}`);
    
    // Prompt user to confirm
    await promptUserConfirmation(pattern);
  }
}
```

**Merchant Normalization:**
Handles various merchant name formats:
- `"NETFLIX.COM"` → `"netflix"`
- `"AMZN PRIME"` → `"amazon prime"`
- `"SPOTIFY USA"` → `"spotify"`

---

## Implementation Notes

### Dependencies

Install required packages:

```bash
# Core monitoring
npm install playwright

# AWS services
npm install @aws-sdk/client-textract @aws-sdk/client-s3

# AI/LLM
npm install openai

# Notifications
npm install firebase-admin @sendgrid/mail twilio

# Utilities
npm install crypto
```

### Environment Variables

Required environment variables:

```env
# AWS
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
S3_BUCKET_NAME=pulseguard-bills

# OpenAI
OPENAI_API_KEY=sk-...

# Firebase
FIREBASE_PROJECT_ID=pulseguard-prod
FIREBASE_CLIENT_EMAIL=...
FIREBASE_PRIVATE_KEY=...

# SendGrid
SENDGRID_API_KEY=SG....

# Twilio
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+1...

# Encryption
MASTER_ENCRYPTION_KEY=... # 32-byte hex string
```

### Error Handling

All examples include comprehensive error handling:
- Try-catch blocks for external API calls
- Retry logic with exponential backoff
- Graceful degradation (fallback to simpler methods)
- Detailed error logging

### Testing

Each example can be tested independently:

```typescript
// Test monitoring engine
npm run test:monitoring

// Test AI extraction
npm run test:ai-extraction

// Test notifications
npm run test:notifications

// Test subscription detection
npm run test:subscription-detection
```

---

## Production Considerations

### 1. Monitoring Engine

**Rate Limiting:**
- Implement per-domain rate limits
- Use Redis to track request counts
- Queue jobs to avoid bursts

**Proxy Management:**
- Rotate proxies based on health scores
- Track domain-specific success rates
- Use higher-quality proxies for sensitive domains

**Cost Optimization:**
- Cache common pages
- Reuse browser instances
- Minimize screenshot storage

### 2. AI Extraction

**Cost Management:**
- OpenAI costs scale with usage
- Cache extracted data to avoid re-processing
- Use GPT-3.5-turbo for simple documents
- Reserve GPT-4 for complex cases

**Accuracy:**
- Fine-tune prompts based on real data
- Collect user feedback to improve extraction
- Maintain fallback to manual entry

### 3. Notifications

**Deliverability:**
- Monitor bounce rates and adjust
- Maintain email reputation (avoid spam)
- Handle unsubscribes properly

**Cost Control:**
- SMS is expensive - enforce usage limits
- Use push notifications as primary channel
- Email for detailed information

### 4. Subscription Detection

**Privacy:**
- Handle bank data with extreme care
- Encrypt at rest and in transit
- Comply with financial data regulations

**Accuracy:**
- Lower threshold may catch more, but increase false positives
- Higher threshold misses some, but higher precision
- Balance based on user feedback

---

## Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [OpenAI API Reference](https://platform.openai.com/docs)
- [AWS Textract Developer Guide](https://docs.aws.amazon.com/textract/)
- [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging)
- [SendGrid API](https://docs.sendgrid.com/)
- [Twilio SMS API](https://www.twilio.com/docs/sms)

---

## Support

For questions or issues with these examples, please:
1. Review the main documentation in `/docs`
2. Check existing GitHub issues
3. Contact the development team at dev@pulseguard.app

---

## License

These examples are provided as part of the PulseGuard technical documentation and are proprietary code examples for reference purposes.

