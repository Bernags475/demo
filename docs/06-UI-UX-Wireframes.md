# UI/UX Wireframes

## PulseGuard - Screen Designs & User Interface

**Version:** 1.0  
**Date:** November 24, 2025

---

## 1. Design System

### Color Palette

**Primary Colors:**
- Primary Blue: `#3B82F6` (Action buttons, active states)
- Primary Dark: `#1E40AF` (Headers, emphasis)
- Success Green: `#10B981` (Successful monitors, savings)
- Warning Orange: `#F59E0B` (Upcoming renewals, cautions)
- Danger Red: `#EF4444` (Errors, critical alerts)

**Neutral Colors:**
- Gray 50: `#F9FAFB` (Backgrounds)
- Gray 100: `#F3F4F6` (Card backgrounds)
- Gray 300: `#D1D5DB` (Borders)
- Gray 600: `#4B5563` (Secondary text)
- Gray 900: `#111827` (Primary text)

**Semantic Colors:**
- Info: `#3B82F6`
- Success: `#10B981`
- Warning: `#F59E0B`
- Error: `#EF4444`

### Typography

**Font Family:** Inter (system fallback: -apple-system, BlinkMacSystemFont, "Segoe UI")

**Sizes:**
- H1: 32px/bold - Page titles
- H2: 24px/semibold - Section headers
- H3: 20px/semibold - Card titles
- Body: 16px/regular - Main content
- Small: 14px/regular - Secondary info
- Caption: 12px/regular - Timestamps, metadata

### Spacing

- XS: 4px
- SM: 8px
- MD: 16px
- LG: 24px
- XL: 32px
- 2XL: 48px

### Components

- Border Radius: 8px (cards), 4px (buttons)
- Shadows: 
  - Small: `0 1px 3px rgba(0,0,0,0.1)`
  - Medium: `0 4px 6px rgba(0,0,0,0.1)`
  - Large: `0 10px 15px rgba(0,0,0,0.1)`

---

## 2. Onboarding Screens

### 2.1 Splash / Welcome Screen

```
┌────────────────────────────────────────┐
│                                        │
│                                        │
│           📊 [PulseGuard Logo]         │
│                                        │
│         Never miss a change,           │
│         never overpay again            │
│                                        │
│                                        │
│  ○ ○ ○  [Pagination dots]              │
│                                        │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │    Get Started                   │  │
│  └──────────────────────────────────┘  │
│                                        │
│       Already have an account?         │
│              Sign In                   │
│                                        │
└────────────────────────────────────────┘
```

### 2.2 Sign Up Screen

```
┌────────────────────────────────────────┐
│  [← Back]          Sign Up             │
├────────────────────────────────────────┤
│                                        │
│  Create your account                   │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │ 📧 Email                         │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │ 🔒 Password                      │  │
│  └──────────────────────────────────┘  │
│  Password must be 8+ characters       │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │ 👤 First Name                    │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │ 👤 Last Name                     │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ☑ I agree to Terms & Privacy Policy  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │         Create Account           │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ────────────  OR  ────────────        │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │  🔵 Continue with Google         │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │  🍎 Continue with Apple          │  │
│  └──────────────────────────────────┘  │
│                                        │
└────────────────────────────────────────┘
```

### 2.3 Feature Introduction (Carousel)

**Slide 1: Monitor Websites**
```
┌────────────────────────────────────────┐
│                                        │
│                                        │
│          [Illustration:                │
│           Browser with                 │
│           highlighted element]         │
│                                        │
│                                        │
│        Monitor Any Website             │
│                                        │
│   Track prices, availability,          │
│   and changes in real-time             │
│                                        │
│   ● ○ ○                                │
│                                        │
│                          [Next →]      │
│                                        │
└────────────────────────────────────────┘
```

**Slide 2: Analyze Bills**
```
┌────────────────────────────────────────┐
│                                        │
│                                        │
│          [Illustration:                │
│           Document with AI             │
│           scanning lines]              │
│                                        │
│                                        │
│        AI-Powered Bill Analysis        │
│                                        │
│   Detect overpayments and get          │
│   negotiation scripts                  │
│                                        │
│   ○ ● ○                                │
│                                        │
│         [← Back]      [Next →]         │
│                                        │
└────────────────────────────────────────┘
```

**Slide 3: Manage Subscriptions**
```
┌────────────────────────────────────────┐
│                                        │
│                                        │
│          [Illustration:                │
│           Calendar with                │
│           renewal reminders]           │
│                                        │
│                                        │
│      Never Forget a Renewal            │
│                                        │
│   Auto-detect subscriptions and        │
│   get alerts before charges            │
│                                        │
│   ○ ○ ●                                │
│                                        │
│         [← Back]    [Get Started]      │
│                                        │
└────────────────────────────────────────┘
```

---

## 3. Main Dashboard

### 3.1 Dashboard (With Data)

```
┌────────────────────────────────────────┐
│  ☰              PulseGuard        👤   │
├────────────────────────────────────────┤
│                                        │
│  Good morning, John! 👋                │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  🔔 2 monitors changed             ││
│  │  ⚠️ 1 renewal in 3 days           ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌──────────────┬──────────────────┐  │
│  │   Active     │    Paused        │  │
│  │   Monitors   │    Monitors      │  │
│  │      12      │        2         │  │
│  └──────────────┴──────────────────┘  │
│                                        │
│  Recent Activity                       │
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 🟢 iPhone 15 Availability          ││
│  │    Out of Stock → In Stock         ││
│  │    2 minutes ago                   ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 🔵 Flight to NYC                   ││
│  │    $450 → $389                     ││
│  │    15 minutes ago                  ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 🟡 Gym Membership Slot             ││
│  │    Full → 1 spot available         ││
│  │    1 hour ago                      ││
│  └────────────────────────────────────┘│
│                                        │
│  [View All Activity]                   │
│                                        │
├────────────────────────────────────────┤
│  🔍  📊  💰  ⚙️  [Bottom Nav]          │
└────────────────────────────────────────┘
```

### 3.2 Dashboard (Empty State)

```
┌────────────────────────────────────────┐
│  ☰              PulseGuard        👤   │
├────────────────────────────────────────┤
│                                        │
│  Welcome to PulseGuard! 👋             │
│                                        │
│  Let's get you started                 │
│                                        │
│  ┌────────────────────────────────────┐│
│  │         [Illustration:             ││
│  │          Empty state]              ││
│  │                                    ││
│  │   You haven't created any          ││
│  │   monitors yet                     ││
│  │                                    ││
│  │   ┌──────────────────────────────┐ ││
│  │   │   + Create Your First        │ ││
│  │   │     Monitor                  │ ││
│  │   └──────────────────────────────┘ ││
│  └────────────────────────────────────┘│
│                                        │
│  Quick Actions                         │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  📊 Create Monitor                 ││
│  │  Track any website element         ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │  📄 Upload Bill                    ││
│  │  Get AI analysis & savings tips    ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │  💳 Add Subscription               ││
│  │  Track renewals & costs            ││
│  └────────────────────────────────────┘│
│                                        │
├────────────────────────────────────────┤
│  🔍  📊  💰  ⚙️  [Bottom Nav]          │
└────────────────────────────────────────┘
```

---

## 4. Monitor Screens

### 4.1 Monitor List

```
┌────────────────────────────────────────┐
│  [← Back]         Monitors      [+ Add]│
├────────────────────────────────────────┤
│                                        │
│  [🔍 Search monitors...]               │
│                                        │
│  Filter: [All ▼] [Active] [Paused]    │
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 🟢 iPhone 15 Pro Availability      ││
│  │    apple.com/shop/buy-iphone       ││
│  │    Last checked: 2 min ago         ││
│  │    In Stock                    [>] ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 🔵 PS5 Console Price               ││
│  │    amazon.com/PlayStation-5        ││
│  │    Last checked: 5 min ago         ││
│  │    $499.99                     [>] ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 🟡 NYC → LAX Flight                ││
│  │    united.com/booking              ││
│  │    Last checked: 10 min ago        ││
│  │    $389                        [>] ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │ ⏸️ Concert Tickets (Paused)        ││
│  │    ticketmaster.com/event          ││
│  │    Paused 2 days ago           [>] ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 🔴 Bitcoin Price (Error)           ││
│  │    coinbase.com/bitcoin            ││
│  │    Failed 3 times              [>] ││
│  └────────────────────────────────────┘│
│                                        │
├────────────────────────────────────────┤
│  🔍  📊  💰  ⚙️                         │
└────────────────────────────────────────┘
```

### 4.2 Monitor Details

```
┌────────────────────────────────────────┐
│  [← Back]     Monitor Details    [⋮]  │
├────────────────────────────────────────┤
│                                        │
│  iPhone 15 Pro Availability            │
│  apple.com/shop/buy-iphone             │
│                                        │
│  Status: 🟢 Active                     │
│  Check interval: Every 5 minutes       │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Current Value                     ││
│  │  In Stock                          ││
│  │  Last updated: 2 minutes ago       ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Performance                       ││
│  │  Successful checks: 1,234          ││
│  │  Failed checks: 3                  ││
│  │  Uptime: 99.7%                     ││
│  └────────────────────────────────────┘│
│                                        │
│  Change History            [View All] │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Nov 24, 10:30 AM                  ││
│  │  Out of Stock → In Stock           ││
│  │  [📸 Screenshot]                   ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Nov 23, 2:15 PM                   ││
│  │  In Stock → Out of Stock           ││
│  │  [📸 Screenshot]                   ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌──────────────────────────────────┐  │
│  │         ⏸️ Pause Monitor          │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │         ✏️ Edit Monitor           │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │         🗑️ Delete Monitor         │  │
│  └──────────────────────────────────┘  │
│                                        │
└────────────────────────────────────────┘
```

### 4.3 Create Monitor - URL Entry

```
┌────────────────────────────────────────┐
│  [× Cancel]    New Monitor       [1/5] │
├────────────────────────────────────────┤
│                                        │
│  Enter the website URL                 │
│  you want to monitor                   │
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 🌐 Website URL                     ││
│  │                                    ││
│  │ https://                           ││
│  └────────────────────────────────────┘│
│                                        │
│  Popular examples:                     │
│                                        │
│  • Track product availability          │
│  • Monitor price changes               │
│  • Watch for open appointments         │
│  • Catch ticket drops                  │
│  • Follow flight prices                │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Or try these templates:           ││
│  │                                    ││
│  │  Amazon Product  →                 ││
│  │  Flight Price    →                 ││
│  │  Event Tickets   →                 ││
│  └────────────────────────────────────┘│
│                                        │
│                                        │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │           Continue               │  │
│  └──────────────────────────────────┘  │
│                                        │
└────────────────────────────────────────┘
```

### 4.4 Create Monitor - Element Selection

```
┌────────────────────────────────────────┐
│  [← Back]      New Monitor       [2/5] │
├────────────────────────────────────────┤
│                                        │
│  Select the element to monitor         │
│                                        │
│  Choose your method:                   │
│                                        │
│  ● Click on element (Recommended)      │
│  ○ Enter CSS selector                  │
│  ○ Enter XPath                         │
│  ○ Select screen region                │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │     Load Page & Select Element   │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ────────────  OR  ────────────        │
│                                        │
│  For advanced users:                   │
│                                        │
│  ┌────────────────────────────────────┐│
│  │ Selector Type: [CSS ▼]            ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │ .availability-message              ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌──────────────────────────────────┐  │
│  │          Test Selector           │  │
│  └──────────────────────────────────┘  │
│                                        │
│  💡 Tip: Use the visual selector       │
│     for best results                   │
│                                        │
└────────────────────────────────────────┘
```

### 4.5 Create Monitor - Visual Selector Overlay

```
┌────────────────────────────────────────┐
│  [× Exit]      Tap element to select   │
├────────────────────────────────────────┤
│                                        │
│  ┌────────────────────────────────────┐│
│  │  [Website loaded in WebView]       ││
│  │                                    ││
│  │  Apple iPhone 15 Pro               ││
│  │                                    ││
│  │  $999.00                           ││
│  │                                    ││
│  │  ┌──────────────────────┐          ││
│  │  │ [Highlighted box     │          ││
│  │  │  around element]     │          ││
│  │  │  ✓ In Stock          │          ││
│  │  └──────────────────────┘          ││
│  │                                    ││
│  │  Colors: Titanium, Blue, Black    ││
│  │                                    ││
│  └────────────────────────────────────┘│
│                                        │
│  ✓ Element selected: .availability    │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │         Confirm Selection        │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │         Try Different Element    │  │
│  └──────────────────────────────────┘  │
│                                        │
└────────────────────────────────────────┘
```

### 4.6 Create Monitor - Test Results

```
┌────────────────────────────────────────┐
│  [← Back]      New Monitor       [3/5] │
├────────────────────────────────────────┤
│                                        │
│  Testing your monitor...               │
│                                        │
│  ┌────────────────────────────────────┐│
│  │                                    ││
│  │       ✅ Test Successful!          ││
│  │                                    ││
│  │  We found the element and          ││
│  │  extracted this value:             ││
│  │                                    ││
│  │  ┌──────────────────────────────┐  ││
│  │  │                              │  ││
│  │  │        In Stock              │  ││
│  │  │                              │  ││
│  │  └──────────────────────────────┘  ││
│  │                                    ││
│  │  Execution time: 1.2 seconds       ││
│  │                                    ││
│  │  [View Screenshot]                 ││
│  │                                    ││
│  └────────────────────────────────────┘│
│                                        │
│  This looks good! ✓                    │
│                                        │
│  You'll be notified when this value    │
│  changes.                              │
│                                        │
│                                        │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │           Continue               │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │           Test Again             │  │
│  └──────────────────────────────────┘  │
│                                        │
└────────────────────────────────────────┘
```

### 4.7 Create Monitor - Configuration

```
┌────────────────────────────────────────┐
│  [← Back]      New Monitor       [4/5] │
├────────────────────────────────────────┤
│                                        │
│  Configure your monitor                │
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 📝 Monitor Name                    ││
│  │ iPhone 15 Pro Availability         ││
│  └────────────────────────────────────┘│
│                                        │
│  Check Frequency                       │
│                                        │
│  ○ Every hour      (Free)              │
│  ● Every 5 minutes (Pro)               │
│  ○ Every minute    (Premium)           │
│  ○ Every 10 seconds (Premium)          │
│                                        │
│  Notifications                         │
│                                        │
│  ☑ Push notifications                  │
│  ☑ Email                               │
│  ☐ SMS (Pro/Premium only) 🔒           │
│                                        │
│  Advanced Options              [Show]  │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  • Use proxy                       ││
│  │  • Wait for JavaScript to load     ││
│  │  • Ignore case sensitivity         ││
│  │  • Ignore whitespace changes       ││
│  └────────────────────────────────────┘│
│                                        │
│  ⚡ Your plan allows:                  │
│     • 50 total monitors                │
│     • 23 remaining                     │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │           Continue               │  │
│  └──────────────────────────────────┘  │
│                                        │
└────────────────────────────────────────┘
```

### 4.8 Create Monitor - Review & Create

```
┌────────────────────────────────────────┐
│  [← Back]      New Monitor       [5/5] │
├────────────────────────────────────────┤
│                                        │
│  Review your monitor                   │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Name:                             ││
│  │  iPhone 15 Pro Availability        ││
│  │                                    ││
│  │  URL:                              ││
│  │  apple.com/shop/buy-iphone         ││
│  │                                    ││
│  │  Element:                          ││
│  │  .availability-message             ││
│  │                                    ││
│  │  Current Value:                    ││
│  │  In Stock                          ││
│  │                                    ││
│  │  Check Frequency:                  ││
│  │  Every 5 minutes                   ││
│  │                                    ││
│  │  Notifications:                    ││
│  │  Push, Email                       ││
│  └────────────────────────────────────┘│
│                                        │
│  [View Screenshot]                     │
│                                        │
│  Your monitor is ready! We'll check    │
│  this page every 5 minutes and notify  │
│  you of any changes.                   │
│                                        │
│                                        │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │    ✨ Create Monitor              │  │
│  └──────────────────────────────────┘  │
│                                        │
└────────────────────────────────────────┘
```

---

## 5. Bill Analysis Screens

### 5.1 Bills List

```
┌────────────────────────────────────────┐
│  [← Back]          Bills        [+ Add]│
├────────────────────────────────────────┤
│                                        │
│  [🔍 Search bills...]                  │
│                                        │
│  Filter: [All ▼] [Utilities] [Telecom]│
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 📄 Electric Company                ││
│  │    Nov 2025 • $145.67              ││
│  │    ⚠️ 25% above average        [>] ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 📄 Internet Service                ││
│  │    Nov 2025 • $79.99               ││
│  │    ✓ Good rate                 [>] ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 📄 Cell Phone Bill                 ││
│  │    Nov 2025 • $85.00               ││
│  │    ⚠️ 15% above average        [>] ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │ 🔄 Home Insurance (Processing...)  ││
│  │    Nov 2025 • Analyzing            ││
│  │    [Progress bar: ████░░░░] 60%    ││
│  └────────────────────────────────────┘│
│                                        │
│  Total Monthly: $310.66                │
│  Potential Savings: $67.50/month       │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │    💰 View Savings Opportunities │  │
│  └──────────────────────────────────┘  │
│                                        │
├────────────────────────────────────────┤
│  🔍  📊  💰  ⚙️                         │
└────────────────────────────────────────┘
```

### 5.2 Bill Upload

```
┌────────────────────────────────────────┐
│  [× Cancel]      Upload Bill           │
├────────────────────────────────────────┤
│                                        │
│  How would you like to upload?         │
│                                        │
│  ┌────────────────────────────────────┐│
│  │                                    ││
│  │         📷                         ││
│  │                                    ││
│  │    Take a Photo                    ││
│  │                                    ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │                                    ││
│  │         🖼️                          ││
│  │                                    ││
│  │    Choose from Gallery             ││
│  │                                    ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │                                    ││
│  │         📄                         ││
│  │                                    ││
│  │    Select PDF                      ││
│  │                                    ││
│  └────────────────────────────────────┘│
│                                        │
│  Supported formats:                    │
│  PDF, JPG, PNG, HEIC (max 10MB)        │
│                                        │
│  💡 Tip: Make sure text is clear       │
│     and readable for best results      │
│                                        │
└────────────────────────────────────────┘
```

### 5.3 Bill Details

```
┌────────────────────────────────────────┐
│  [← Back]     Electric Bill       [⋮]  │
├────────────────────────────────────────┤
│                                        │
│  Electric Company                      │
│  Account #123456                       │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Nov 2025          Due: Nov 20     ││
│  │                                    ││
│  │  $145.67                           ││
│  │                                    ││
│  │  ⚠️ 25% above market average       ││
│  │  Estimated overpayment: $29/mo     ││
│  └────────────────────────────────────┘│
│                                        │
│  [View Original Document]              │
│                                        │
│  Charges Breakdown                     │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Electricity (450 kWh)     $67.50  ││
│  │  Distribution Charge       $45.20  ││
│  │  Regulatory Fee            $12.97  ││
│  │  ⚠️ Late Payment Fee       $20.00  ││
│  └────────────────────────────────────┘│
│                                        │
│  Market Comparison                     │
│                                        │
│  Your rate: $145.67/month              │
│  Market average: $116.50/month         │
│  You're in the 78th percentile         │
│                                        │
│  Cheaper Alternatives         [View 5] │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Green Energy Co                   ││
│  │  $115.00/month • Save $30.67/mo    ││
│  │  ⭐ 4.5 • Annual savings: $368     ││
│  │  [Learn More]                      ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌──────────────────────────────────┐  │
│  │  💬 Get Negotiation Script       │  │
│  └──────────────────────────────────┘  │
│                                        │
└────────────────────────────────────────┘
```

### 5.4 Negotiation Script

```
┌────────────────────────────────────────┐
│  [← Back]   Negotiation Assistant      │
├────────────────────────────────────────┤
│                                        │
│  Electric Company                      │
│  Account #123456                       │
│                                        │
│  Current: $145.67/mo                   │
│  Target: $116.50/mo (market avg)       │
│  Potential savings: $29/mo ($348/year) │
│                                        │
│  📧 Email Script          [Copy]       │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Subject: Rate Review Request      ││
│  │                                    ││
│  │  Dear Electric Company,            ││
│  │                                    ││
│  │  I have been a loyal customer for  ││
│  │  [X years] and recently noticed my ││
│  │  monthly bill has increased to     ││
│  │  $145.67. After researching...     ││
│  │                                    ││
│  │  [Scroll for full text]            ││
│  └────────────────────────────────────┘│
│                                        │
│  📞 Phone Script         [View Full]   │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Opening:                          ││
│  │  "Hi, I'm calling about account    ││
│  │  #123456. I've noticed my bill..." ││
│  │                                    ││
│  │  Key Points:                       ││
│  │  • Mention loyalty                 ││
│  │  • Reference market rate           ││
│  │  • Ask about promotions            ││
│  └────────────────────────────────────┘│
│                                        │
│  💡 Success Tips                       │
│                                        │
│  • Call retention department           │
│  • Be polite but firm                  │
│  • Mention you're considering switching│
│  • Ask if there are better plans       │
│                                        │
│  📊 Success Rate: 67%                  │
│     Average Savings: $22.50/month      │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │  ✅ Mark as Negotiated           │  │
│  └──────────────────────────────────┘  │
│                                        │
└────────────────────────────────────────┘
```

---

## 6. Subscription Screens

### 6.1 Subscriptions Dashboard

```
┌────────────────────────────────────────┐
│  [← Back]    Subscriptions      [+ Add]│
├────────────────────────────────────────┤
│                                        │
│  ┌──────────────┬──────────────────┐   │
│  │   Monthly    │     Yearly       │   │
│  │   $147.89    │   $1,774.68      │   │
│  └──────────────┴──────────────────┘   │
│                                        │
│  💰 Potential Savings: $45/month       │
│                                        │
│  ⚠️ Upcoming Renewals (3)      [View] │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Netflix Premium                   ││
│  │  Renews in 3 days • $22.99         ││
│  │  [Remind Me] [Cancel]              ││
│  └────────────────────────────────────┘│
│                                        │
│  Active Subscriptions                  │
│                                        │
│  Streaming (4) • $58.96/month          │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  🎬 Netflix Premium         $22.99 ││
│  │     Renews Dec 15                  ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │  🎵 Spotify Family          $15.99 ││
│  │     Renews Dec 1                   ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │  📺 Hulu (No Ads)           $14.99 ││
│  │     Renews Dec 8                   ││
│  └────────────────────────────────────┘│
│                                        │
│  Software (3) • $45.00/month  [View 3] │
│  Utilities (2) • $43.93/month [View 2] │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │  📊 View Full Analytics          │  │
│  └──────────────────────────────────┘  │
│                                        │
├────────────────────────────────────────┤
│  🔍  📊  💰  ⚙️                         │
└────────────────────────────────────────┘
```

### 6.2 Subscription Details

```
┌────────────────────────────────────────┐
│  [← Back]     Netflix Premium     [⋮]  │
├────────────────────────────────────────┤
│                                        │
│  🎬 Netflix Premium                    │
│  netflix.com                           │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  $22.99 / month                    ││
│  │                                    ││
│  │  Next Renewal: Dec 15, 2025        ││
│  │  ⚠️ In 3 days                      ││
│  └────────────────────────────────────┘│
│                                        │
│  Status: 🟢 Active                     │
│  Category: Streaming                   │
│  Started: Jan 15, 2024                 │
│  Detection: Bank transaction (98%)     │
│                                        │
│  💰 Lifetime Cost                      │
│  ┌────────────────────────────────────┐│
│  │  Total spent: $505.78              ││
│  │  22 payments since Jan 2024        ││
│  │                                    ││
│  │  Projected costs:                  ││
│  │  • Next year: $275.88              ││
│  │  • 5 years: $1,379.40              ││
│  └────────────────────────────────────┘│
│                                        │
│  💡 Alternatives Available             │
│  ┌────────────────────────────────────┐│
│  │  Hulu + Disney+ Bundle             ││
│  │  $19.99/mo • Save $3/mo ($36/year) ││
│  │  [Learn More]                      ││
│  └────────────────────────────────────┘│
│                                        │
│  Payment History           [View All]  │
│  Nov 2025: $22.99                      │
│  Oct 2025: $22.99                      │
│  Sep 2025: $22.99                      │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │  📝 Edit Subscription            │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │  ❌ Cancel with Netflix          │  │
│  └──────────────────────────────────┘  │
│                                        │
└────────────────────────────────────────┘
```

### 6.3 Subscription Analytics

```
┌────────────────────────────────────────┐
│  [← Back]      Analytics               │
├────────────────────────────────────────┤
│                                        │
│  Subscription Overview                 │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  Total Active: 12                  ││
│  │  Monthly: $147.89                  ││
│  │  Yearly: $1,774.68                 ││
│  │  Lifetime: $5,234.56               ││
│  └────────────────────────────────────┘│
│                                        │
│  Spending by Category                  │
│  ┌────────────────────────────────────┐│
│  │  [Donut Chart]                     ││
│  │                                    ││
│  │  🎬 Streaming    40% ($58.96)      ││
│  │  💻 Software     30% ($45.00)      ││
│  │  🏋️ Fitness      20% ($29.99)      ││
│  │  📰 News         10% ($13.94)      ││
│  └────────────────────────────────────┘│
│                                        │
│  Spending Trend                        │
│  ┌────────────────────────────────────┐│
│  │  [Line Chart showing monthly       ││
│  │   spending over last 12 months]    ││
│  └────────────────────────────────────┘│
│                                        │
│  💰 Savings Opportunities              │
│                                        │
│  ┌────────────────────────────────────┐│
│  │  ⚠️ 3 subscriptions can be cheaper ││
│  │     Potential savings: $45/month   ││
│  │     [View Recommendations]         ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │  💡 Unused: Gym Membership         ││
│  │     No activity in 60 days         ││
│  │     Wasting: $49.99/month          ││
│  │     [Review]                       ││
│  └────────────────────────────────────┘│
│                                        │
│  Renewal Calendar          [View Full] │
│  Dec 1: Spotify ($15.99)               │
│  Dec 8: Hulu ($14.99)                  │
│  Dec 15: Netflix ($22.99)              │
│                                        │
└────────────────────────────────────────┘
```

---

## 7. Settings & Profile Screens

### 7.1 Settings Main

```
┌────────────────────────────────────────┐
│  [← Back]        Settings              │
├────────────────────────────────────────┤
│                                        │
│  ┌────────────────────────────────────┐│
│  │  👤 JD                             ││
│  │  John Doe                          ││
│  │  john.doe@email.com                ││
│  │  Pro Plan                      [>] ││
│  └────────────────────────────────────┘│
│                                        │
│  Account                               │
│  ┌────────────────────────────────────┐│
│  │  👤 Profile                    [>] ││
│  └────────────────────────────────────┘│
│  ┌────────────────────────────────────┐│
│  │  🔔 Notifications              [>] ││
│  └────────────────────────────────────┘│
│  ┌────────────────────────────────────┐│
│  │  💳 Subscription & Billing     [>] ││
│  └────────────────────────────────────┘│
│                                        │
│  App                                   │
│  ┌────────────────────────────────────┐│
│  │  🌙 Dark Mode              [Toggle]││
│  └────────────────────────────────────┘│
│  ┌────────────────────────────────────┐│
│  │  🔒 Security                   [>] ││
│  └────────────────────────────────────┘│
│  ┌────────────────────────────────────┐│
│  │  📊 Usage & Storage            [>] ││
│  └────────────────────────────────────┘│
│                                        │
│  Support                               │
│  ┌────────────────────────────────────┐│
│  │  ❓ Help & FAQ                 [>] ││
│  └────────────────────────────────────┘│
│  ┌────────────────────────────────────┐│
│  │  💬 Contact Support            [>] ││
│  └────────────────────────────────────┘│
│  ┌────────────────────────────────────┐│
│  │  📄 Terms & Privacy            [>] ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌──────────────────────────────────┐  │
│  │         🚪 Log Out               │  │
│  └──────────────────────────────────┘  │
│                                        │
│  Version 1.0.0 (Build 123)             │
│                                        │
├────────────────────────────────────────┤
│  🔍  📊  💰  ⚙️                         │
└────────────────────────────────────────┘
```

### 7.2 Notification Settings

```
┌────────────────────────────────────────┐
│  [← Back]    Notification Settings     │
├────────────────────────────────────────┤
│                                        │
│  Push Notifications                    │
│  ┌────────────────────────────────────┐│
│  │  Enable Push       [✓ ON]          ││
│  └────────────────────────────────────┘│
│                                        │
│  ☑ Monitor changes                     │
│  ☑ Subscription renewals               │
│  ☑ Bill analysis complete              │
│  ☐ Tips & recommendations              │
│  ☐ Product updates                     │
│                                        │
│  Email                                 │
│  ┌────────────────────────────────────┐│
│  │  Enable Email      [✓ ON]          ││
│  └────────────────────────────────────┘│
│                                        │
│  ☑ Monitor changes                     │
│  ☑ Subscription renewals               │
│  ☐ Bill analysis complete              │
│  ☑ Weekly digest                       │
│  ☑ Monthly report                      │
│  ☐ Marketing emails                    │
│                                        │
│  SMS 📱 (Pro/Premium only)             │
│  ┌────────────────────────────────────┐│
│  │  Enable SMS        [✓ ON]          ││
│  └────────────────────────────────────┘│
│                                        │
│  ☑ Monitor changes (critical only)     │
│  ☑ Subscription renewals (3 days)      │
│                                        │
│  💡 23/50 SMS credits used this month  │
│                                        │
│  Quiet Hours                           │
│  ┌────────────────────────────────────┐│
│  │  Enable            [✓ ON]          ││
│  └────────────────────────────────────┘│
│                                        │
│  From: [10:00 PM ▼]  To: [8:00 AM ▼]  │
│  ☑ Except critical alerts              │
│  ☐ Apply to all channels               │
│                                        │
└────────────────────────────────────────┘
```

### 7.3 Subscription & Billing

```
┌────────────────────────────────────────┐
│  [← Back]   Subscription & Billing     │
├────────────────────────────────────────┤
│                                        │
│  Current Plan                          │
│  ┌────────────────────────────────────┐│
│  │  ⭐ Pro Plan                       ││
│  │  $9.99 / month                     ││
│  │                                    ││
│  │  Next billing: Dec 24, 2025        ││
│  │  Started: Oct 1, 2025              ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌──────────────────────────────────┐  │
│  │     ⬆️ Upgrade to Premium         │  │
│  └──────────────────────────────────┘  │
│                                        │
│  Your Usage                            │
│  ┌────────────────────────────────────┐│
│  │  Monitors: 23 / 50      ████░     ││
│  │  Bills: 8 / 100         █░░░░     ││
│  │  SMS: 23 / 50           ████░     ││
│  └────────────────────────────────────┘│
│                                        │
│  Payment Method                        │
│  ┌────────────────────────────────────┐│
│  │  💳 •••• 4242                      ││
│  │  Expires 12/26              [Edit] ││
│  └────────────────────────────────────┘│
│                                        │
│  Billing History           [View All]  │
│  Nov 24, 2025 - $9.99                  │
│  Oct 24, 2025 - $9.99                  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │  📄 View Invoices                │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │  ❌ Cancel Subscription          │  │
│  └──────────────────────────────────┘  │
│                                        │
│  💡 Refer friends and get 1 month free!│
│  ┌──────────────────────────────────┐  │
│  │  🎁 Get Referral Link            │  │
│  └──────────────────────────────────┘  │
│                                        │
└────────────────────────────────────────┘
```

---

## 8. Paywall & Upgrade Screens

### 8.1 Limit Reached Paywall

```
┌────────────────────────────────────────┐
│  [× Close]                             │
├────────────────────────────────────────┤
│                                        │
│  ⚠️ Limit Reached                      │
│                                        │
│  You've created 5 monitors             │
│  (Free plan limit)                     │
│                                        │
│  ┌────────────────────────────────────┐│
│  │                                    ││
│  │  Upgrade to Pro and get:           ││
│  │                                    ││
│  │  ✓ 50 monitors                     ││
│  │  ✓ 5-minute checks                 ││
│  │  ✓ SMS notifications               ││
│  │  ✓ Priority support                ││
│  │  ✓ API access                      ││
│  │                                    ││
│  │  Only $9.99/month                  ││
│  │  or $99/year (save 17%)            ││
│  │                                    ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌──────────────────────────────────┐  │
│  │    ⭐ Upgrade to Pro              │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │    See All Plans                 │  │
│  └──────────────────────────────────┘  │
│                                        │
│  ✨ 7-day free trial available         │
│     Cancel anytime                     │
│                                        │
└────────────────────────────────────────┘
```

### 8.2 Pricing Page

```
┌────────────────────────────────────────┐
│  [× Close]       Choose Your Plan      │
├────────────────────────────────────────┤
│                                        │
│  [ Monthly ]  [ Yearly - Save 17% ]    │
│                                        │
│  ┌──────────┬──────────┬──────────┐    │
│  │   Free   │   Pro    │ Premium  │    │
│  ├──────────┼──────────┼──────────┤    │
│  │   $0     │  $9.99   │  $24.99  │    │
│  │          │  /month  │  /month  │    │
│  ├──────────┼──────────┼──────────┤    │
│  │ 5        │ 50       │ 200      │    │
│  │ monitors │ monitors │ monitors │    │
│  │          │          │          │    │
│  │ Hourly   │ 5-min    │ 10-sec   │    │
│  │ checks   │ checks   │ checks   │    │
│  │          │          │          │    │
│  │ 10 bills │ 100 bills│ Unlimited│    │
│  │ /month   │ /month   │ bills    │    │
│  │          │          │          │    │
│  │ Push &   │ +SMS     │ +SMS     │    │
│  │ Email    │ (50/mo)  │ (500/mo) │    │
│  │          │          │          │    │
│  │ ─        │ API      │ API +    │    │
│  │          │ access   │ webhooks │    │
│  │          │          │          │    │
│  │ ─        │ ─        │ Dedicated│    │
│  │          │          │ proxies  │    │
│  ├──────────┼──────────┼──────────┤    │
│  │ Current  │[Upgrade] │[Upgrade] │    │
│  │   Plan   │          │          │    │
│  └──────────┴──────────┴──────────┘    │
│                                        │
│  ✨ All paid plans include:            │
│  • Priority customer support           │
│  • Advanced analytics                  │
│  • Export to CSV                       │
│  • 7-day free trial                    │
│                                        │
└────────────────────────────────────────┘
```

---

These wireframes provide a comprehensive view of every major screen in the PulseGuard application. The design emphasizes clarity, ease of use, and quick access to key features while maintaining a modern, professional aesthetic.

