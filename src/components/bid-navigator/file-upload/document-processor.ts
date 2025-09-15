
/**
 * Document processor utilities
 * Contains functions for processing document structure and extracting key phrases
 */

/**
 * Generate metadata from document name and other information
 */
export const generateDocumentMetadata = (fileName: string) => {
  const metadata = {
    title: '',
    agency: '',
    rfpNumber: '',
    deadline: '',
    type: 'RFP'
  };
  
  // Extract information from filename
  if (fileName) {
    // Try to extract agency name
    const agencyMatches = fileName.match(/((?:[A-Z][A-Za-z]+\s)+(?:Authority|Agency|Administration|Department|Bureau|Office|Division|Corporation|Commission))/);
    if (agencyMatches && agencyMatches[1]) {
      metadata.agency = agencyMatches[1].trim();
    }
    
    // Try to extract RFP number
    const rfpNumberMatches = fileName.match(/([A-Z0-9]+-[A-Z0-9]+(?:-[A-Z0-9]+)*)/);
    if (rfpNumberMatches && rfpNumberMatches[1]) {
      metadata.rfpNumber = rfpNumberMatches[1].trim();
    }
    
    // Try to identify document type
    if (fileName.toLowerCase().includes('rfp')) {
      metadata.type = 'RFP';
    } else if (fileName.toLowerCase().includes('rfq')) {
      metadata.type = 'RFQ';
    } else if (fileName.toLowerCase().includes('rfi')) {
      metadata.type = 'RFI';
    } else if (fileName.toLowerCase().includes('ifb')) {
      metadata.type = 'IFB';
    }
    
    // Set title from filename
    metadata.title = fileName.replace(/\.[^/.]+$/, '');
  }
  
  return metadata;
};

/**
 * Process document structure to extract sections
 */
export const processDocumentStructure = (content: string) => {
  // Basic structure detection
  const sections = [];
  
  if (!content) {
    return sections;
  }
  
  // Look for section headers (all caps, numbered sections, etc.)
  const sectionHeaderPatterns = [
    /^([IVX]+)\.\s+([A-Z][A-Z\s]+[A-Z])/gm,  // Roman numerals
    /^(\d+(?:\.\d+)?)\.\s+([A-Z][A-Z\s]+[A-Z])/gm,  // Numbered sections
    /^([A-Z][A-Z\s\-]+[A-Z])$/gm,  // ALL CAPS lines
  ];
  
  let sectionMatches = [];
  
  // Find all section headers using different patterns
  for (const pattern of sectionHeaderPatterns) {
    let match;
    while ((match = pattern.exec(content)) !== null) {
      const prefix = match[1] || '';
      const title = match[2] || match[0];
      const startIndex = match.index;
      
      sectionMatches.push({
        prefix,
        title: title.trim(),
        startIndex
      });
    }
  }
  
  // Sort sections by their position in the document
  sectionMatches.sort((a, b) => a.startIndex - b.startIndex);
  
  // Create sections with their content
  for (let i = 0; i < sectionMatches.length; i++) {
    const section = sectionMatches[i];
    const nextSection = sectionMatches[i + 1];
    
    const sectionContent = nextSection 
      ? content.substring(section.startIndex, nextSection.startIndex)
      : content.substring(section.startIndex);
    
    sections.push({
      title: section.title,
      prefix: section.prefix,
      content: sectionContent.trim(),
      startIndex: section.startIndex
    });
  }
  
  return sections;
};

/**
 * Extract key phrases from document content
 */
export const extractKeyPhrases = (content: string) => {
  const keyPhrases = {
    deadlines: [],
    requirements: [],
    contacts: []
  };
  
  if (!content) {
    return keyPhrases;
  }
  
  // Extract deadline phrases
  const deadlinePatterns = [
    /(?:proposals|bids|offers|submissions|responses)(?:.{1,50})due(?:.{1,80})by(?:.{1,30})((?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(?:st|nd|rd|th)?[,\s]+\d{4}|\d{1,2}\/\d{1,2}\/\d{2,4}|\d{1,2}\-\d{1,2}\-\d{2,4})/gi,
    /due\s+date:?\s*((?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(?:st|nd|rd|th)?[,\s]+\d{4}|\d{1,2}\/\d{1,2}\/\d{2,4}|\d{1,2}\-\d{1,2}\-\d{2,4})/gi
  ];
  
  for (const pattern of deadlinePatterns) {
    let match;
    while ((match = pattern.exec(content)) !== null) {
      const context = content.substring(
        Math.max(0, match.index - 50),
        Math.min(content.length, match.index + match[0].length + 50)
      );
      keyPhrases.deadlines.push({
        date: match[1],
        context
      });
    }
  }
  
  // Extract requirement phrases
  const requirementPatterns = [
    /(?:contractor|vendor|offeror|bidder)(?:.{1,20})(?:must|shall|will)(?:\s+be\s+required\s+to)?(?:.{1,100}?)(?=\.|\n)/gi,
    /(?:requirements?|qualifications?)(?:.{1,10})(?:include|are)(?:.{1,100}?)(?=\.|\n)/gi
  ];
  
  for (const pattern of requirementPatterns) {
    let match;
    while ((match = pattern.exec(content)) !== null) {
      keyPhrases.requirements.push(match[0].trim());
      if (keyPhrases.requirements.length >= 10) break;
    }
  }
  
  // Extract contact phrases
  const contactPatterns = [
    /(?:questions|inquiries)(?:.{1,50})(?:directed|submitted|sent)(?:.{1,50})(?:to|contact)(?:.{1,100}?)(?=\.|\n)/gi,
    /(?:contact|officer|specialist)(?:.{1,10})(?:for|is)(?:.{1,100}?)(?=\.|\n)/gi
  ];
  
  for (const pattern of contactPatterns) {
    let match;
    while ((match = pattern.exec(content)) !== null) {
      keyPhrases.contacts.push(match[0].trim());
      if (keyPhrases.contacts.length >= 5) break;
    }
  }
  
  return keyPhrases;
};
