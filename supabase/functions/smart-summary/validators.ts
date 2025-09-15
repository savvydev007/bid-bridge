
import { SmartSummaryCategory } from './types.ts';

export function extractJSONFromText(text: string): any {
  try {
    // First, try to parse the entire text as JSON
    return JSON.parse(text);
  } catch (e) {
    // If that fails, try to find a JSON object in the text
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (innerError) {
      console.error('Error extracting JSON from text:', innerError);
    }
    
    // If both approaches fail, return null
    return null;
  }
}

export function formatCategoryName(category: string): string {
  // Format category names to be used as object keys
  // Remove special characters and replace spaces with underscores
  return category
    .replace(/[&\/\\#,+()$~%.'":*?<>{}]/g, '')
    .replace(/\s+/g, '_')
    .toLowerCase();
}

export function isValidCategory(data: any): data is SmartSummaryCategory {
  if (typeof data !== 'object' || data === null) {
    return false;
  }
  
  // Check for required properties
  if (typeof data.summary !== 'string') {
    return false;
  }
  
  if (!Array.isArray(data.keywords)) {
    return false;
  }
  
  // If fields are present, they should be a record of strings
  if (data.fields !== undefined) {
    if (typeof data.fields !== 'object' || data.fields === null) {
      return false;
    }
    
    for (const [key, value] of Object.entries(data.fields)) {
      if (typeof value !== 'string') {
        return false;
      }
    }
  }
  
  return true;
}

// Validate a structured response from our prompt-based extraction
export function validateExtractedData(responseText: string, fieldsToExtract: string[]): boolean {
  // Simple validation to check if the response contains at least some of the expected fields
  const foundFields = fieldsToExtract.filter(field => 
    responseText.includes(field) || 
    responseText.toLowerCase().includes(field.toLowerCase())
  );
  
  // Consider valid if at least 1/3 of fields are mentioned in the response
  return foundFields.length >= Math.ceil(fieldsToExtract.length / 3);
}

// Process a text response into a structured object
export function processTextToStructuredData(
  category: string,
  fieldsToExtract: string[],
  responseText: string
): SmartSummaryCategory {
  const fields: Record<string, string> = {};
  
  // Look for each field in the response
  for (const field of fieldsToExtract) {
    const fieldValues: string[] = [];
    
    // Try different patterns to find the field value
    const patterns = [
      // "Field: Value"
      new RegExp(`${field}[:\\-]\\s*([^\\n]+)`, 'i'),
      // "Field - Value"
      new RegExp(`${field}\\s*-\\s*([^\\n]+)`, 'i'),
      // Look for the field name in paragraph
      new RegExp(`(?:^|\\n|\\.)\\s*(?:the\\s+)?${field}\\s+(?:is|are|was|were)\\s+([^\\n\\.]+)`, 'i')
    ];
    
    for (const pattern of patterns) {
      const match = responseText.match(pattern);
      if (match && match[1] && match[1].trim().length > 0) {
        fieldValues.push(match[1].trim());
      }
    }
    
    // Use the first matching value or "Not specified"
    fields[field] = fieldValues.length > 0 ? fieldValues[0] : "Not specified";
  }
  
  // Generate a summary based on the fields
  const filledFields = Object.values(fields).filter(v => v !== "Not specified");
  let summary = `Information regarding ${category} `;
  
  if (filledFields.length === 0) {
    summary += "was not found in the document.";
  } else {
    summary += `includes ${filledFields.length} specified items.`;
  }
  
  // Extract keywords from the response
  const keywords: string[] = [];
  const uniqueWords = new Set<string>();
  
  // Extract words from field values that are specified
  for (const value of filledFields) {
    const words = value.toLowerCase().match(/\b[a-z]{4,}\b/g) || [];
    words.forEach(word => {
      if (!isCommonWord(word)) {
        uniqueWords.add(word);
      }
    });
  }
  
  // Add default keywords
  keywords.push("rfp", "proposal");
  
  // Add extracted keywords
  keywords.push(...Array.from(uniqueWords).slice(0, 8));
  
  return {
    summary,
    keywords,
    fields
  };
}

// Check if a word is common and should be excluded from keywords
function isCommonWord(word: string): boolean {
  const commonWords = new Set([
    "with", "that", "this", "will", "from", "have", "been", "were", "they", "their",
    "should", "would", "could", "about", "there", "these", "those", "must", "such"
  ]);
  
  return commonWords.has(word);
}
