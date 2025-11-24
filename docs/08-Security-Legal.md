# Security & Legal Analysis

## PulseGuard - Compliance, Privacy, and Risk Management

**Version:** 1.0  
**Date:** November 24, 2025

---

## 1. Executive Summary

PulseGuard operates in a legally complex environment involving web scraping, personal financial data, and automated monitoring. This document outlines our approach to security, privacy compliance, legal risk mitigation, and ethical operations.

### Core Principles

1. **User Privacy First:** Encrypt sensitive data, minimal collection, transparent usage
2. **Legal Compliance:** Adhere to GDPR, CCPA, and regional data protection laws
3. **Ethical Scraping:** Respect robots.txt, rate limits, and website ToS where reasonable
4. **Liability Protection:** Clear terms placing monitoring responsibility on users
5. **Security By Design:** Defense in depth, regular audits, incident response readiness

---

## 2. Data Security Architecture

### 2.1 Data Classification

| Data Type | Sensitivity | Storage | Encryption |
|-----------|------------|---------|------------|
| Email addresses | Medium | PostgreSQL | At-rest (DB encryption) |
| Passwords | Critical | PostgreSQL | Hashed (bcrypt, salt rounds: 12) |
| Auth tokens | High | Redis | Encrypted + expiry |
| Monitor URLs | Low | PostgreSQL | None required |
| Login credentials (for monitors) | Critical | PostgreSQL | AES-256-GCM + key rotation |
| Bill documents | High | S3 | Server-side encryption (SSE-KMS) |
| Payment info | Critical | Not stored | Stripe PCI compliance |
| Bank credentials (Plaid) | Critical | Not stored | Plaid handles securely |

### 2.2 Encryption Standards

**At-Rest Encryption:**
```
- Database: AES-256 encryption for PostgreSQL (AWS RDS encryption)
- Object Storage: S3 Server-Side Encryption with AWS KMS
- Sensitive fields: Application-level encryption with AES-256-GCM
- Encryption keys: AWS KMS with automatic rotation (90 days)
```

**In-Transit Encryption:**
```
- HTTPS/TLS 1.3 for all API connections
- Certificate pinning for mobile apps
- Encrypted connections to database (SSL)
- VPN for internal service communication
```

**Application-Level Encryption:**
```javascript
// Example: Encrypting monitor credentials
import crypto from 'crypto';

function encryptCredentials(plaintext: string, masterKey: Buffer) {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv('aes-256-gcm', masterKey, iv);
  
  let encrypted = cipher.update(plaintext, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  const authTag = cipher.getAuthTag();
  
  return {
    iv: iv.toString('hex'),
    encrypted,
    authTag: authTag.toString('hex')
  };
}
```

### 2.3 Key Management

**Strategy:**
- Master encryption keys stored in AWS KMS
- Application never has direct access to keys
- Automatic key rotation every 90 days
- Key usage audited via CloudTrail
- Separate keys for production, staging, development

**Access Control:**
- Keys accessible only via IAM roles
- Multi-factor authentication required for key administration
- Principle of least privilege

---

## 3. Authentication & Access Control

### 3.1 Authentication Security

**Password Requirements:**
- Minimum 8 characters
- Must contain: uppercase, lowercase, number, symbol
- Compromised password check (HaveIBeenPwned API)
- Maximum 128 characters (prevent DoS)

**Password Storage:**
```javascript
import bcrypt from 'bcrypt';

async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12; // CPU-intensive, ~250ms
  return await bcrypt.hash(password, saltRounds);
}

async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}
```

**Multi-Factor Authentication (MFA):**
- Optional for free users
- Recommended prompt for paid users
- Required for admin access
- TOTP-based (Time-based One-Time Password)
- Backup codes provided

**Session Management:**
- JWT access tokens: 15-minute expiry
- Refresh tokens: 7-day expiry, stored in Redis
- Token rotation on refresh
- Device fingerprinting for anomaly detection
- Revoke all sessions on password change

### 3.2 Rate Limiting

**API Rate Limits:**
```
Free tier: 100 requests/hour
Pro tier: 1,000 requests/hour
Premium tier: 5,000 requests/hour

Burst allowance: 20% above limit for 60 seconds
```

**Authentication Rate Limits:**
```
Login attempts: 5 per 15 minutes per IP
Password reset: 3 per hour per email
Registration: 3 per hour per IP
```

**Protection Against:**
- Brute force attacks
- Credential stuffing
- DDoS attempts
- API abuse

### 3.3 Role-Based Access Control (RBAC)

**Roles:**
```
user: Standard customer
  - Full access to own resources
  - Cannot access other users' data
  
admin: Internal team member
  - Read access to all user data
  - Write access to system settings
  - Cannot delete user accounts without approval
  
support: Customer support agent
  - Read-only access to user data (audit logged)
  - Cannot view sensitive data (passwords, payment info)
  - Time-limited access tokens
  
system: Automated services
  - API-specific permissions
  - Cannot access user-facing endpoints
```

**Permission Checks:**
```javascript
function authorize(requiredPermission: string) {
  return async (req, res, next) => {
    const user = req.user;
    
    // Check permission
    if (!hasPermission(user, requiredPermission)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    // Audit log for sensitive operations
    if (isSensitiveOperation(requiredPermission)) {
      await auditLog({
        userId: user.id,
        action: requiredPermission,
        resource: req.params.id,
        timestamp: new Date()
      });
    }
    
    next();
  };
}
```

---

## 4. Privacy Compliance

### 4.1 GDPR Compliance (EU)

**Legal Basis for Processing:**
- **Consent:** User explicitly opts in
- **Contract:** Necessary to provide service
- **Legitimate Interest:** Security, fraud prevention

**User Rights Implementation:**

**Right to Access:**
```
GET /users/me/data-export

Returns JSON with all user data:
- Profile information
- Monitors
- Bills
- Subscriptions
- Activity logs
```

**Right to Erasure ("Right to be Forgotten"):**
```
DELETE /users/me

Process:
1. User confirms deletion (password required)
2. Grace period: 30 days (can be cancelled)
3. After 30 days:
   - Delete all personal data
   - Anonymize analytics data
   - Purge from backups within 90 days
   - Send confirmation email
```

**Right to Data Portability:**
```
User can download data in machine-readable format (JSON)
Includes: monitors, bills, subscriptions, preferences
```

**Right to Object:**
```
Users can opt-out of:
- Marketing emails
- Analytics tracking
- Data used for AI training
```

**Data Processing Agreement (DPA):**
- Provided to all EU users
- Outlines data handling practices
- Lists sub-processors (AWS, Stripe, OpenAI, etc.)

**Data Protection Officer (DPO):**
- Designate once >250 employees or processing sensitive data at scale
- Contact: dpo@pulseguard.app

### 4.2 CCPA Compliance (California)

**Disclosure Requirements:**
- Privacy policy discloses all categories of data collected
- Third parties we share data with listed
- Business purpose for each category

**Consumer Rights:**

**Right to Know:**
```
Users can request:
- What personal information we collect
- Sources of that information
- Business purpose for collection
- Third parties we share with
```

**Right to Delete:**
- Same implementation as GDPR

**Right to Opt-Out of Sale:**
- We don't sell personal information
- "Do Not Sell My Personal Information" link in footer (not applicable, but present for transparency)

**Non-Discrimination:**
- No different pricing or service levels for exercising rights
- Premium features gated by subscription, not data permissions

### 4.3 Other Jurisdictions

**Brazil (LGPD):** Similar to GDPR, same implementation covers compliance

**Canada (PIPEDA):** Consent-based, already compliant

**Australia (Privacy Act):** Notification of breaches, handled in incident response

---

## 5. Web Scraping Legal Considerations

### 5.1 Legal Landscape

**Key Court Cases:**
- **hiQ Labs v. LinkedIn (2019):** Public data scraping generally legal
- **QVC v. Resultly (2021):** Repeated ToS violations can be actionable
- **Meta v. Bright Data (ongoing):** Proxy-based scraping under scrutiny

**Current Legal Status:**
- ✅ Scraping publicly available data: Generally legal (US)
- ⚠️ Violating Terms of Service: Civil liability possible
- ⚠️ Circumventing technical barriers: CFAA risk (US)
- ❌ Accessing unauthorized accounts: Computer Fraud and Abuse Act (US)

### 5.2 Risk Mitigation Strategies

**1. User Responsibility Model**

Our Terms of Service state:
```
"You are responsible for ensuring your use of monitoring 
complies with applicable laws and the terms of service of 
monitored websites. PulseGuard provides a tool; you control 
how it's used."
```

**Legal Theory:**
- Tool provider, not direct infringer
- Similar to VPN, web browser, proxy providers
- User bears liability for misuse

**2. Technical Safeguards**

**Respect robots.txt (optional setting):**
```javascript
async function checkRobotsTxt(url: string): Promise<boolean> {
  const robotsUrl = new URL('/robots.txt', url).href;
  const response = await fetch(robotsUrl);
  const robotsTxt = await response.text();
  
  // Parse and check if user-agent is disallowed
  // If disallowed, warn user or block (based on settings)
  return isAllowed(robotsTxt, url);
}
```

**Rate limiting per domain:**
```javascript
const domainLimits = {
  'example.com': {
    requestsPerMinute: 10,
    concurrent: 2
  }
};

// Prevent overwhelming target servers
```

**User-Agent identification:**
```
User-Agent: PulseGuard/1.0 (+https://pulseguard.app/bot)

Landing page explains:
- What PulseGuard is
- How to contact us
- How to block our bot (robots.txt)
```

**3. Jurisdictional Strategy**

**Incorporate in:** Delaware, USA (favorable business law)

**Operate from:** US-based servers initially

**Block in high-risk jurisdictions:**
- Countries with strict scraping laws (if identified)
- Can implement geographic restrictions via IP blocking

**4. Insurance**

**Coverage:**
- General Liability: $2M
- Cyber Liability: $1M (data breach, privacy violations)
- Errors & Omissions: $1M (professional liability)

### 5.3 Specific Website Policies

**High-Risk Sites (recommend users exercise caution):**
- Banking websites (use official APIs via Plaid instead)
- Government websites (.gov)
- Medical portals (HIPAA concerns)
- Sites with explicit anti-scraping ToS

**Moderate-Risk Sites (allow with warnings):**
- E-commerce (Amazon, eBay)
- Social media (LinkedIn, Facebook)
- Ticketing platforms (Ticketmaster, StubHub)

**Low-Risk Sites (generally safe):**
- Public news sites
- Open data portals
- Company career pages
- Public listings (Craigslist, etc.)

**UI Warning Example:**
```
⚠️ Important Notice

This website's Terms of Service may restrict 
automated access. By creating this monitor, 
you confirm you have reviewed and accept 
responsibility for compliance.

☐ I understand and accept

[Continue] [Cancel]
```

---

## 6. Financial Data Handling

### 6.1 PCI DSS Compliance

**Our Approach:** We don't store payment card data directly

**Stripe Integration:**
- Stripe is PCI DSS Level 1 certified
- Stripe.js used for card collection (card data never touches our servers)
- Stripe Checkout for hosted payment pages
- Webhooks for subscription management

**What We Store:**
- Stripe Customer ID: `cus_ABC123`
- Subscription ID: `sub_XYZ789`
- Last 4 digits of card (from Stripe)
- Card brand (Visa, Mastercard, etc.)

**What We Never Store:**
- Full card numbers
- CVV/CVC codes
- Card expiration dates (only via Stripe)

### 6.2 Bank Connection Security (Plaid)

**Plaid's Role:**
- Licensed financial services provider
- Banks credentials stored by Plaid, not PulseGuard
- OAuth-based where supported
- PCI DSS and SOC 2 Type II certified

**Our Implementation:**
```javascript
// Initialize Plaid Link
const plaidConfig = {
  token: linkToken, // One-time use token from backend
  onSuccess: async (publicToken) => {
    // Exchange public token for access token (backend only)
    await exchangeToken(publicToken);
    // We store: Plaid access token (encrypted)
    // We never see: Bank username/password
  }
};
```

**Data Access:**
- Read-only access to transactions
- User can revoke at any time via Plaid or bank
- 90-day transaction history only

### 6.3 Regulatory Compliance

**Know Your Customer (KYC):** Not required (we don't custody funds or provide financial advice)

**Anti-Money Laundering (AML):** Not applicable (no money transmission)

**Financial Services Licensing:**
- Not required in most jurisdictions (informational service only)
- Not providing investment advice
- Not acting as financial institution

**Disclosure:**
```
PulseGuard is a monitoring and informational service. 
We do not provide financial, legal, or tax advice. 
Consult a professional for personalized guidance.
```

---

## 7. Incident Response Plan

### 7.1 Data Breach Response

**Detection:**
- Automated monitoring (AWS GuardDuty, Sentry)
- Anomaly detection (unusual access patterns)
- Employee reporting
- Researcher disclosure

**Response Workflow:**

**Phase 1: Containment (0-2 hours)**
1. Isolate affected systems
2. Revoke compromised credentials
3. Activate incident response team
4. Preserve evidence (logs, snapshots)

**Phase 2: Assessment (2-24 hours)**
1. Determine scope: What data was accessed?
2. Identify affected users
3. Assess legal notification requirements
4. Engage legal counsel

**Phase 3: Notification (24-72 hours)**
1. Notify affected users via email
2. GDPR: Within 72 hours to supervisory authority
3. CCPA: Without unreasonable delay
4. Public disclosure if >500 users affected

**Phase 4: Remediation (1-4 weeks)**
1. Patch vulnerability
2. Password resets for affected accounts
3. Security audit
4. Update security practices

**Phase 5: Post-Incident (4+ weeks)**
1. Post-mortem report
2. Implement improvements
3. User compensation if appropriate
4. Regulatory follow-up

### 7.2 Notification Templates

**User Notification Email:**
```
Subject: Important Security Notice - PulseGuard Account

Dear [Name],

We are writing to inform you of a security incident that 
may have affected your PulseGuard account.

What Happened:
[Brief description]

What Information Was Involved:
[List of data types]

What We're Doing:
- [Actions taken]
- [Security improvements]

What You Should Do:
- Reset your password immediately
- Enable two-factor authentication
- Monitor your accounts for suspicious activity

We take your security seriously and sincerely apologize 
for this incident.

If you have questions: security@pulseguard.app

Sincerely,
PulseGuard Security Team
```

### 7.3 Security Audits

**Schedule:**
- Internal security review: Quarterly
- Third-party penetration test: Annually
- Code security scan: Every release (automated)
- Dependency vulnerability scan: Weekly (Snyk, Dependabot)

**Bug Bounty Program (Phase 2):**
- HackerOne or Bugcrowd platform
- Rewards: $100-$5,000 based on severity
- Responsible disclosure policy
- Safe harbor for researchers

---

## 8. Terms of Service

### 8.1 Key Provisions

**User Conduct:**
```
Users agree NOT to:
- Use the service for illegal purposes
- Violate third-party intellectual property rights
- Access unauthorized computer systems
- Resell or redistribute the service
- Reverse engineer the platform
- Use the service to harm others
```

**Monitoring Responsibility:**
```
You are solely responsible for:
- Ensuring your monitoring complies with applicable laws
- Compliance with terms of service of monitored websites
- Accuracy of information you provide
- Security of your account credentials
```

**Liability Limitation:**
```
PULSEGUARD IS PROVIDED "AS IS" WITHOUT WARRANTIES.

We are not liable for:
- Missed notifications or monitoring failures
- Financial losses from missed opportunities
- Consequences of acting on monitored information
- Third-party websites' actions

Maximum liability: Amount paid in last 12 months
```

**Indemnification:**
```
You agree to indemnify PulseGuard against claims 
arising from your use of the service, including 
violations of third-party rights or applicable laws.
```

**Dispute Resolution:**
```
Governing Law: Delaware, USA
Arbitration: Binding arbitration for disputes >$10,000
Small Claims: Either party may pursue small claims court
Class Action Waiver: No class actions or representative actions
```

### 8.2 Privacy Policy

**Key Sections:**
1. **What We Collect:** Email, usage data, bill documents, etc.
2. **How We Use It:** Provide service, improve product, support
3. **Who We Share With:** Service providers (AWS, Stripe, OpenAI), never sell
4. **Your Rights:** Access, delete, port, opt-out
5. **Security:** Encryption, access controls, audits
6. **Cookies:** Analytics, authentication, preferences
7. **Children:** No users under 13 (COPPA compliance)
8. **Changes:** 30-day notice for material changes

**Transparency:**
- Plain language (no legalese where possible)
- Readability: 9th-grade reading level
- Updated date clearly visible
- Change log maintained

---

## 9. Content & Intellectual Property

### 9.1 User-Generated Content

**Who Owns What:**
- User owns: Monitor configurations, uploaded bills, notes
- PulseGuard owns: Platform, code, design, aggregated data

**License to PulseGuard:**
```
You grant us a limited license to:
- Store and process your data to provide the service
- Use aggregated, anonymized data to improve our AI
- Display your content back to you
- Create backups

We will NOT:
- Sell your personal data
- Use your bills for marketing
- Share your data with competitors
```

### 9.2 Our IP Protection

**Trademarks:**
- "PulseGuard" name and logo (register with USPTO)
- Protect against confusingly similar names

**Copyright:**
- Platform code (proprietary)
- UI designs
- Marketing materials

**Patents:**
- Consider patent for unique AI bill analysis methods (Phase 2)
- Defensive patent strategy (prevent competitor patents)

**Open Source:**
- Dependencies properly licensed (MIT, Apache 2.0)
- License compliance scanning (FOSSA, Black Duck)
- Contribute back to community where appropriate

---

## 10. International Considerations

### 10.1 Geographic Expansion Strategy

**Phase 1: North America**
- USA (primary market)
- Canada (similar legal framework)

**Phase 2: Europe**
- GDPR compliance already built-in
- Translate app and docs to major languages
- Register with local data protection authorities if needed

**Phase 3: Asia-Pacific**
- Australia (Privacy Act compliance)
- Singapore (PDPA compliance)
- Consider local partnerships for market entry

**Phase 4: Latin America**
- Brazil (LGPD compliance)
- Mexico
- Argentina

**Restricted Markets:**
- China (censorship, data localization requirements)
- Russia (strict data laws)
- Countries under sanctions

### 10.2 Data Residency

**Current:** All data stored in US (AWS us-east-1)

**Future:**
- EU users: Option to store data in EU region (AWS eu-west-1)
- Compliance with data localization laws
- Cross-region replication for redundancy

---

## 11. Ethical AI & Algorithmic Fairness

### 11.1 AI Transparency

**Bill Analysis AI:**
- Disclose when AI is used
- Show confidence scores
- Allow user correction (feedback loop)
- Explain decisions: "We flagged this fee because..."

**Negotiation Scripts:**
- Clearly AI-generated
- User reviews before sending
- Track success rates honestly
- No false promises

### 11.2 Bias Prevention

**Training Data:**
- Diverse dataset (different providers, regions, demographics)
- Regular audits for bias
- Avoid discriminatory patterns

**Market Comparisons:**
- Regional adjustments (NYC ≠ rural Kansas)
- Don't penalize low-income users with worse data
- Transparency in "market average" calculation

### 11.3 Data Use for AI Training

**User Control:**
```
Settings > Privacy > Data Usage

☐ Allow PulseGuard to use my data to improve 
  AI accuracy (anonymized)

Your data will be:
- Stripped of personal identifiers
- Used only to improve extraction accuracy
- Never sold or shared externally
```

**Opt-In Required:**
- Default: Opt-out (EU users)
- Default: Opt-in prompt (US users)

---

## 12. Employee & Contractor Security

### 12.1 Access Controls

**Production Access:**
- Limited to DevOps team (2-3 people)
- MFA required
- Audit logged
- Time-limited tokens (4-hour expiry)

**Customer Data Access:**
- Support team: Read-only, audit logged
- Requires ticket number and user consent
- No access to passwords, payment info, or monitor credentials

**Development Environment:**
- Separate from production
- Synthetic data only (no real user data)
- Sanitized data dumps for debugging (PII removed)

### 12.2 Training

**Security Training:**
- Onboarding: Security basics, phishing awareness
- Annual: Refresher, new threats
- Ad-hoc: After incidents

**Privacy Training:**
- GDPR/CCPA requirements
- Handling customer data
- Incident reporting

### 12.3 Background Checks

- Criminal background checks for employees with data access
- International checks for remote workers
- Re-verification every 2 years

---

## 13. Third-Party Risk Management

### 13.1 Vendor Security Review

**Critical Vendors:**
- AWS (infrastructure): SOC 2, ISO 27001, PCI DSS
- Stripe (payments): PCI DSS Level 1
- OpenAI (AI): SOC 2 Type II
- Twilio (SMS): SOC 2, ISO 27001
- SendGrid (email): SOC 2, ISO 27001

**Review Process:**
1. Security questionnaire
2. Compliance certificates verification
3. Contract terms (DPA, SLA)
4. Ongoing monitoring

### 13.2 Data Processing Agreements (DPAs)

**Required for GDPR:**
- Signed DPA with each sub-processor
- List maintained in privacy policy
- Users notified of changes

**Key Terms:**
- Data only used for specified purposes
- Adequate security measures
- Deletion upon termination
- Audit rights

---

## 14. Monitoring & Logging

### 14.1 Security Logging

**What We Log:**
- Authentication events (success, failure, location)
- API requests (endpoint, user, timestamp, IP)
- Data access (especially sensitive data)
- Configuration changes
- Errors and exceptions

**What We Don't Log:**
- Passwords (even hashed)
- Full credit card numbers
- Sensitive monitor credentials

**Retention:**
- Security logs: 1 year
- Access logs: 90 days
- Error logs: 30 days

### 14.2 Monitoring & Alerting

**Security Alerts:**
- Multiple failed logins from same IP
- Access from new country/device
- Unusual API usage patterns
- Database query anomalies
- AWS GuardDuty findings

**Incident Response:**
- PagerDuty for critical alerts
- Slack channel for non-critical
- On-call rotation (24/7 coverage for production)

---

## 15. Summary & Recommendations

### 15.1 Critical Actions (Pre-Launch)

- [ ] Implement end-to-end encryption for sensitive data
- [ ] Security audit by third party
- [ ] Finalize Terms of Service and Privacy Policy
- [ ] Legal review by attorney specialized in tech/privacy
- [ ] Obtain cyber liability insurance
- [ ] Set up incident response procedures
- [ ] Employee security training
- [ ] GDPR/CCPA compliance verification

### 15.2 Ongoing (Post-Launch)

- [ ] Quarterly security reviews
- [ ] Annual penetration testing
- [ ] Privacy policy updates as features added
- [ ] Monitor legal landscape for scraping regulations
- [ ] Respond to user data requests within SLA
- [ ] Security patch management (weekly)

### 15.3 Legal Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Website sues for ToS violation | Medium | Medium | User liability model, insurance |
| Data breach | Low | Critical | Strong security, encryption, insurance |
| GDPR violation | Low | High | Compliance program, DPO, audits |
| Patent infringement | Low | Medium | Prior art search, defensive patents |
| User misuse | Medium | Medium | Clear ToS, monitoring, ban bad actors |

**Overall Risk Level:** Moderate - Manageable with proper precautions

---

This security and legal analysis provides a comprehensive framework for operating PulseGuard responsibly and mitigating risks. Regular review and updates are essential as the legal landscape evolves.

