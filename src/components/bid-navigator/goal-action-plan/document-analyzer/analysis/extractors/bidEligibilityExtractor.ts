
/**
 * Extracts bid eligibility information from document content
 * to match the Eligibility & Qualification Requirements section
 */
export const extractBidEligibility = async (content: string) => {
  const eligibilityData = {
    "Business Classification": "",
    "Certifications Required": "",
    "Experience or Past Performance Requirements": "",
    "Financial Capability Requirements": "",
    "Certification/Licensing Requirements": "",
    "Special Tools/Equipment Required": "",
    "Additional Eligibility Requirements": "",
    "Insurance Requirements": "",
    "Bonding Requirements": ""
  };
  
  // Extract business classification requirements
  const classificationPatterns = [
    /small business/i,
    /minority[- ]owned/i,
    /women[- ]owned/i,
    /service[- ]disabled veteran/i,
    /8a/i,
    /hubzone/i,
    /disadvantaged business/i
  ];
  
  // Check for business classifications
  for (const pattern of classificationPatterns) {
    if (pattern.test(content)) {
      const match = content.match(new RegExp(`.{0,50}${pattern.source}.{0,50}`, 'i'));
      if (match && match[0]) {
        eligibilityData["Business Classification"] += (eligibilityData["Business Classification"] ? ", " : "") + 
          match[0].replace(/\s+/g, ' ').trim();
      }
    }
  }
  
  // Extract certification requirements
  const certPatterns = [
    /certification(?:s)? required/i,
    /must be certified/i,
    /required certification/i
  ];
  
  for (const pattern of certPatterns) {
    const match = content.match(new RegExp(`${pattern.source}[^.]*\\.`, 'i'));
    if (match && match[0]) {
      eligibilityData["Certifications Required"] = match[0].replace(pattern, '').trim();
      break;
    }
  }
  
  // Extract insurance requirements
  const insurancePatterns = [
    /insurance requirements/i,
    /required insurance/i,
    /insurance coverage/i
  ];
  
  for (const pattern of insurancePatterns) {
    const match = content.match(new RegExp(`${pattern.source}[^.]*\\.`, 'i'));
    if (match && match[0]) {
      eligibilityData["Insurance Requirements"] = match[0].trim();
      break;
    }
  }
  
  // Extract bonding requirements
  const bondingPatterns = [
    /bond requirements/i,
    /performance bond/i,
    /payment bond/i,
    /bid bond/i
  ];
  
  for (const pattern of bondingPatterns) {
    const match = content.match(new RegExp(`.{0,100}${pattern.source}.{0,100}`, 'i'));
    if (match && match[0]) {
      eligibilityData["Bonding Requirements"] += (eligibilityData["Bonding Requirements"] ? ", " : "") + 
        match[0].replace(/\s+/g, ' ').trim();
    }
  }
  
  // Extract experience requirements
  const experiencePatterns = [
    /years? of experience/i,
    /similar projects?/i,
    /past performance/i
  ];
  
  for (const pattern of experiencePatterns) {
    const match = content.match(new RegExp(`.{0,100}${pattern.source}.{0,100}`, 'i'));
    if (match && match[0]) {
      eligibilityData["Experience or Past Performance Requirements"] += 
        (eligibilityData["Experience or Past Performance Requirements"] ? ", " : "") + 
        match[0].replace(/\s+/g, ' ').trim();
    }
  }
  
  return eligibilityData;
};
