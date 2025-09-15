
/**
 * Utility functions for cleaning and preparing API payloads
 */

/**
 * Clean payload by removing undefined, null, or empty values
 */
export const cleanPayload = (obj: any): any => {
  if (!obj || typeof obj !== 'object') return obj;
  
  // Handle arrays
  if (Array.isArray(obj)) {
    const filteredArray = obj.filter(item => 
      item !== undefined && 
      item !== null && 
      (typeof item !== 'object' || Object.keys(cleanPayload(item)).length > 0)
    ).map(item => cleanPayload(item));
    
    return filteredArray.length > 0 ? filteredArray : undefined;
  }
  
  // Handle objects
  const result: any = {};
  
  for (const [key, value] of Object.entries(obj)) {
    // Skip undefined, null, empty strings, empty arrays, or empty objects
    if (value === undefined || value === null) continue;
    if (typeof value === 'string' && value.trim() === '') continue;
    if (Array.isArray(value) && value.length === 0) continue;
    if (typeof value === 'object' && !Array.isArray(value) && Object.keys(value).length === 0) continue;
    
    const cleanedValue = cleanPayload(value);
    if (cleanedValue !== undefined) {
      result[key] = cleanedValue;
    }
  }
  
  return Object.keys(result).length > 0 ? result : undefined;
};

/**
 * Ensure a cleaned payload always has at least an empty object for filters
 */
export const ensureValidFiltersPayload = (filters: any): any => {
  const cleaned = cleanPayload(filters);
  // Always return at least an empty object for filters, never undefined
  return cleaned || {};
};

/**
 * Validate if a string has actual content (not just whitespace)
 */
export const hasValidContent = (str: string | undefined | null): boolean => {
  return !!str && str.trim().length > 0;
};
