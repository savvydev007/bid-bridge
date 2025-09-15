
import { SmartSummaryCategory } from './types.ts';

export function isValidCategory(data: unknown): data is SmartSummaryCategory {
  if (!data || typeof data !== 'object') return false;
  
  const candidate = data as Record<string, unknown>;
  
  // Validate required fields
  if (typeof candidate.summary !== 'string') return false;
  if (!Array.isArray(candidate.keywords)) return false;
  if (!candidate.keywords.every(k => typeof k === 'string')) return false;
  
  // Validate optional fields object if present
  if (candidate.fields !== undefined) {
    if (typeof candidate.fields !== 'object' || candidate.fields === null) return false;
    if (!Object.values(candidate.fields).every(v => typeof v === 'string')) return false;
  }
  
  return true;
}

export function formatCategoryName(input: string): string {
  return input
    .replace(/[^\w\s&]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export function extractJSONFromText(text: string): unknown {
  try {
    // First try direct JSON parse
    return JSON.parse(text);
  } catch {
    // Try to find JSON object in text
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch {
        throw new Error('Failed to parse JSON from content');
      }
    }
    throw new Error('No valid JSON found in content');
  }
}
