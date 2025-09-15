
/**
 * Extracts basic information from document content
 */
export const extractBasicInfo = async (content: string) => {
  const basicInfo = {
    title: '',
    agency: '',
    rfpNumber: '',
    deadline: '',
    duration: ''
  };
  
  // Extract potential title
  const titlePatterns = [
    /Request for Proposal[s]?[\s:]+([^\n]{5,100})/i,
    /RFP[\s:]+([^\n]{5,100})/i,
    /solicitation for[\s:]+([^\n]{5,100})/i,
    /title[\s:]+([^\n]{5,100})/i,
    /subject[\s:]+([^\n]{5,100})/i
  ];
  
  for (const pattern of titlePatterns) {
    const match = content.match(pattern);
    if (match && match[1] && match[1].trim().length > 3) {
      basicInfo.title = match[1].trim();
      break;
    }
  }
  
  // Extract agency name
  const agencyPatterns = [
    /issued by[\s:]+([^\n.]{3,50})/i,
    /agency[\s:]+([^\n.]{3,50})/i,
    /(Department of [^\n.]{3,40})/i,
    /([^\n]{3,40})\s+is soliciting/i
  ];
  
  for (const pattern of agencyPatterns) {
    const match = content.match(pattern);
    if (match && match[1] && match[1].trim().length > 3) {
      basicInfo.agency = match[1].trim();
      break;
    }
  }
  
  // Extract RFP number
  const rfpNumberPatterns = [
    /RFP\s+(?:No\.|Number|#)?\s*([\w\d\-]+)/i,
    /solicitation\s+(?:No\.|Number|#)?\s*([\w\d\-]+)/i,
    /reference\s+(?:No\.|Number|#)?\s*([\w\d\-]+)/i
  ];
  
  for (const pattern of rfpNumberPatterns) {
    const match = content.match(pattern);
    if (match && match[1] && match[1].trim().length > 2) {
      basicInfo.rfpNumber = match[1].trim();
      break;
    }
  }
  
  // Extract deadline
  const deadlinePatterns = [
    /due\s+(?:date|by)[\s:]+([^\n.]{3,50})/i,
    /submission\s+deadline[\s:]+([^\n.]{3,50})/i,
    /proposals\s+are\s+due[\s:]+([^\n.]{3,50})/i,
    /must\s+be\s+received\s+by[\s:]+([^\n.]{3,50})/i
  ];
  
  for (const pattern of deadlinePatterns) {
    const match = content.match(pattern);
    if (match && match[1] && match[1].trim().length > 3) {
      basicInfo.deadline = match[1].trim();
      break;
    }
  }
  
  // Extract contract duration
  const durationPatterns = [
    /period\s+of\s+performance[\s:]+([^\n.]{3,50})/i,
    /contract\s+(?:term|duration|period)[\s:]+([^\n.]{3,50})/i,
    /for\s+(?:a\s+)?period\s+of\s+([^\n.]{3,30})/i
  ];
  
  for (const pattern of durationPatterns) {
    const match = content.match(pattern);
    if (match && match[1] && match[1].trim().length > 2) {
      basicInfo.duration = match[1].trim();
      break;
    }
  }
  
  return basicInfo;
};
