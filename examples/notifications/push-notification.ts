/**
 * Multi-Channel Notification System
 * 
 * This example demonstrates sending notifications across
 * push, email, and SMS channels with proper formatting.
 */

import admin from 'firebase-admin';
import sgMail from '@sendgrid/mail';
import twilio from 'twilio';

interface NotificationPayload {
  userId: string;
  type: string;
  title: string;
  body: string;
  data: Record<string, any>;
  channels: ('push' | 'email' | 'sms')[];
  priority: 'low' | 'normal' | 'high' | 'critical';
}

interface UserPreferences {
  pushEnabled: boolean;
  emailEnabled: boolean;
  smsEnabled: boolean;
  quietHours: {
    enabled: boolean;
    startTime: string; // "22:00"
    endTime: string; // "08:00"
  };
}

class NotificationService {
  private twilioClient: twilio.Twilio;

  constructor() {
    // Initialize Firebase Admin
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n')
      })
    });

    // Initialize SendGrid
    sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

    // Initialize Twilio
    this.twilioClient = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );
  }

  /**
   * Send notification across all enabled channels
   */
  async send(payload: NotificationPayload): Promise<{
    push?: { success: boolean; messageId?: string; error?: string };
    email?: { success: boolean; messageId?: string; error?: string };
    sms?: { success: boolean; messageId?: string; error?: string };
  }> {
    // Load user preferences
    const preferences = await this.getUserPreferences(payload.userId);

    // Check quiet hours
    if (this.isQuietHours(preferences) && payload.priority !== 'critical') {
      // Buffer for digest instead
      await this.bufferForDigest(payload);
      return {};
    }

    // Dispatch to all requested channels in parallel
    const results = await Promise.allSettled([
      payload.channels.includes('push') && preferences.pushEnabled
        ? this.sendPush(payload)
        : Promise.resolve({ success: true, skipped: true }),
        
      payload.channels.includes('email') && preferences.emailEnabled
        ? this.sendEmail(payload)
        : Promise.resolve({ success: true, skipped: true }),
        
      payload.channels.includes('sms') && preferences.smsEnabled
        ? this.sendSMS(payload)
        : Promise.resolve({ success: true, skipped: true })
    ]);

    return {
      push: results[0].status === 'fulfilled' ? results[0].value : { success: false, error: results[0].reason },
      email: results[1].status === 'fulfilled' ? results[1].value : { success: false, error: results[1].reason },
      sms: results[2].status === 'fulfilled' ? results[2].value : { success: false, error: results[2].reason }
    };
  }

  /**
   * Send push notification via Firebase Cloud Messaging
   */
  private async sendPush(payload: NotificationPayload): Promise<{
    success: boolean;
    messageId?: string;
    error?: string;
  }> {
    try {
      // Get user's device tokens
      const tokens = await this.getUserDeviceTokens(payload.userId);

      if (tokens.length === 0) {
        return { success: false, error: 'No device tokens found' };
      }

      // Construct FCM message
      const message = {
        notification: {
          title: payload.title,
          body: payload.body
        },
        data: {
          type: payload.type,
          ...payload.data,
          clickAction: this.generateDeepLink(payload)
        },
        tokens
      };

      // Add platform-specific options
      const messageWithPlatformOptions = {
        ...message,
        android: {
          priority: this.mapPriorityToAndroid(payload.priority),
          notification: {
            sound: 'default',
            channelId: 'pulseguard-alerts',
            color: '#3B82F6',
            icon: 'notification_icon'
          }
        },
        apns: {
          payload: {
            aps: {
              sound: 'default',
              badge: 1,
              alert: {
                title: payload.title,
                body: payload.body
              },
              'mutable-content': 1 // Enable notification service extension
            }
          }
        },
        webpush: {
          notification: {
            icon: '/icon-192x192.png',
            badge: '/badge-96x96.png',
            vibrate: [200, 100, 200]
          }
        }
      };

      // Send message
      const response = await admin.messaging().sendMulticast(messageWithPlatformOptions);

      // Handle invalid tokens
      if (response.failureCount > 0) {
        await this.cleanupInvalidTokens(tokens, response.responses);
      }

      return {
        success: response.successCount > 0,
        messageId: response.responses[0]?.messageId
      };

    } catch (error) {
      console.error('Push notification error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Send email via SendGrid
   */
  private async sendEmail(payload: NotificationPayload): Promise<{
    success: boolean;
    messageId?: string;
    error?: string;
  }> {
    try {
      const user = await this.getUser(payload.userId);
      const template = this.getEmailTemplate(payload.type);

      const msg = {
        to: user.email,
        from: {
          email: 'alerts@pulseguard.app',
          name: 'PulseGuard'
        },
        subject: payload.title,
        templateId: template.id,
        dynamicTemplateData: {
          firstName: user.firstName,
          title: payload.title,
          body: payload.body,
          ...payload.data,
          actionUrl: this.generateWebLink(payload),
          unsubscribeUrl: `https://app.pulseguard.app/settings/notifications?token=${user.unsubscribeToken}`
        }
      };

      const response = await sgMail.send(msg);

      return {
        success: true,
        messageId: response[0].headers['x-message-id']
      };

    } catch (error) {
      console.error('Email notification error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Send SMS via Twilio
   */
  private async sendSMS(payload: NotificationPayload): Promise<{
    success: boolean;
    messageId?: string;
    error?: string;
  }> {
    try {
      const user = await this.getUser(payload.userId);

      if (!user.phoneNumber) {
        return { success: false, error: 'No phone number on file' };
      }

      // Format SMS message (keep it short)
      const message = this.formatSMS(payload);

      const response = await this.twilioClient.messages.create({
        to: user.phoneNumber,
        from: process.env.TWILIO_PHONE_NUMBER,
        body: message
      });

      // Track SMS usage for billing
      await this.incrementSMSUsage(payload.userId);

      return {
        success: true,
        messageId: response.sid
      };

    } catch (error) {
      console.error('SMS notification error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Format SMS message (max 160 chars recommended)
   */
  private formatSMS(payload: NotificationPayload): string {
    const templates = {
      monitor_changed: `PulseGuard: ${payload.data.monitorName} changed! ${payload.data.valueBefore} → ${payload.data.valueAfter}. View: ${payload.data.url}`,
      
      subscription_renewal: `PulseGuard: ${payload.data.subscriptionName} renews in ${payload.data.daysUntil} days ($${payload.data.amount}). Reply CANCEL for help.`,
      
      bill_analysis: `PulseGuard: Your ${payload.data.provider} bill analysis is ready. Potential savings: $${payload.data.savings}/mo.`,
      
      default: `PulseGuard: ${payload.title}. ${payload.body}`
    };

    return templates[payload.type] || templates.default;
  }

  /**
   * Check if in quiet hours
   */
  private isQuietHours(preferences: UserPreferences): boolean {
    if (!preferences.quietHours.enabled) return false;

    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const { startTime, endTime } = preferences.quietHours;

    // Handle overnight quiet hours (e.g., 22:00 to 08:00)
    if (startTime > endTime) {
      return currentTime >= startTime || currentTime < endTime;
    }

    // Handle same-day quiet hours (e.g., 13:00 to 15:00)
    return currentTime >= startTime && currentTime < endTime;
  }

  /**
   * Buffer notification for digest instead of immediate send
   */
  private async bufferForDigest(payload: NotificationPayload): Promise<void> {
    // Store in Redis with TTL of 1 hour
    const key = `notification:digest:${payload.userId}`;
    // Implementation: Add to list, send digest hourly
    console.log('Buffering notification for digest:', payload.userId);
  }

  /**
   * Generate deep link for mobile app
   */
  private generateDeepLink(payload: NotificationPayload): string {
    const baseUrl = 'pulseguard://';
    
    switch (payload.type) {
      case 'monitor_changed':
        return `${baseUrl}monitors/${payload.data.monitorId}`;
      case 'subscription_renewal':
        return `${baseUrl}subscriptions/${payload.data.subscriptionId}`;
      case 'bill_analysis':
        return `${baseUrl}bills/${payload.data.billId}`;
      default:
        return `${baseUrl}notifications`;
    }
  }

  /**
   * Generate web link
   */
  private generateWebLink(payload: NotificationPayload): string {
    const baseUrl = 'https://app.pulseguard.app';
    
    switch (payload.type) {
      case 'monitor_changed':
        return `${baseUrl}/monitors/${payload.data.monitorId}`;
      case 'subscription_renewal':
        return `${baseUrl}/subscriptions/${payload.data.subscriptionId}`;
      case 'bill_analysis':
        return `${baseUrl}/bills/${payload.data.billId}`;
      default:
        return baseUrl;
    }
  }

  /**
   * Map priority to Android FCM priority
   */
  private mapPriorityToAndroid(priority: string): 'high' | 'normal' {
    return priority === 'critical' || priority === 'high' ? 'high' : 'normal';
  }

  /**
   * Get email template
   */
  private getEmailTemplate(type: string): { id: string } {
    const templates = {
      monitor_changed: { id: 'd-abc123' },
      subscription_renewal: { id: 'd-def456' },
      bill_analysis: { id: 'd-ghi789' },
      default: { id: 'd-default' }
    };

    return templates[type] || templates.default;
  }

  /**
   * Cleanup invalid FCM tokens
   */
  private async cleanupInvalidTokens(
    tokens: string[],
    responses: admin.messaging.SendResponse[]
  ): Promise<void> {
    const invalidTokens: string[] = [];

    responses.forEach((response, index) => {
      if (!response.success) {
        const error = response.error;
        if (
          error?.code === 'messaging/invalid-registration-token' ||
          error?.code === 'messaging/registration-token-not-registered'
        ) {
          invalidTokens.push(tokens[index]);
        }
      }
    });

    if (invalidTokens.length > 0) {
      // Remove from database
      console.log('Removing invalid tokens:', invalidTokens.length);
      // await removeDeviceTokens(invalidTokens);
    }
  }

  // Placeholder methods (implement with your database)
  private async getUserPreferences(userId: string): Promise<UserPreferences> {
    throw new Error('Not implemented');
  }

  private async getUser(userId: string): Promise<any> {
    throw new Error('Not implemented');
  }

  private async getUserDeviceTokens(userId: string): Promise<string[]> {
    throw new Error('Not implemented');
  }

  private async incrementSMSUsage(userId: string): Promise<void> {
    throw new Error('Not implemented');
  }
}

/**
 * Example usage
 */
async function exampleUsage() {
  const notificationService = new NotificationService();

  // Monitor change notification
  await notificationService.send({
    userId: '550e8400-e29b-41d4-a716-446655440000',
    type: 'monitor_changed',
    title: 'iPhone 15 Pro Availability Changed!',
    body: 'From: Out of Stock → To: In Stock',
    data: {
      monitorId: '650e8400-e29b-41d4-a716-446655440001',
      monitorName: 'iPhone 15 Pro',
      valueBefore: 'Out of Stock',
      valueAfter: 'In Stock',
      url: 'https://www.apple.com/shop/buy-iphone/iphone-15-pro'
    },
    channels: ['push', 'email'],
    priority: 'high'
  });

  // Subscription renewal notification
  await notificationService.send({
    userId: '550e8400-e29b-41d4-a716-446655440000',
    type: 'subscription_renewal',
    title: 'Netflix renews in 3 days',
    body: '$22.99 will be charged on Dec 15',
    data: {
      subscriptionId: '850e8400-e29b-41d4-a716-446655440003',
      subscriptionName: 'Netflix Premium',
      amount: 22.99,
      daysUntil: 3,
      renewalDate: '2025-12-15'
    },
    channels: ['push', 'email', 'sms'],
    priority: 'normal'
  });
}

export default NotificationService;

