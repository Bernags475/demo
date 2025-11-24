/**
 * AI-Powered Bill Extraction
 * 
 * This example demonstrates the complete pipeline for extracting
 * structured data from bill documents using OCR and LLM.
 */

import { TextractClient, AnalyzeDocumentCommand } from '@aws-sdk/client-textract';
import OpenAI from 'openai';
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';

interface BillData {
  provider: string;
  accountNumber: string;
  billDate: string;
  dueDate: string;
  totalAmount: number;
  currency: string;
  lineItems: LineItem[];
  fees: Fee[];
  subscriptionDetails?: SubscriptionDetails;
  confidence: number;
}

interface LineItem {
  description: string;
  amount: number;
  category: string;
}

interface Fee {
  name: string;
  amount: number;
  type: 'mandatory' | 'avoidable';
  flagged: boolean;
}

interface SubscriptionDetails {
  planName: string;
  recurring: boolean;
  renewalDate: string;
  renewalAmount: number;
}

class BillExtractionPipeline {
  private textractClient: TextractClient;
  private openai: OpenAI;
  private s3Client: S3Client;

  constructor() {
    this.textractClient = new TextractClient({ region: 'us-east-1' });
    this.openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    this.s3Client = new S3Client({ region: 'us-east-1' });
  }

  /**
   * Main extraction pipeline
   */
  async extractBillData(s3Key: string): Promise<BillData> {
    console.log('[1/4] Starting OCR...');
    const ocrResult = await this.performOCR(s3Key);

    console.log('[2/4] Preprocessing text...');
    const preprocessed = await this.preprocessText(ocrResult);

    console.log('[3/4] Extracting with AI...');
    const extracted = await this.extractWithLLM(preprocessed);

    console.log('[4/4] Validating and formatting...');
    const validated = await this.validateAndFormat(extracted);

    return validated;
  }

  /**
   * Step 1: Perform OCR using AWS Textract
   */
  private async performOCR(s3Key: string): Promise<{
    text: string;
    tables: any[];
    confidence: number;
  }> {
    const command = new AnalyzeDocumentCommand({
      Document: {
        S3Object: {
          Bucket: process.env.S3_BUCKET_NAME,
          Name: s3Key
        }
      },
      FeatureTypes: ['TABLES', 'FORMS']
    });

    const response = await this.textractClient.send(command);

    // Extract text content
    let fullText = '';
    const tables: any[] = [];
    let totalConfidence = 0;
    let blockCount = 0;

    for (const block of response.Blocks || []) {
      if (block.BlockType === 'LINE') {
        fullText += (block.Text || '') + '\n';
        totalConfidence += block.Confidence || 0;
        blockCount++;
      }

      if (block.BlockType === 'TABLE') {
        tables.push(this.parseTable(block, response.Blocks));
      }
    }

    const averageConfidence = blockCount > 0 ? totalConfidence / blockCount : 0;

    return {
      text: fullText,
      tables,
      confidence: averageConfidence / 100
    };
  }

  /**
   * Parse table from Textract blocks
   */
  private parseTable(tableBlock: any, allBlocks: any[]): any[][] {
    // Implementation would parse table structure from Textract output
    // This is simplified for example purposes
    return [];
  }

  /**
   * Step 2: Preprocess OCR text
   */
  private async preprocessText(ocrResult: {
    text: string;
    tables: any[];
    confidence: number;
  }): Promise<string> {
    let processed = ocrResult.text;

    // Remove common OCR artifacts
    processed = processed
      .replace(/\f/g, '') // Form feed
      .replace(/[\u0000-\u001F]/g, '') // Control characters
      .replace(/\|/g, ' ') // Pipe characters (common OCR error)
      .trim();

    // Combine with table data
    if (ocrResult.tables.length > 0) {
      processed += '\n\nTABLE DATA:\n';
      for (const table of ocrResult.tables) {
        processed += JSON.stringify(table) + '\n';
      }
    }

    return processed;
  }

  /**
   * Step 3: Extract structured data using OpenAI GPT-4
   */
  private async extractWithLLM(text: string): Promise<any> {
    const systemPrompt = `You are an expert financial document analyst. Extract structured data from bills, invoices, and statements.

Return a JSON object with this exact structure:
{
  "provider": "Company name",
  "accountNumber": "Account or customer number",
  "billDate": "YYYY-MM-DD",
  "dueDate": "YYYY-MM-DD",
  "totalAmount": 123.45,
  "currency": "USD",
  "lineItems": [
    {
      "description": "Item description",
      "amount": 12.34,
      "category": "usage|fee|tax|other"
    }
  ],
  "fees": [
    {
      "name": "Fee name",
      "amount": 5.00,
      "type": "mandatory|avoidable",
      "flagged": false
    }
  ],
  "subscriptionDetails": {
    "planName": "Plan name if subscription",
    "recurring": true,
    "renewalDate": "YYYY-MM-DD",
    "renewalAmount": 123.45
  },
  "confidence": 0.95
}

Important rules:
1. Use null for missing values
2. Provide a confidence score (0-1) for the overall extraction
3. Flag suspicious fees (late fees, hidden charges)
4. Categorize line items accurately
5. Identify if this is a recurring subscription
6. Extract renewal terms if present

Focus on accuracy over completeness. If unsure, use null.`;

    const userPrompt = `Extract structured data from this bill:\n\n${text}`;

    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.1, // Low temperature for consistency
      max_tokens: 2000
    });

    const extracted = JSON.parse(
      completion.choices[0].message.content || '{}'
    );

    return extracted;
  }

  /**
   * Step 4: Validate and format the extracted data
   */
  private async validateAndFormat(raw: any): Promise<BillData> {
    // Validate required fields
    if (!raw.provider || !raw.totalAmount) {
      throw new Error('Missing required fields in extraction');
    }

    // Parse and validate dates
    const billDate = raw.billDate ? new Date(raw.billDate).toISOString() : null;
    const dueDate = raw.dueDate ? new Date(raw.dueDate).toISOString() : null;

    // Validate amounts
    const totalAmount = parseFloat(raw.totalAmount);
    if (isNaN(totalAmount) || totalAmount < 0) {
      throw new Error('Invalid total amount');
    }

    // Format line items
    const lineItems: LineItem[] = (raw.lineItems || []).map((item: any) => ({
      description: item.description || 'Unknown',
      amount: parseFloat(item.amount) || 0,
      category: this.validateCategory(item.category)
    }));

    // Format fees
    const fees: Fee[] = (raw.fees || []).map((fee: any) => ({
      name: fee.name || 'Unknown Fee',
      amount: parseFloat(fee.amount) || 0,
      type: fee.type === 'avoidable' ? 'avoidable' : 'mandatory',
      flagged: fee.flagged === true
    }));

    // Format subscription details
    let subscriptionDetails: SubscriptionDetails | undefined;
    if (raw.subscriptionDetails?.recurring) {
      subscriptionDetails = {
        planName: raw.subscriptionDetails.planName || 'Unknown Plan',
        recurring: true,
        renewalDate: raw.subscriptionDetails.renewalDate
          ? new Date(raw.subscriptionDetails.renewalDate).toISOString()
          : null,
        renewalAmount: parseFloat(raw.subscriptionDetails.renewalAmount) || totalAmount
      };
    }

    // Calculate confidence
    const confidence = Math.min(Math.max(raw.confidence || 0.5, 0), 1);

    return {
      provider: raw.provider,
      accountNumber: raw.accountNumber || null,
      billDate,
      dueDate,
      totalAmount,
      currency: raw.currency || 'USD',
      lineItems,
      fees,
      subscriptionDetails,
      confidence
    };
  }

  /**
   * Validate and normalize category
   */
  private validateCategory(category: string): string {
    const validCategories = ['usage', 'fee', 'tax', 'other'];
    const normalized = category?.toLowerCase();

    return validCategories.includes(normalized) ? normalized : 'other';
  }

  /**
   * Fallback: Extract with simpler regex patterns if LLM fails
   */
  private async extractWithRegex(text: string): Promise<Partial<BillData>> {
    const patterns = {
      amount: /(?:total|amount due|balance)[:\s]*\$?(\d+[,.]?\d*)/i,
      date: /(?:bill date|statement date)[:\s]*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})/i,
      accountNumber: /(?:account|acct)[#:\s]*(\w+)/i
    };

    const result: Partial<BillData> = {};

    // Extract amount
    const amountMatch = text.match(patterns.amount);
    if (amountMatch) {
      result.totalAmount = parseFloat(amountMatch[1].replace(',', ''));
    }

    // Extract date
    const dateMatch = text.match(patterns.date);
    if (dateMatch) {
      result.billDate = this.parseDate(dateMatch[1]);
    }

    // Extract account number
    const accountMatch = text.match(patterns.accountNumber);
    if (accountMatch) {
      result.accountNumber = accountMatch[1];
    }

    result.confidence = 0.6; // Lower confidence for regex extraction

    return result;
  }

  /**
   * Parse various date formats
   */
  private parseDate(dateStr: string): string {
    // Simple implementation - use date-fns or moment in production
    return new Date(dateStr).toISOString();
  }
}

/**
 * Example usage
 */
async function exampleUsage() {
  const pipeline = new BillExtractionPipeline();

  try {
    const billData = await pipeline.extractBillData(
      'bills/user-uuid/bill-123.pdf'
    );

    console.log('Extracted Bill Data:');
    console.log(JSON.stringify(billData, null, 2));

    // Store in database
    // await saveBillToDatabase(billData);

    // Trigger market comparison
    // await queueMarketComparison(billData);

  } catch (error) {
    console.error('Extraction failed:', error);
  }
}

export default BillExtractionPipeline;

