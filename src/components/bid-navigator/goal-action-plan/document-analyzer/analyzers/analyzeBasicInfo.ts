
import { extractTitle, extractAgency, extractRfpNumber, extractDeadline, extractDuration } from '../../../response-wizard/document-extraction';
import { ProjectInfo, TocItem } from '../../types';

interface AnalyzeBasicInfoInput {
  content: string;
  document: any;
}

export const analyzeBasicInfo = (
  content: string,
  document: any
): { projectInfo: ProjectInfo; tocData: TocItem[] } => {
  // Extract project info with improved AI-like pattern matching
  const title = extractTitle(content) || (document.name || 'Unknown Project Title');
  const agency = extractAgency(content) || 'Unknown Agency';
  const rfpNumber = extractRfpNumber(content) || 'Unknown RFP Number';
  const deadline = extractDeadline(content) || 'Unknown Deadline';
  const duration = extractDuration(content) || 'Unknown Duration';
  
  // Determine document type from the document object if available
  const type = document?.type || 'MAIN_SOLICITATION';
  
  // Try to extract solicitation type
  const solicitationType = extractSolicitationType(content) || 'Main Solicitation';
  
  // Try to extract contract type
  const contractType = extractContractType(content) || null;

  // Create unified project info object with full content for deeper analysis
  const projectInfo: ProjectInfo = {
    title,
    agency,
    rfpNumber,
    deadline,
    duration,
    type, // Add the document type to projectInfo
    content,  // Store the full content for reference and detailed extraction
    solicitationType,
    contractType
  };

  // For ToC, we'll extract more comprehensive data
  let tocData: TocItem[] = [];
  
  // Try to extract ToC from the document content
  const tocSectionMatch = content.match(/(?:TABLE OF CONTENTS|Contents|Table of Contents)[^\n]*\n([\s\S]*?)(?:\n\s*\n\s*\d|\n\s*SECTION|\n\s*\d+\.\s+[A-Z]|\n\s*\[End of|END|$)/i);
  
  if (tocSectionMatch && tocSectionMatch[1]) {
    const tocSection = tocSectionMatch[1];
    
    // Extract items with section numbers, titles, and optional page numbers
    const tocItemMatches = tocSection.matchAll(/(?:^|\n)\s*((?:\d+\.?)+|[A-Z]\.?|[IVX]+\.?)\s+([^\n]*?)(?:\s{2,}|\t+)(?:\.{2,}|\s{2,})?\s*(\d+)?(?:\n|$)/gm);
    
    let id = 1;
    for (const match of tocItemMatches) {
      tocData.push({
        id: id,
        section: match[1].trim(),
        title: match[2].trim(),
        page: match[3] ? match[3].trim() : undefined,
        level: id <= 3 ? 1 : (id <= 6 ? 2 : 3) // Assign level based on order - first items are higher level
      });
      id++;
    }
  }
  
  // If no structured ToC found, use a fallback
  if (tocData.length === 0) {
    tocData = [
      { id: 1, section: '1.0', title: 'Introduction', page: '1', level: 1 },
      { id: 2, section: '2.0', title: 'Scope of Work', page: '5', level: 1 },
      { id: 3, section: '3.0', title: 'Proposal Requirements', page: '12', level: 1 },
      { id: 4, section: '4.0', title: 'Evaluation Criteria', page: '18', level: 2 },
      { id: 5, section: '5.0', title: 'Contract Terms', page: '25', level: 2 }
    ];
  }

  return { projectInfo, tocData };
};

// Additional extraction functions
const extractSolicitationType = (content: string): string | null => {
  const patterns = [
    /(?:type|kind)\s+of\s+(?:solicitation|procurement)(?:\s+is)?\s*[:\-]?\s*([A-Za-z\s\-\/]+?)(?:\.|\n|$)/i,
    /(?:this is an?|this document is an?)\s+([A-Za-z\s\-\/]+?(?:RFP|RFQ|IFB|RFI|RFS|ITB))(?:\.|\n|$)/i,
    /(?:RFP|RFQ|IFB|RFI|RFS|ITB)\s+(?:\w+\s+){0,3}(?:solicitation|procurement)/i
  ];
  
  for (const pattern of patterns) {
    const match = content.match(pattern);
    if (match) {
      if (match[1]) {
        return match[1].trim();
      } else {
        // If we matched but didn't capture a group, extract the solicitation type from the match
        const typeMatch = match[0].match(/(RFP|RFQ|IFB|RFI|RFS|ITB)/i);
        if (typeMatch) {
          return typeMatch[0].toUpperCase();
        }
      }
    }
  }
  
  // Check for common solicitation types in the content
  const typeKeywords = [
    { type: 'Request for Proposal (RFP)', keywords: [/request for proposal/i, /RFP/i] },
    { type: 'Request for Quotation (RFQ)', keywords: [/request for quotation/i, /RFQ/i] },
    { type: 'Invitation for Bid (IFB)', keywords: [/invitation for bid/i, /IFB/i] },
    { type: 'Request for Information (RFI)', keywords: [/request for information/i, /RFI/i] }
  ];
  
  for (const { type, keywords } of typeKeywords) {
    for (const keyword of keywords) {
      if (content.match(keyword)) {
        return type;
      }
    }
  }
  
  return null;
};

const extractContractType = (content: string): string | null => {
  const patterns = [
    /(?:contract|agreement)\s+type(?:\s+is)?\s*[:\-]?\s*([A-Za-z\s\-\/]+?)(?:\.|\n|$)/i,
    /(?:this is an?|this will be an?)\s+([A-Za-z\s\-]+?(?:fixed[\s\-]price|cost[\s\-]plus|time[\s\-]and[\s\-]materials))(?:\.|\n|$)/i
  ];
  
  for (const pattern of patterns) {
    const match = content.match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  
  // Check for common contract types in the content
  const typeKeywords = [
    { type: 'Fixed Price', keywords: [/fixed[\s\-]price/i, /firm[\s\-]fixed[\s\-]price/i, /FFP/i] },
    { type: 'Cost-Plus', keywords: [/cost[\s\-]plus/i, /cost reimbursement/i, /CPFF/i, /CPIF/i] },
    { type: 'Time & Materials', keywords: [/time[\s\-]and[\s\-]materials/i, /T&M/i] },
    { type: 'Indefinite Delivery', keywords: [/indefinite delivery/i, /IDIQ/i] }
  ];
  
  for (const { type, keywords } of typeKeywords) {
    for (const keyword of keywords) {
      if (content.match(keyword)) {
        return type;
      }
    }
  }
  
  return null;
};
