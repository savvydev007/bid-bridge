
/**
 * Extracts evaluation criteria from document content
 * to match the Evaluation & Award Criteria section
 */
export const extractEvaluationCriteria = async (content: string) => {
  const evaluationData = {
    "Key Factors for Awarding": "",
    "LPTA or Best Value Selection": "",
    "Estimated Award Timeline": "",
    "Debriefing Process": "",
    "How to Protest": "",
    "Protest Deadlines": "",
    "Protest Expectations": "",
    "Negotiation Process": ""
  };
  
  // Determine if LPTA or Best Value
  if (content.match(/lowest price technically acceptable|LPTA/i)) {
    evaluationData["LPTA or Best Value Selection"] = "LPTA (Lowest Price Technically Acceptable)";
  } else if (content.match(/best value|tradeoff/i)) {
    evaluationData["LPTA or Best Value Selection"] = "Best Value";
  }
  
  // Extract key evaluation factors
  const evaluationFactorPatterns = [
    /evaluation factors?/i,
    /evaluation criteria/i,
    /award criteria/i,
    /selection criteria/i
  ];
  
  for (const pattern of evaluationFactorPatterns) {
    const match = content.match(new RegExp(`${pattern.source}[^.]*?[:].{5,200}?[.]`, 'i'));
    if (match && match[0]) {
      evaluationData["Key Factors for Awarding"] = match[0].replace(/\s+/g, ' ').trim();
      break;
    }
  }
  
  // Extract award timeline
  const awardTimelinePatterns = [
    /award(?:ed)? (?:is )?(?:expected|anticipated)/i,
    /anticipate(?:d)? award/i,
    /expected award date/i
  ];
  
  for (const pattern of awardTimelinePatterns) {
    const match = content.match(new RegExp(`${pattern.source}.{5,50}?[.]`, 'i'));
    if (match && match[0]) {
      evaluationData["Estimated Award Timeline"] = match[0].replace(/\s+/g, ' ').trim();
      break;
    }
  }
  
  // Extract protest information
  const protestPatterns = [
    /(?:how to|filing a) protest/i,
    /protest procedures?/i,
    /protests must be/i
  ];
  
  for (const pattern of protestPatterns) {
    const match = content.match(new RegExp(`${pattern.source}.{5,150}?[.]`, 'i'));
    if (match && match[0]) {
      evaluationData["How to Protest"] = match[0].replace(/\s+/g, ' ').trim();
      break;
    }
  }
  
  // Extract protest deadlines
  const deadlinePatterns = [
    /protest.{0,20}?within (\d+) (?:calendar|business) days/i,
    /protest.{0,30}?deadline/i
  ];
  
  for (const pattern of deadlinePatterns) {
    const match = content.match(pattern);
    if (match) {
      if (match[1]) {
        evaluationData["Protest Deadlines"] = `Within ${match[1]} days`;
      } else {
        const sentenceMatch = content.match(new RegExp(`${pattern.source}.{5,100}?[.]`, 'i'));
        if (sentenceMatch && sentenceMatch[0]) {
          evaluationData["Protest Deadlines"] = sentenceMatch[0].replace(/\s+/g, ' ').trim();
        }
      }
      break;
    }
  }
  
  return evaluationData;
};
