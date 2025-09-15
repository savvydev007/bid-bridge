
/**
 * Utilities for analyzing document tone and generating recommendations
 */

// Extract representative phrases from the document
export const extractKeyPhrases = (content: string): string[] => {
  const phrases: string[] = [];
  
  // Look for phrases that would be common in formal documents
  const formalPhrasePatterns = [
    /[^.!?]*\b(hereby|pursuant to|aforementioned|set forth|in accordance with)\b[^.!?]*/gi,
    /[^.!?]*\b(we are pleased to|our team is committed to|we understand|we propose)\b[^.!?]*/gi,
    /[^.!?]*\b(as requested in the RFP|as outlined in the requirements)\b[^.!?]*/gi
  ];
  
  formalPhrasePatterns.forEach(pattern => {
    const matches = content.match(pattern);
    if (matches) {
      phrases.push(...matches.slice(0, 2).map(m => m.trim()));
    }
  });
  
  // If we haven't found enough phrases, extract some sentences
  if (phrases.length < 3) {
    const sentences = content.match(/[^.!?]+[.!?]+/g) || [];
    for (let i = 0; i < sentences.length && phrases.length < 5; i += 20) {
      if (sentences[i] && sentences[i].length > 30 && sentences[i].length < 150) {
        phrases.push(sentences[i].trim());
      }
    }
  }
  
  return phrases.slice(0, 5); // Return up to 5 key phrases
};

// Calculate formality score based on text content
export const calculateFormality = (content: string): number => {
  // In a real app, use NLP for this analysis
  // Here we're using simple pattern matching
  
  // Count formal language markers
  const formalMarkers = [
    'hereby', 'pursuant', 'accordingly', 'furthermore', 'nevertheless',
    'therefore', 'thus', 'wherein', 'whereby', 'notwithstanding',
    'shall', 'must', 'require', 'comply', 'submit', 'formal',
    'compliance', 'regulations', 'specifications', 'in accordance with'
  ];
  
  // Count informal language markers
  const informalMarkers = [
    'just', 'pretty', 'quite', 'yeah', 'hey', 'okay', 'ok',
    'lot', 'lots', 'tons', 'like', 'cool', 'awesome', 'amazing',
    'great', 'basically', 'actually', 'really', 'totally'
  ];
  
  let formalCount = 0;
  let informalCount = 0;
  
  formalMarkers.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    const matches = content.match(regex);
    if (matches) formalCount += matches.length;
  });
  
  informalMarkers.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    const matches = content.match(regex);
    if (matches) informalCount += matches.length;
  });
  
  // Calculate formality ratio and convert to a 0-100 scale
  const totalMarkers = formalCount + informalCount;
  if (totalMarkers === 0) return 70; // Default for government documents
  
  const formalityRatio = formalCount / totalMarkers;
  return Math.min(Math.round(formalityRatio * 100), 100);
};

// Calculate confidence score based on text content
export const calculateConfidence = (content: string): number => {
  // Count confident language markers
  const confidentMarkers = [
    'will', 'ensure', 'guarantee', 'proven', 'expert', 'leading',
    'extensive experience', 'successfully', 'excellence', 'confident',
    'certainly', 'without doubt', 'definitely', 'absolutely'
  ];
  
  // Count tentative language markers
  const tentativeMarkers = [
    'may', 'might', 'could', 'should', 'potentially', 'possibly',
    'perhaps', 'hope to', 'aim to', 'try to', 'attempt to',
    'if possible', 'we believe', 'we think'
  ];
  
  let confidentCount = 0;
  let tentativeCount = 0;
  
  confidentMarkers.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    const matches = content.match(regex);
    if (matches) confidentCount += matches.length;
  });
  
  tentativeMarkers.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    const matches = content.match(regex);
    if (matches) tentativeCount += matches.length;
  });
  
  // Calculate confidence ratio and convert to a 0-100 scale
  const totalMarkers = confidentCount + tentativeCount;
  if (totalMarkers === 0) return 60; // Default value
  
  const confidenceRatio = confidentCount / totalMarkers;
  return Math.min(Math.round(confidenceRatio * 100), 100);
};

// Determine the dominant tone of the document
export const determineDominantTone = (content: string): string => {
  // Simple heuristics to determine tone
  const toneMarkers = {
    'professional': [
      'professional', 'expertise', 'experience', 'qualified', 'standard',
      'process', 'methodology', 'approach', 'strategy'
    ],
    'confident': [
      'confident', 'proven', 'leading', 'best', 'superior', 'exceptional',
      'outstanding', 'excellent', 'guarantee', 'ensure'
    ],
    'concise': [
      'brief', 'concise', 'summarize', 'outline', 'overview', 'key points'
    ],
    'technical': [
      'technical', 'specification', 'system', 'infrastructure', 'architecture',
      'framework', 'platform', 'solution', 'implementation'
    ],
    'persuasive': [
      'value', 'benefit', 'advantage', 'opportunity', 'improve', 'enhance',
      'optimize', 'maximize', 'leverage', 'strategic'
    ]
  };
  
  const toneCounts: Record<string, number> = {
    'professional': 0,
    'confident': 0,
    'concise': 0,
    'technical': 0,
    'persuasive': 0
  };
  
  Object.entries(toneMarkers).forEach(([tone, markers]) => {
    markers.forEach(word => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      const matches = content.match(regex);
      if (matches) toneCounts[tone] += matches.length;
    });
  });
  
  // Find the tone with the highest count
  let maxTone = 'professional';
  let maxCount = 0;
  
  Object.entries(toneCounts).forEach(([tone, count]) => {
    if (count > maxCount) {
      maxTone = tone;
      maxCount = count;
    }
  });
  
  return maxTone;
};

// Generate recommendations based on the analysis
export const generateRecommendations = (
  content: string, 
  tone: string, 
  formality: number, 
  confidence: number
): string[] => {
  const recommendations: string[] = [];
  
  // Analyze the content for potential areas of improvement
  if (formality > 80) {
    recommendations.push('Consider using slightly less formal language to improve readability and engagement.');
  } else if (formality < 50 && content.includes('RFP')) {
    recommendations.push('Increase formality for this government bid response - use more professional terminology.');
  }
  
  if (confidence < 40) {
    recommendations.push('Use more confident language - replace tentative terms like "may" or "try to" with "will" and "ensure".');
  } else if (confidence > 85) {
    recommendations.push('Balance confident statements with evidence - support assertions with specific examples.');
  }
  
  // Add tone-specific recommendations
  if (tone === 'professional') {
    recommendations.push('Maintain professional tone while adding customer-specific examples to personalize your response.');
  } else if (tone === 'technical') {
    recommendations.push('Balance technical details with clear explanations of benefits and value to the client.');
  } else if (tone === 'persuasive') {
    recommendations.push('Support persuasive claims with concrete evidence and past performance metrics.');
  }
  
  // Analyze specific content elements
  if (content.includes('requirements') || content.includes('compliance')) {
    recommendations.push('Explicitly address each requirement with a clear "Complies" statement followed by your approach.');
  }
  
  if (content.includes('deadline') || content.includes('timeline')) {
    recommendations.push('Emphasize your ability to meet all project deadlines and milestones.');
  }
  
  if (content.includes('past performance') || content.includes('experience')) {
    recommendations.push('Highlight relevant past performance with government clients of similar size and scope.');
  }
  
  return recommendations.slice(0, 4); // Limit to 4 recommendations
};

// Generate a sample text based on the document content
export const generateContextualSample = (content: string): string | null => {
  // Extract agency/department name
  const agencyMatch = content.match(/(?:agency|department|organization|bureau):?\s*([^.,;]+)/i) ||
                       content.match(/(?:submitted to|prepared for):?\s*([^.,;]+)/i);
  
  const agency = agencyMatch ? agencyMatch[1].trim() : 'government';
  
  // Extract project type
  const projectMatch = content.match(/(?:project|program|initiative|procurement):?\s*([^.,;]+)/i) ||
                        content.match(/(?:RFP for|bid for):?\s*([^.,;]+)/i);
  
  const project = projectMatch ? projectMatch[1].trim() : 'project';
  
  // Create contextual sample
  return `Our company has extensive experience delivering solutions to ${agency} clients. We are confident in our ability to meet all requirements for this ${project} and deliver exceptional results on time and within budget.`;
};

// Transform sample text based on tone settings
export const transformSampleText = (
  sampleText: string, 
  tone: string, 
  confidence: number[],
  formality: number[],
  creativity: number[]
): string => {
  // Simulate how the text would change based on settings
  let transformedText = sampleText;
  
  if (tone === 'confident' && confidence[0] > 70) {
    transformedText = transformedText.replace('committed to', 'exceptionally capable of');
    transformedText = transformedText.replace('experience in', 'proven track record of');
  } else if (tone === 'concise' && formality[0] < 30) {
    transformedText = "With 10+ years in government solutions, we'll meet all RFP requirements with excellent results.";
  } else if (creativity[0] > 70) {
    transformedText = "For over a decade, our team has pioneered innovative solutions for government partners. We're not just meeting RFP requirements—we're exceeding them with unparalleled dedication to excellence.";
  }
  
  return transformedText;
};
