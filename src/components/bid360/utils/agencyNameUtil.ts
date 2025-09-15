
/**
 * Utility functions for handling agency name normalization and matching
 */

// Common agency name mappings between full names and abbreviations
const AGENCY_MAPPINGS: Record<string, string[]> = {
  // Department of Defense and variants
  "dod": ["department of defense", "defense department", "department of defence"],
  "department of defense": ["dod", "defense department", "department of defence"],
  
  // Health and Human Services
  "hhs": ["health and human services", "department of health and human services"],
  "health and human services": ["hhs", "department of health and human services"],
  
  // Department of Homeland Security
  "dhs": ["department of homeland security", "homeland security"],
  "homeland security": ["department of homeland security", "dhs"],
  
  // National Aeronautics and Space Administration
  "nasa": ["national aeronautics and space administration", "space administration"],
  
  // General Services Administration
  "gsa": ["general services administration"],
  
  // Department of Veterans Affairs
  "va": ["department of veterans affairs", "veterans affairs"],
  "veterans affairs": ["department of veterans affairs", "va"],
  
  // Department of Energy
  "doe": ["department of energy", "energy department"],
  
  // Department of Education
  "ed": ["department of education", "education department"],
  
  // Department of Justice
  "doj": ["department of justice", "justice department"],
  
  // Department of Transportation
  "dot": ["department of transportation", "transportation department"],
  
  // Department of State
  "state": ["department of state", "state department"],
  
  // Department of the Treasury
  "treasury": ["department of the treasury", "treasury department"],
  
  // Department of Agriculture
  "usda": ["department of agriculture", "agriculture department"],
  
  // Environmental Protection Agency
  "epa": ["environmental protection agency"],
  
  // Department of Commerce
  "doc": ["department of commerce", "commerce department"],
  
  // Department of Labor
  "dol": ["department of labor", "labor department"],
  
  // Department of Housing and Urban Development
  "hud": ["department of housing and urban development", "housing and urban development"],
  
  // Department of the Interior
  "doi": ["department of the interior", "interior department"],
  
  // Small Business Administration
  "sba": ["small business administration"],
  
  // Social Security Administration
  "ssa": ["social security administration"],
  
  // Office of Personnel Management
  "opm": ["office of personnel management"],
  
  // Federal Emergency Management Agency
  "fema": ["federal emergency management agency"],
};

/**
 * Normalizes an agency name to lowercase and trims extra spaces
 */
export const normalizeAgencyName = (name: string): string => {
  return name.toLowerCase().trim().replace(/\s+/g, ' ');
};

/**
 * Checks if two agency names might be referring to the same agency
 * by checking abbreviations and alternate names
 */
export const areAgencyNamesRelated = (name1: string, name2: string): boolean => {
  const normalizedName1 = normalizeAgencyName(name1);
  const normalizedName2 = normalizeAgencyName(name2);
  
  // Direct match
  if (normalizedName1 === normalizedName2) {
    return true;
  }
  
  // Check if either name contains the other
  if (normalizedName1.includes(normalizedName2) || normalizedName2.includes(normalizedName1)) {
    return true;
  }
  
  // Check mappings
  for (const [key, alternateNames] of Object.entries(AGENCY_MAPPINGS)) {
    // If name1 is the key or an alternate name
    if (normalizedName1 === key || alternateNames.includes(normalizedName1)) {
      // And name2 is the key or an alternate name
      if (normalizedName2 === key || alternateNames.includes(normalizedName2)) {
        return true;
      }
    }
  }
  
  return false;
};

/**
 * Gets all potential variations of an agency name including abbreviations
 * and full names for search purposes
 */
export const getAgencyNameVariations = (name: string): string[] => {
  const normalizedName = normalizeAgencyName(name);
  const variations: string[] = [normalizedName];
  
  // Add mapped variations
  for (const [key, alternateNames] of Object.entries(AGENCY_MAPPINGS)) {
    if (normalizedName === key) {
      variations.push(...alternateNames);
    } else if (alternateNames.includes(normalizedName)) {
      variations.push(key);
      // Add other alternates except the one that matches
      variations.push(...alternateNames.filter(n => n !== normalizedName));
    }
  }
  
  return [...new Set(variations)]; // Remove duplicates
};
