/**
 * Subscription Pattern Recognition
 * 
 * This example demonstrates how to automatically detect recurring
 * subscriptions from bank transactions using pattern recognition.
 */

interface Transaction {
  id: string;
  date: Date;
  merchant: string;
  amount: number;
  description: string;
}

interface SubscriptionPattern {
  merchant: string;
  normalizedMerchant: string;
  transactions: Transaction[];
  frequency: 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  averageAmount: number;
  confidence: number;
  nextExpectedDate: Date;
  variance: number; // Amount variance (0 = always same, 1 = very different)
}

class SubscriptionDetector {
  private readonly MIN_TRANSACTIONS = 2; // Minimum to establish pattern
  private readonly MAX_DAY_VARIANCE = 3; // Days of variance allowed for "same day"
  private readonly AMOUNT_VARIANCE_THRESHOLD = 0.15; // 15% variance allowed

  /**
   * Detect subscription patterns from transactions
   */
  async detectSubscriptions(
    transactions: Transaction[],
    lookbackDays: number = 90
  ): Promise<SubscriptionPattern[]> {
    // Filter to relevant timeframe
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - lookbackDays);
    
    const recent Transactions = transactions.filter(
      t => t.date >= cutoffDate
    );

    // Group transactions by merchant
    const byMerchant = this.groupByMerchant(recentTransactions);

    // Analyze each merchant for patterns
    const patterns: SubscriptionPattern[] = [];

    for (const [normalizedMerchant, merchantTransactions] of byMerchant) {
      if (merchantTransactions.length < this.MIN_TRANSACTIONS) {
        continue; // Not enough data
      }

      const pattern = this.analyzePattern(normalizedMerchant, merchantTransactions);
      
      if (pattern && pattern.confidence >= 0.7) {
        patterns.push(pattern);
      }
    }

    // Sort by confidence
    return patterns.sort((a, b) => b.confidence - a.confidence);
  }

  /**
   * Group transactions by normalized merchant name
   */
  private groupByMerchant(
    transactions: Transaction[]
  ): Map<string, Transaction[]> {
    const groups = new Map<string, Transaction[]>();

    for (const transaction of transactions) {
      const normalized = this.normalizeMerchantName(transaction.merchant);
      
      if (!groups.has(normalized)) {
        groups.set(normalized, []);
      }
      
      groups.get(normalized)!.push(transaction);
    }

    return groups;
  }

  /**
   * Normalize merchant name for matching
   * 
   * Examples:
   * - "NETFLIX.COM" → "netflix"
   * - "SPOTIFY USA" → "spotify"
   * - "AMZN PRIME" → "amazon prime"
   */
  private normalizeMerchantName(merchant: string): string {
    let normalized = merchant.toLowerCase();

    // Remove common suffixes
    normalized = normalized
      .replace(/\.(com|net|org|io)$/i, '')
      .replace(/\s+(inc|llc|corp|ltd)$/i, '')
      .replace(/\s+(usa|us)$/i, '');

    // Common abbreviations
    const abbreviations = {
      'amzn': 'amazon',
      'goog': 'google',
      'msft': 'microsoft',
      'appl': 'apple'
    };

    for (const [abbrev, full] of Object.entries(abbreviations)) {
      if (normalized.includes(abbrev)) {
        normalized = normalized.replace(abbrev, full);
      }
    }

    // Remove special characters
    normalized = normalized.replace(/[^a-z0-9\s]/g, ' ');

    // Collapse whitespace
    normalized = normalized.replace(/\s+/g, ' ').trim();

    return normalized;
  }

  /**
   * Analyze transactions for subscription pattern
   */
  private analyzePattern(
    normalizedMerchant: string,
    transactions: Transaction[]
  ): SubscriptionPattern | null {
    if (transactions.length < this.MIN_TRANSACTIONS) {
      return null;
    }

    // Sort by date
    transactions.sort((a, b) => a.date.getTime() - b.date.getTime());

    // Calculate intervals between transactions
    const intervals: number[] = [];
    for (let i = 1; i < transactions.length; i++) {
      const daysDiff = this.daysBetween(
        transactions[i - 1].date,
        transactions[i].date
      );
      intervals.push(daysDiff);
    }

    // Determine frequency
    const frequency = this.determineFrequency(intervals);
    if (!frequency) {
      return null; // No consistent pattern
    }

    // Calculate amount variance
    const amounts = transactions.map(t => t.amount);
    const averageAmount = amounts.reduce((sum, amt) => sum + amt, 0) / amounts.length;
    const variance = this.calculateVariance(amounts, averageAmount);

    // Calculate confidence
    const confidence = this.calculateConfidence(
      transactions.length,
      intervals,
      variance,
      frequency
    );

    // Predict next charge date
    const nextExpectedDate = this.predictNextDate(
      transactions[transactions.length - 1].date,
      frequency
    );

    return {
      merchant: transactions[0].merchant,
      normalizedMerchant,
      transactions,
      frequency,
      averageAmount,
      confidence,
      nextExpectedDate,
      variance
    };
  }

  /**
   * Determine billing frequency from intervals
   */
  private determineFrequency(
    intervals: number[]
  ): 'weekly' | 'monthly' | 'quarterly' | 'yearly' | null {
    if (intervals.length === 0) return null;

    const averageInterval = intervals.reduce((sum, i) => sum + i, 0) / intervals.length;

    // Check consistency (standard deviation)
    const variance = this.calculateVariance(intervals, averageInterval);
    const stdDev = Math.sqrt(variance);

    // If too much variance, not a consistent pattern
    if (stdDev > this.MAX_DAY_VARIANCE * 2) {
      return null;
    }

    // Classify frequency
    if (averageInterval >= 7 - this.MAX_DAY_VARIANCE && averageInterval <= 7 + this.MAX_DAY_VARIANCE) {
      return 'weekly';
    } else if (averageInterval >= 28 && averageInterval <= 31 + this.MAX_DAY_VARIANCE) {
      return 'monthly';
    } else if (averageInterval >= 88 && averageInterval <= 92 + this.MAX_DAY_VARIANCE) {
      return 'quarterly';
    } else if (averageInterval >= 360 && averageInterval <= 370) {
      return 'yearly';
    }

    return null;
  }

  /**
   * Calculate confidence score (0-1)
   */
  private calculateConfidence(
    transactionCount: number,
    intervals: number[],
    amountVariance: number,
    frequency: string
  ): number {
    let confidence = 0;

    // More transactions = higher confidence
    confidence += Math.min(transactionCount / 10, 0.4);

    // Consistent intervals = higher confidence
    const intervalConsistency = 1 - this.calculateVariance(
      intervals,
      intervals.reduce((sum, i) => sum + i, 0) / intervals.length
    ) / 100;
    confidence += intervalConsistency * 0.3;

    // Consistent amounts = higher confidence
    const amountConsistency = 1 - Math.min(amountVariance, 1);
    confidence += amountConsistency * 0.3;

    return Math.min(Math.max(confidence, 0), 1);
  }

  /**
   * Predict next charge date
   */
  private predictNextDate(lastDate: Date, frequency: string): Date {
    const next = new Date(lastDate);

    switch (frequency) {
      case 'weekly':
        next.setDate(next.getDate() + 7);
        break;
      case 'monthly':
        next.setMonth(next.getMonth() + 1);
        break;
      case 'quarterly':
        next.setMonth(next.getMonth() + 3);
        break;
      case 'yearly':
        next.setFullYear(next.getFullYear() + 1);
        break;
    }

    return next;
  }

  /**
   * Calculate variance
   */
  private calculateVariance(values: number[], mean: number): number {
    if (values.length === 0) return 0;

    const squaredDiffs = values.map(value => Math.pow(value - mean, 2));
    const variance = squaredDiffs.reduce((sum, diff) => sum + diff, 0) / values.length;

    return variance;
  }

  /**
   * Calculate days between dates
   */
  private daysBetween(date1: Date, date2: Date): number {
    const diffTime = Math.abs(date2.getTime() - date1.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }

  /**
   * Format pattern for user confirmation
   */
  formatForConfirmation(pattern: SubscriptionPattern): string {
    const frequency = pattern.frequency.charAt(0).toUpperCase() + pattern.frequency.slice(1);
    
    return `
We detected a potential subscription:

Merchant: ${pattern.merchant}
Amount: $${pattern.averageAmount.toFixed(2)}
Frequency: ${frequency}
Confidence: ${(pattern.confidence * 100).toFixed(0)}%
Next expected charge: ${pattern.nextExpectedDate.toLocaleDateString()}

Based on ${pattern.transactions.length} transactions in the last 90 days.
    `.trim();
  }
}

/**
 * Example usage
 */
async function exampleUsage() {
  const detector = new SubscriptionDetector();

  // Sample transactions
  const transactions: Transaction[] = [
    {
      id: '1',
      date: new Date('2025-09-15'),
      merchant: 'NETFLIX.COM',
      amount: 22.99,
      description: 'Subscription'
    },
    {
      id: '2',
      date: new Date('2025-10-15'),
      merchant: 'NETFLIX.COM',
      amount: 22.99,
      description: 'Subscription'
    },
    {
      id: '3',
      date: new Date('2025-11-15'),
      merchant: 'NETFLIX COM',
      amount: 22.99,
      description: 'Monthly subscription'
    },
    {
      id: '4',
      date: new Date('2025-09-01'),
      merchant: 'SPOTIFY USA',
      amount: 10.99,
      description: 'Premium'
    },
    {
      id: '5',
      date: new Date('2025-10-01'),
      merchant: 'SPOTIFY',
      amount: 10.99,
      description: 'Premium'
    },
    {
      id: '6',
      date: new Date('2025-11-01'),
      merchant: 'SPOTIFY',
      amount: 10.99,
      description: 'Premium subscription'
    }
  ];

  const patterns = await detector.detectSubscriptions(transactions, 90);

  console.log(`Found ${patterns.length} subscription patterns:\n`);

  for (const pattern of patterns) {
    console.log(detector.formatForConfirmation(pattern));
    console.log('\n---\n');
  }
}

export default SubscriptionDetector;

