
import type { FlatSummaryData } from './types';

export const validateSummaryResponse = (data: unknown): FlatSummaryData | null => {
  if (!isValidSummaryData(data)) {
    console.warn('[SmartSummary] Invalid summary data format:', data);
    return null;
  }
  return data as FlatSummaryData;
};

const isValidSummaryData = (data: unknown): boolean => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  
  const candidate = data as Record<string, any>;
  
  return Object.values(candidate).every(value => {
    if (!value || typeof value !== 'object') return false;
    if (typeof value.summary !== 'string') return false;
    if (!Array.isArray(value.keywords)) return false;
    if (!value.keywords.every((k: unknown) => typeof k === 'string')) return false;
    
    if (value.fields !== undefined) {
      if (typeof value.fields !== 'object' || value.fields === null) return false;
      if (!Object.values(value.fields).every(v => typeof v === 'string')) return false;
    }
    
    return true;
  });
};
