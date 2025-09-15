
/**
 * Utilities for extracting requirements and bid eligibility information
 */

/**
 * Extract bid eligibility & vendor requirements
 */
export const extractBidEligibility = (content: string): Array<{category: string; requirement: string}> => {
  if (!content) return [];
  const eligibility: Array<{category: string; requirement: string}> = [];
  
  // Look for sections specifically about eligibility
  const eligibilitySections = content.match(/(?:Eligibility|Qualifications|Requirements for Vendors|Vendor Requirements|Offeror Qualifications|Contractor Qualifications|Minimum Requirements|Business Size|Small Business|Insurance Requirements|Bonding Requirements|Certification Requirements|Eligibility Criteria)(?::|\s-|\s–)?(?:\s*\n)?(?:[\s\S]+?)(?:\n\s*\n|\n\s*\d|\n\s*[A-Z]|$)/gi);
  
  if (eligibilitySections) {
    eligibilitySections.forEach(section => {
      // Business Classification & Size
      const businessSizeMatches = section.match(/(?:Small Business|SB|Woman-Owned|WOSB|HUBZone|8\(a\)|Service-Disabled Veteran-Owned|SDVOSB|Set-aside|Small Disadvantaged|Veteran-Owned|Minority-Owned|Socioeconomic|Size Standard|Business Classification|Business Size|Small Business Administration|SBA)(?:[^\n.]+)/gi);
      if (businessSizeMatches) {
        businessSizeMatches.forEach(match => {
          eligibility.push({
            category: "Business Classification & Size",
            requirement: match.trim()
          });
        });
      }
      
      // Experience & Past Performance
      const experienceMatches = section.match(/(?:experience|past performance|previous contracts|similar projects|years of experience|prior work|history|track record|proven ability|completed projects|references|similar scope|past clients)(?:[^\n.]+)/gi);
      if (experienceMatches) {
        experienceMatches.forEach(match => {
          eligibility.push({
            category: "Experience & Past Performance",
            requirement: match.trim()
          });
        });
      }
      
      // Financial & Insurance Requirements
      const financialMatches = section.match(/(?:financial capability|bonding|insurance|audited financials|credit rating|fiscal responsibility|financial stability|financial statement|financial capacity|cash flow|revenue|liability insurance|workers comp|professional liability|errors and omissions|E&O|general liability)(?:[^\n.]+)/gi);
      if (financialMatches) {
        financialMatches.forEach(match => {
          eligibility.push({
            category: "Financial & Insurance Requirements",
            requirement: match.trim()
          });
        });
      }
      
      // Certifications & Licensing
      const certificationMatches = section.match(/(?:certifications|licensing|ISO|CMMI|clearance|certified|accredited|registered|approved|authorized|permitted|credentials|qualified|security clearance|facility clearance|FCL|license)(?:[^\n.]+)/gi);
      if (certificationMatches) {
        certificationMatches.forEach(match => {
          eligibility.push({
            category: "Certifications & Licensing",
            requirement: match.trim()
          });
        });
      }
      
      // Service Delivery Requirements
      const serviceMatches = section.match(/(?:on-site|remote|delivery method|location|performed|service delivery|work location|place of performance|geographic|physical presence|virtual|telework)(?:[^\n.]+)/gi);
      if (serviceMatches) {
        serviceMatches.forEach(match => {
          eligibility.push({
            category: "Service Delivery Requirements",
            requirement: match.trim()
          });
        });
      }
      
      // Special Items & Tools Requirements
      const itemsMatches = section.match(/(?:tools|equipment|materials|software|hardware|supplies|special items|vendor-furnished|contractor-furnished|provide own|bring|tool kit)(?:[^\n.]+)/gi);
      if (itemsMatches) {
        itemsMatches.forEach(match => {
          eligibility.push({
            category: "Special Items & Tools",
            requirement: match.trim()
          });
        });
      }
    });
  }
  
  // Look for specific eligibility-related requirements throughout the document
  if (eligibility.length < 6) {
    // Search for business classification mentions
    const businessClassification = content.match(/(?:This \w+ is (?:a|an) |This \w+ has been designated as (?:a|an) |This contract is set aside for |This procurement is (?:a|an) )(?:Small Business|SB|Woman-Owned|WOSB|HUBZone|8\(a\)|Service-Disabled Veteran-Owned|SDVOSB|Set-aside|Small Disadvantaged|Veteran-Owned|Minority-Owned)(?:[^.]+)/gi);
    
    if (businessClassification) {
      businessClassification.forEach(match => {
        eligibility.push({
          category: "Business Classification & Size",
          requirement: match.trim()
        });
      });
    }
    
    // Search for insurance requirements
    const insuranceRequirements = content.match(/(?:Contractor|Vendor|Offeror|Bidder)(?:[^.]*?)(?:shall|must|is required to|will)(?:[^.]*?)(?:maintain|have|provide|carry|submit proof of)(?:[^.]*?)(?:insurance|liability|coverage|policy)(?:[^.]+)/gi);
    
    if (insuranceRequirements) {
      insuranceRequirements.forEach(match => {
        eligibility.push({
          category: "Financial & Insurance Requirements",
          requirement: match.trim()
        });
      });
    }
    
    // Search for certification requirements
    const certificationRequirements = content.match(/(?:Contractor|Vendor|Offeror|Bidder)(?:[^.]*?)(?:shall|must|is required to|will)(?:[^.]*?)(?:be certified|be licensed|have certification|maintain certification|possess|hold)(?:[^.]*?)(?:ISO|CMMI|certification|license|permit)(?:[^.]+)/gi);
    
    if (certificationRequirements) {
      certificationRequirements.forEach(match => {
        eligibility.push({
          category: "Certifications & Licensing",
          requirement: match.trim()
        });
      });
    }
  }
  
  return eligibility;
};

/**
 * Extract requirements - keep existing function
 */
export const extractRequirements = (content: string): Array<{id: number; title: string; description: string; deadline: string}> => {
  if (!content) return [];
  const requirements: Array<{id: number; title: string; description: string; deadline: string}> = [];
  
  // Look for requirement sections with expanded section names
  const requirementSections = content.match(/(?:Requirements|Deliverables|Technical Requirements|Scope of Work|Statement of Work|SOW|Technical Specifications|Performance Requirements|Functional Requirements|Project Requirements|Services Required|Tasks|Work Requirements):?(?:\s*\n)?([\s\S]+?)(?:\n\s*\n|\n\s*\d|\n\s*[A-Z]|$)/gi);
  
  if (requirementSections) {
    let id = 1;
    requirementSections.forEach(section => {
      // Extract individual requirements with improved pattern matching
      const requirementItems = section.match(/(?:•|\*|\d+\.|\-|[A-Z]\)|\([a-z]\))\s*([^\n]+)(?:\n\s*(?!•|\*|\d+\.|\-|[A-Z]\)|\([a-z]\))([^\n]+))?/gi);
      
      if (requirementItems) {
        requirementItems.forEach(item => {
          const lines = item.split('\n').map(line => line.trim());
          const title = lines[0].replace(/^(?:•|\*|\d+\.|\-|[A-Z]\)|\([a-z]\))\s*/, '').trim();
          const description = lines.length > 1 ? lines.slice(1).join(' ') : '';
          
          // Look for dates in the text with enhanced date pattern matching
          const dateMatch = item.match(/(?:due|by|deadline|complete by|deliver by|submit by|completion date|delivery date):?\s*(\d{1,2}[-\/\.]\d{1,2}[-\/\.]\d{2,4}|\w+\s+\d{1,2},?\s*\d{4}|\d{1,2}\s+\w+\s+\d{4})/i);
          let deadline = dateMatch ? dateMatch[1] : "See project timeline";
          
          // Secondary check for dates in nearby content
          if (deadline === "See project timeline") {
            const nearText = section.substring(Math.max(0, section.indexOf(item) - 100), 
                                             Math.min(section.length, section.indexOf(item) + item.length + 100));
            const nearbyDateMatch = nearText.match(/(?:due|by|deadline|complete|deliver):?\s*(\d{1,2}[-\/\.]\d{1,2}[-\/\.]\d{2,4}|\w+\s+\d{1,2},?\s*\d{4}|\d{1,2}\s+\w+\s+\d{4})/i);
            if (nearbyDateMatch) {
              deadline = nearbyDateMatch[1];
            }
          }
          
          requirements.push({
            id: id++,
            title,
            description: description || "Details specified in RFP document",
            deadline
          });
        });
      }
    });
  }
  
  // If no structured requirements found, try to find paragraph-style requirements
  if (requirements.length === 0) {
    const paragraphRequirements = content.match(/(?:The contractor|The vendor|The successful offeror|The selected firm|The awardee|The bidder|The respondent)(?:[^\n.]+)(?:shall|must|will be required to|is expected to|is responsible for|will provide|will perform|will deliver)(?:[^\n.]+)/gi);
    
    if (paragraphRequirements) {
      let id = 1;
      paragraphRequirements.forEach(para => {
        // Extract meaningful requirement titles
        const verbMatch = para.match(/(?:shall|must|will be required to|is expected to|is responsible for|will provide|will perform|will deliver)\s+([^\n,.]+)/i);
        const title = verbMatch ? `${verbMatch[1].trim().charAt(0).toUpperCase() + verbMatch[1].trim().slice(1)}` : `Requirement ${id}`;
        
        // Look for dates in the requirement text
        const dateMatch = para.match(/(?:due|by|deadline|complete by|deliver by):?\s*(\d{1,2}[-\/\.]\d{1,2}[-\/\.]\d{2,4}|\w+\s+\d{1,2},?\s*\d{4}|\d{1,2}\s+\w+\s+\d{4})/i);
        const deadline = dateMatch ? dateMatch[1] : "See project timeline";
        
        requirements.push({
          id: id++,
          title,
          description: para.trim(),
          deadline
        });
      });
    }
  }
  
  return requirements;
};
