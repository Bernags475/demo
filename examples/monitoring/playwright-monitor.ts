/**
 * Website Monitoring Job - Playwright Implementation
 * 
 * This example demonstrates how to execute a website monitoring job
 * using Playwright for browser automation.
 */

import { chromium, Browser, Page } from 'playwright';
import { ProxyManager } from '../utils/proxy-manager';
import { Monitor } from '../types';

interface MonitorResult {
  success: boolean;
  value?: string;
  error?: string;
  executionTime: number;
  screenshotUrl?: string;
}

class MonitoringEngine {
  private proxyManager: ProxyManager;
  
  constructor() {
    this.proxyManager = new ProxyManager();
  }

  /**
   * Execute a monitor check
   */
  async executeMonitor(monitor: Monitor): Promise<MonitorResult> {
    const startTime = Date.now();
    let browser: Browser | null = null;
    let page: Page | null = null;

    try {
      // Select appropriate proxy based on domain and monitor history
      const proxy = await this.proxyManager.selectProxy(
        monitor.url,
        monitor.id,
        monitor.errorCount
      );

      // Launch browser with proxy and stealth settings
      browser = await chromium.launch({
        headless: true,
        proxy: proxy ? {
          server: proxy.server,
          username: proxy.username,
          password: proxy.password
        } : undefined,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-blink-features=AutomationControlled',
        ]
      });

      // Create context with realistic settings
      const context = await browser.newContext({
        userAgent: this.getRandomUserAgent(),
        viewport: { width: 1920, height: 1080 },
        locale: 'en-US',
        timezoneId: 'America/New_York',
        permissions: [],
        extraHTTPHeaders: monitor.customHeaders || {}
      });

      page = await context.newPage();

      // Set timeout
      page.setDefaultTimeout(monitor.waitForTimeout || 30000);

      // Handle authentication if required
      if (monitor.requiresAuth && monitor.authCredentials) {
        await this.handleAuthentication(page, monitor);
      }

      // Navigate to URL
      await page.goto(monitor.url, {
        waitUntil: 'networkidle',
        timeout: 30000
      });

      // Wait for custom selector if specified
      if (monitor.waitForSelector) {
        await page.waitForSelector(monitor.waitForSelector, {
          timeout: 10000
        });
      }

      // Extract value based on selector type
      let value: string;
      switch (monitor.selectorType) {
        case 'css':
          value = await this.extractCSSValue(page, monitor.selectorValue);
          break;
        case 'xpath':
          value = await this.extractXPathValue(page, monitor.selectorValue);
          break;
        case 'text':
          value = await this.extractTextPattern(page, monitor.selectorValue);
          break;
        case 'screenshot':
          value = await this.extractScreenshotRegion(page, monitor.screenshotRegion);
          break;
        default:
          throw new Error(`Unknown selector type: ${monitor.selectorType}`);
      }

      // Take screenshot for debugging
      const screenshotUrl = await this.captureScreenshot(page, monitor.id);

      // Record success with proxy
      await this.proxyManager.recordSuccess(proxy, monitor.url);

      const executionTime = Date.now() - startTime;

      return {
        success: true,
        value,
        executionTime,
        screenshotUrl
      };

    } catch (error) {
      const executionTime = Date.now() - startTime;
      
      // Record failure for proxy health tracking
      if (proxy) {
        await this.proxyManager.recordFailure(
          proxy,
          monitor.url,
          error.name
        );
      }

      // Classify error for retry logic
      const errorType = this.classifyError(error);

      return {
        success: false,
        error: error.message,
        executionTime
      };

    } finally {
      // Cleanup
      if (page) await page.close();
      if (browser) await browser.close();
    }
  }

  /**
   * Extract value using CSS selector
   */
  private async extractCSSValue(page: Page, selector: string): Promise<string> {
    const element = await page.waitForSelector(selector, {
      timeout: 10000,
      state: 'visible'
    });

    if (!element) {
      throw new Error(`Element not found: ${selector}`);
    }

    // Get text content
    const value = await element.textContent();
    return value?.trim() || '';
  }

  /**
   * Extract value using XPath
   */
  private async extractXPathValue(page: Page, xpath: string): Promise<string> {
    const elements = await page.locator(`xpath=${xpath}`).all();
    
    if (elements.length === 0) {
      throw new Error(`No elements found for XPath: ${xpath}`);
    }

    const value = await elements[0].textContent();
    return value?.trim() || '';
  }

  /**
   * Extract value using text pattern (regex)
   */
  private async extractTextPattern(page: Page, pattern: string): Promise<string> {
    const bodyText = await page.textContent('body');
    const regex = new RegExp(pattern);
    const match = bodyText?.match(regex);
    
    if (!match) {
      throw new Error(`Pattern not found: ${pattern}`);
    }

    return match[0];
  }

  /**
   * Extract screenshot region and calculate hash
   */
  private async extractScreenshotRegion(
    page: Page,
    region: { x: number; y: number; width: number; height: number }
  ): Promise<string> {
    const screenshot = await page.screenshot({
      clip: region,
      type: 'png'
    });

    // Calculate hash for comparison
    const crypto = require('crypto');
    const hash = crypto.createHash('md5').update(screenshot).digest('hex');
    
    // Store screenshot for visual comparison
    await this.storeScreenshot(screenshot, hash);

    return hash;
  }

  /**
   * Handle website authentication
   */
  private async handleAuthentication(page: Page, monitor: Monitor): Promise<void> {
    // Decrypt credentials
    const credentials = this.decryptCredentials(monitor.authCredentials);

    // Navigate to login page (if different from monitor URL)
    if (monitor.loginUrl) {
      await page.goto(monitor.loginUrl);
    }

    // Fill in credentials
    await page.fill(monitor.usernameSelector || 'input[type="email"]', credentials.username);
    await page.fill(monitor.passwordSelector || 'input[type="password"]', credentials.password);

    // Click login button
    await page.click(monitor.loginButtonSelector || 'button[type="submit"]');

    // Wait for navigation
    await page.waitForNavigation({ waitUntil: 'networkidle' });

    // Verify login success (check for logged-in indicator)
    const isLoggedIn = await page.isVisible(monitor.loggedInIndicator || '.user-menu');
    
    if (!isLoggedIn) {
      throw new Error('Authentication failed');
    }
  }

  /**
   * Capture screenshot for debugging
   */
  private async captureScreenshot(page: Page, monitorId: string): Promise<string> {
    const timestamp = Date.now();
    const filename = `${monitorId}-${timestamp}.png`;
    const path = `/tmp/${filename}`;

    await page.screenshot({
      path,
      fullPage: false
    });

    // Upload to S3 (implementation not shown)
    const s3Url = await this.uploadToS3(path, filename);
    
    return s3Url;
  }

  /**
   * Get random user agent to avoid detection
   */
  private getRandomUserAgent(): string {
    const userAgents = [
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Safari/605.1.15'
    ];

    return userAgents[Math.floor(Math.random() * userAgents.length)];
  }

  /**
   * Classify error for retry logic
   */
  private classifyError(error: Error): string {
    if (error.message.includes('timeout')) return 'TIMEOUT';
    if (error.message.includes('403')) return 'FORBIDDEN';
    if (error.message.includes('429')) return 'RATE_LIMITED';
    if (error.message.includes('CAPTCHA') || error.message.includes('captcha')) return 'CAPTCHA';
    if (error.message.includes('not found')) return 'SELECTOR_NOT_FOUND';
    return 'UNKNOWN';
  }

  /**
   * Decrypt stored credentials
   */
  private decryptCredentials(encrypted: string): { username: string; password: string } {
    // Implementation using encryption service
    // See encryption example in another file
    throw new Error('Not implemented');
  }

  /**
   * Upload screenshot to S3
   */
  private async uploadToS3(localPath: string, filename: string): Promise<string> {
    // S3 upload implementation
    throw new Error('Not implemented');
  }

  /**
   * Store screenshot for visual comparison
   */
  private async storeScreenshot(buffer: Buffer, hash: string): Promise<void> {
    // Store implementation
    throw new Error('Not implemented');
  }
}

export default MonitoringEngine;

