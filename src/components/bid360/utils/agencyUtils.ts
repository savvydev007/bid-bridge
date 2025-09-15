
import { getAgencyNameVariations, normalizeAgencyName } from './agencyNameUtil';

/**
 * Build a valid agency filter object for the API
 */
export const buildAgencyFilter = (agencyName: string): any[] => {
  if (!agencyName) return [];
  
  // Enhanced agency name handling - normalize the input and look for variations
  const normalizedName = normalizeAgencyName(agencyName);
  
  // The API works better with multiple potential matches rather than a single 
  // potentially incorrect match, so we'll include variations
  const variations = getAgencyNameVariations(normalizedName);
  
  // Add the original normalized name and all its variations
  const agencies = variations.map(name => ({
    type: "awarding",
    tier: "toptier",
    name: name,
    toptier_name: name
  }));
  
  // If we have too many variations, limit to just the original to avoid over-filtering
  if (agencies.length > 5) {
    return [{
      type: "awarding",
      tier: "toptier",
      name: normalizedName,
      toptier_name: normalizedName
    }];
  }
  
  return agencies;
};
