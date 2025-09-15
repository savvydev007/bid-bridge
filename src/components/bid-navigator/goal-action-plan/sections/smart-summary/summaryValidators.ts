
import {
  FlatSummaryCategory,
  FlatSummaryData
} from "./summaryTypes";

/**
 * Type guards for validating Smart Summary data structures
 */

// Validate a single smart summary category
export const isSmartSummaryCategory = (value: unknown): value is FlatSummaryCategory => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  
  const candidate = value as any;
  
  if (typeof candidate.summary !== 'string') {
    return false;
  }
  
  if (!Array.isArray(candidate.keywords)) {
    return false;
  }
  
  if (!candidate.keywords.every((k: any) => typeof k === 'string')) {
    return false;
  }
  
  if ('fields' in candidate && candidate.fields !== undefined) {
    if (typeof candidate.fields !== 'object' || candidate.fields === null) {
      return false;
    }
    
    const fieldsObj = candidate.fields as Record<string, unknown>;
    for (const fieldValue of Object.values(fieldsObj)) {
      if (typeof fieldValue !== 'string') {
        return false;
      }
    }
  }
  
  return true;
};

// Validate flat summary data
export function isSmartSummaryData(data: unknown): data is FlatSummaryData {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return false;
  }
  
  const candidate = data as Record<string, unknown>;
  
  for (const categoryValue of Object.values(candidate)) {
    if (!isSmartSummaryCategory(categoryValue)) {
      return false;
    }
  }
  
  return true;
}
