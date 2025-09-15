
/**
 * Utility functions for formatting text in Goal Action Plan components
 */

/**
 * Removes asterisks from the beginning and end of a string
 * Also removes inline asterisks used for markdown-style formatting
 */
export const trimAsterisks = (text: string | null | undefined): string => {
  if (!text) return '';
  
  // First remove enclosing asterisks (at the beginning and end)
  let trimmed = text.replace(/^\*+|\*+$/g, '').trim();
  
  // Then remove any inline asterisks that mark text as bold
  trimmed = trimmed.replace(/\*\*/g, '');
  
  return trimmed;
};

/**
 * Replaces markdown-style bold text with HTML bold tags
 * For use with dangerouslySetInnerHTML (use with caution)
 */
export const markdownToBold = (text: string | null | undefined): string => {
  if (!text) return '';
  return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
};

/**
 * Safely access a nested property with a dot path
 * Example: safeGet(data, 'user.address.street', 'No street found')
 */
export const safeGet = (obj: any, path: string, defaultValue: any = null) => {
  if (!obj) return defaultValue;
  
  const keys = path.split('.');
  let current = obj;
  
  for (const key of keys) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return defaultValue;
    }
    current = current[key];
  }
  
  return current !== undefined ? current : defaultValue;
};

/**
 * Extract value from a field that might be structured as { value: X } or just X
 */
export const extractFieldValue = (field: any, defaultValue: string = 'Not specified') => {
  if (!field) return defaultValue;
  if (field.value !== undefined) return field.value || defaultValue;
  return field || defaultValue;
};
