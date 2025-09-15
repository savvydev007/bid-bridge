
/**
 * Utilities for extracting location information
 */

/**
 * Extract locations
 */
export const extractLocations = (content: string): Array<{location: string; details: string}> => {
  if (!content) return [];
  const locations: Array<{location: string; details: string}> = [];
  
  // PDF-specific patterns for place of performance
  const pdfLocationPatterns = [
    /place\s+of\s+performance\s*(?:is|:|will be)?\s*([A-Za-z\s,\.]+?)(?:\.|,|\n|$)/i,
    /location\s+of\s+(?:work|service|contract)\s*(?:is|:|will be)?\s*([A-Za-z\s,\.]+?)(?:\.|,|\n|$)/i,
    /(?:work|service)\s+(?:shall|will|to)\s+be\s+performed\s+(?:in|at)\s*([A-Za-z\s,\.]+?)(?:\.|,|\n|$)/i,
    /(?:performance|delivery)\s+location\s*(?:is|:|will be)?\s*([A-Za-z\s,\.]+?)(?:\.|,|\n|$)/i
  ];
  
  // Try the PDF-specific patterns first
  for (const pattern of pdfLocationPatterns) {
    const match = content.match(pattern);
    if (match && match[1] && match[1].trim().length > 2) {
      const locationText = match[1].trim();
      locations.push({
        location: locationText,
        details: `Location: ${locationText}`
      });
      break; // Found a match, no need to check other patterns
    }
  }
  
  // Look for location sections
  if (locations.length === 0) {
    const locationSections = content.match(/(?:Location|Place of Performance|Performance Location|Service Location|Delivery Location|Site):?(?:\s*\n)?([\s\S]+?)(?:\n\s*\n|\n\s*\d|\n\s*[A-Z]|$)/gi);
    
    if (locationSections) {
      locationSections.forEach(section => {
        // Look for cities and states
        const cityStateMatch = section.match(/(?:in|at|near|within)\s+([A-Za-z\s]+,\s*[A-Z]{2}|[A-Za-z\s]+)/gi);
        if (cityStateMatch) {
          cityStateMatch.forEach(match => {
            const locationPart = match.replace(/(?:in|at|near|within)\s+/i, '').trim();
            locations.push({
              location: locationPart,
              details: section.trim()
            });
          });
        }
        
        // Look for addresses
        const addressMatch = section.match(/\d+\s+[A-Za-z\s]+(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Way|Place|Pl|Court|Ct)(?:[^.]*?)[A-Z]{2}(?:[^.]*?)\d{5}(?:-\d{4})?/gi);
        if (addressMatch) {
          addressMatch.forEach(match => {
            locations.push({
              location: "See exact address",
              details: match.trim()
            });
          });
        }
        
        // Look for regions
        const regionMatch = section.match(/(?:region|area|zone|district|territory)(?:[^.]*?)([A-Za-z\s]+)/gi);
        if (regionMatch) {
          regionMatch.forEach(match => {
            locations.push({
              location: match.trim(),
              details: section.trim()
            });
          });
        }
      });
    }
  }
  
  // If no structured locations found, try alternative patterns
  if (locations.length === 0) {
    // Look for common location patterns
    const cityStatePattern = /\b(?:[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*),\s*(?:AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY|District of Columbia|D\.C\.|DC)\b/g;
    
    const cityStateMatches = content.match(cityStatePattern);
    if (cityStateMatches) {
      cityStateMatches.forEach(match => {
        // Get surrounding context for details
        const matchIndex = content.indexOf(match);
        const surroundingText = content.substring(
          Math.max(0, matchIndex - 100), 
          Math.min(content.length, matchIndex + match.length + 100)
        );
        
        locations.push({
          location: match.trim(),
          details: surroundingText.trim()
        });
      });
    }
  }
  
  return locations;
};
