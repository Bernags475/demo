/**
 * DOM Diff Detection for Dynamic Websites
 * 
 * This example shows how to detect changes on dynamic websites
 * where CSS selectors may change but the structure remains similar.
 */

import crypto from 'crypto';

interface DOMNode {
  tag: string;
  attributes: Record<string, string>;
  text?: string;
  children: DOMNode[];
}

class DOMDiffDetector {
  /**
   * Generate a structural hash of the DOM that ignores
   * dynamic class names but preserves structure and content
   */
  generateStructuralHash(htmlContent: string, selector: string): string {
    // Parse HTML (using cheerio in real implementation)
    const dom = this.parseHTML(htmlContent);
    
    // Find the target element
    const element = this.findElement(dom, selector);
    
    if (!element) {
      throw new Error('Element not found');
    }

    // Generate normalized representation
    const normalized = this.normalizeDOM(element);
    
    // Create hash
    const hash = crypto
      .createHash('sha256')
      .update(JSON.stringify(normalized))
      .digest('hex');

    return hash;
  }

  /**
   * Compare two DOM states and determine if meaningful change occurred
   */
  detectChange(
    previousHash: string,
    currentHash: string,
    previousContent: string,
    currentContent: string,
    options: {
      ignoreCase?: boolean;
      ignoreWhitespace?: boolean;
      similarityThreshold?: number; // 0-1, how similar before considered "no change"
    } = {}
  ): { changed: boolean; similarity: number; details?: string } {
    
    // Quick hash comparison
    if (previousHash === currentHash) {
      return { changed: false, similarity: 1.0 };
    }

    // If hashes differ, calculate text similarity
    const similarity = this.calculateSimilarity(
      previousContent,
      currentContent,
      options
    );

    // Determine if change is significant
    const threshold = options.similarityThreshold || 0.95;
    const changed = similarity < threshold;

    return {
      changed,
      similarity,
      details: changed
        ? `Content changed (${Math.round((1 - similarity) * 100)}% different)`
        : 'Minor formatting change only'
    };
  }

  /**
   * Normalize DOM by removing dynamic attributes and preserving structure
   */
  private normalizeDOM(node: DOMNode): any {
    const normalized: any = {
      tag: node.tag,
      text: this.normalizeText(node.text || '')
    };

    // Filter out dynamic attributes
    const staticAttributes: Record<string, string> = {};
    for (const [key, value] of Object.entries(node.attributes)) {
      if (this.isStaticAttribute(key, value)) {
        staticAttributes[key] = value;
      }
    }

    if (Object.keys(staticAttributes).length > 0) {
      normalized.attributes = staticAttributes;
    }

    // Recursively normalize children
    if (node.children.length > 0) {
      normalized.children = node.children.map(child => 
        this.normalizeDOM(child)
      );
    }

    return normalized;
  }

  /**
   * Determine if an attribute is static (vs. dynamic like generated class names)
   */
  private isStaticAttribute(key: string, value: string): boolean {
    // Ignore React/Vue generated classes
    if (key === 'class') {
      // Ignore if contains random hash patterns
      if (/[a-f0-9]{6,}/.test(value)) return false;
      // Ignore if contains "css-" prefix (CSS-in-JS)
      if (value.includes('css-')) return false;
    }

    // Keep data attributes
    if (key.startsWith('data-')) return true;

    // Keep ARIA attributes
    if (key.startsWith('aria-')) return true;

    // Keep semantic attributes
    const semanticAttrs = ['id', 'name', 'href', 'src', 'alt', 'title', 'role'];
    if (semanticAttrs.includes(key)) return true;

    return false;
  }

  /**
   * Normalize text by removing extra whitespace
   */
  private normalizeText(text: string): string {
    return text
      .trim()
      .replace(/\s+/g, ' ') // Collapse whitespace
      .replace(/[\n\r\t]/g, ''); // Remove newlines and tabs
  }

  /**
   * Calculate text similarity using Levenshtein distance
   */
  private calculateSimilarity(
    str1: string,
    str2: string,
    options: {
      ignoreCase?: boolean;
      ignoreWhitespace?: boolean;
    }
  ): number {
    let s1 = str1;
    let s2 = str2;

    // Apply normalization options
    if (options.ignoreCase) {
      s1 = s1.toLowerCase();
      s2 = s2.toLowerCase();
    }

    if (options.ignoreWhitespace) {
      s1 = s1.replace(/\s+/g, '');
      s2 = s2.replace(/\s+/g, '');
    }

    // Calculate Levenshtein distance
    const distance = this.levenshteinDistance(s1, s2);
    const maxLength = Math.max(s1.length, s2.length);

    // Convert distance to similarity (0-1)
    const similarity = 1 - (distance / maxLength);

    return similarity;
  }

  /**
   * Levenshtein distance algorithm
   */
  private levenshteinDistance(str1: string, str2: string): number {
    const len1 = str1.length;
    const len2 = str2.length;
    const matrix: number[][] = [];

    // Initialize matrix
    for (let i = 0; i <= len1; i++) {
      matrix[i] = [i];
    }
    for (let j = 0; j <= len2; j++) {
      matrix[0][j] = j;
    }

    // Fill matrix
    for (let i = 1; i <= len1; i++) {
      for (let j = 1; j <= len2; j++) {
        if (str1[i - 1] === str2[j - 1]) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1, // substitution
            matrix[i][j - 1] + 1,     // insertion
            matrix[i - 1][j] + 1      // deletion
          );
        }
      }
    }

    return matrix[len1][len2];
  }

  /**
   * Parse HTML (placeholder - use cheerio in real implementation)
   */
  private parseHTML(html: string): DOMNode {
    // In real implementation, use cheerio or jsdom
    throw new Error('Not implemented - use cheerio');
  }

  /**
   * Find element by selector
   */
  private findElement(dom: DOMNode, selector: string): DOMNode | null {
    // In real implementation, use cheerio's selector engine
    throw new Error('Not implemented - use cheerio');
  }
}

/**
 * Example usage
 */
async function exampleUsage() {
  const detector = new DOMDiffDetector();

  // Previous state
  const previousHTML = `
    <div class="product-availability-abc123">
      <span class="status-xyz789">In Stock</span>
    </div>
  `;
  const previousHash = detector.generateStructuralHash(
    previousHTML,
    '.product-availability'
  );

  // Current state (class names changed due to rebuild, but content same)
  const currentHTML = `
    <div class="product-availability-def456">
      <span class="status-uvw012">In Stock</span>
    </div>
  `;
  const currentHash = detector.generateStructuralHash(
    currentHTML,
    '.product-availability'
  );

  // Detect change
  const result = detector.detectChange(
    previousHash,
    currentHash,
    'In Stock',
    'In Stock',
    {
      ignoreCase: true,
      ignoreWhitespace: true,
      similarityThreshold: 0.95
    }
  );

  console.log('Changed:', result.changed); // false - structure and content same
  console.log('Similarity:', result.similarity); // 1.0
}

export default DOMDiffDetector;

