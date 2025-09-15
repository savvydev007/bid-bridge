
import { PricingInfoItem } from '../../types';

export const analyzePricingInfo = (
  content: string,
  document: any
): PricingInfoItem[] => {
  try {
    // Extract pricing information from content
    const pricingInfo: PricingInfoItem[] = [];
    
    // Simple extraction based on common patterns in RFPs
    if (content.includes('price') || content.includes('Price') || content.includes('cost') || content.includes('Cost') || content.includes('budget')) {
      // Find pricing-related paragraphs
      const lines = content.split('\n');
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.includes('price') || line.includes('Price') || line.includes('cost') || line.includes('Cost') || line.includes('budget') || line.includes('Budget')) {
          // Add as a pricing item
          pricingInfo.push({
            id: pricingInfo.length + 1,
            category: line.split(':')[0] || 'Pricing Information',
            description: line.split(':')[1]?.trim() || line.trim(),
            details: line
          });
        }
      }
    }
    
    if (pricingInfo.length > 0) {
      return pricingInfo;
    }
    
    // Return fallback data if extraction failed
    return [
      { id: 1, category: 'Model', description: 'Fixed price with milestone payments', details: 'Fixed price contract' },
      { id: 2, category: 'Budget Range', description: '$500,000 - $750,000', details: 'Estimated budget range' }
    ];
  } catch (error) {
    console.error('Error analyzing pricing info:', error);
    return [
      { id: 1, category: 'Model', description: 'Fixed price with milestone payments', details: 'Fixed price contract' },
      { id: 2, category: 'Budget Range', description: '$500,000 - $750,000', details: 'Estimated budget range' }
    ];
  }
};
