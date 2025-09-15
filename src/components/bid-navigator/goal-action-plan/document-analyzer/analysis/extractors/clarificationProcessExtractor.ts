
/**
 * Extracts clarification process information from document content
 * to support Pre-Bid Activities section
 */
export const extractClarificationProcess = async (content: string) => {
  const clarificationData = {
    "Pre-Bid Meeting Required": "",
    "Meeting Date & Location": "",
    "Pre-Bid Details": ""
  };
  
  // Check if pre-bid meeting is required
  if (content.match(/mandatory pre.?bid|required pre.?bid|must attend/i)) {
    clarificationData["Pre-Bid Meeting Required"] = "Yes (Mandatory)";
  } else if (content.match(/optional pre.?bid|pre.?bid.{0,20}?conference|pre.?bid.{0,20}?meeting/i)) {
    clarificationData["Pre-Bid Meeting Required"] = "Yes (Optional)";
  } else {
    clarificationData["Pre-Bid Meeting Required"] = "Not specified";
  }
  
  // Extract pre-bid meeting date and location
  const meetingDatePatterns = [
    /pre.?bid.{0,30}?on\s+([^\n.]{5,50})\./i,
    /pre.?bid.{0,30}?scheduled for\s+([^\n.]{5,50})\./i,
    /pre.?bid.{0,30}?((?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},?\s+\d{4})/i
  ];
  
  for (const pattern of meetingDatePatterns) {
    const match = content.match(pattern);
    if (match && match[1]) {
      clarificationData["Meeting Date & Location"] = match[1].trim();
      
      // Look for location information near the date
      const locationMatch = content.match(new RegExp(`${match[1]}.{0,100}at\\s+([^.]{5,100})`, 'i'));
      if (locationMatch && locationMatch[1]) {
        clarificationData["Meeting Date & Location"] += ` at ${locationMatch[1].trim()}`;
      }
      break;
    }
  }
  
  // Extract pre-bid details
  const detailsPatterns = [
    /pre.?bid.{0,20}?conference will/i,
    /during the pre.?bid/i,
    /information.{0,30}?at the pre.?bid/i
  ];
  
  for (const pattern of detailsPatterns) {
    const match = content.match(new RegExp(`${pattern.source}.{5,150}?[.]`, 'i'));
    if (match && match[0]) {
      clarificationData["Pre-Bid Details"] = match[0].replace(/\s+/g, ' ').trim();
    }
  }
  
  return clarificationData;
};
