
/**
 * Utilities for extracting pricing information
 */

/**
 * Extract pricing information
 */
export const extractPricingInfo = (content: string): Array<{category: string; details: string; format?: string}> => {
  if (!content) return [];
  const pricingInfo: Array<{category: string; details: string; format?: string}> = [];
  
  // Look for pricing sections
  const pricingSections = content.match(/(?:Pricing|Cost|Budget|Fee|Price):?(?:\s*\n)?([\s\S]+?)(?:\n\s*\n|\n\s*\d|\n\s*[A-Z]|$)/gi);
  
  if (pricingSections) {
    pricingSections.forEach(section => {
      // Extract cost structure
      const costStructureMatch = section.match(/(?:fixed\s*price|time\s*&\s*materials|T&M|cost\s*plus|CPFF|CPAF|IDIQ)(?:[^\n.]+)/i);
      if (costStructureMatch) {
        pricingInfo.push({
          category: "Cost Structure",
          details: costStructureMatch[0].trim()
        });
      }
      
      // Extract pricing template
      const templateMatch = section.match(/(?:template|format|breakdown|structure)(?:[^\n.]+)/i);
      if (templateMatch) {
        pricingInfo.push({
          category: "Pricing Format",
          details: templateMatch[0].trim(),
          format: "See RFP document"
        });
      }
      
      // Extract allowable costs
      const allowableMatch = section.match(/(?:allowable|unallowable|permitted|excluded)(?:[^\n.]+)/i);
      if (allowableMatch) {
        pricingInfo.push({
          category: "Allowable Costs",
          details: allowableMatch[0].trim()
        });
      }
      
      // Extract budget range
      const budgetMatch = section.match(/(?:budget range|estimate|not to exceed|ceiling|range|maximum|minimum)(?:[^\n.]+)/i);
      if (budgetMatch) {
        pricingInfo.push({
          category: "Budget Range",
          details: budgetMatch[0].trim()
        });
      }
    });
  }
  
  return pricingInfo;
};
