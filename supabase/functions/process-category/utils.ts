
// Helper functions for process-category edge function

// Validate if the category data has the correct structure
export const isValidCategory = (data: any): boolean => {
  if (!data || typeof data !== 'object') return false;
  if (typeof data.summary !== 'string') return false;
  if (!Array.isArray(data.keywords)) return false;
  
  // Fields are optional now since we're not focusing on specific field extraction
  if (data.fields && typeof data.fields !== 'object') return false;
  
  return true;
};

// Extract JSON from OpenAI response text
export const extractJSONFromText = (text: string): any => {
  try {
    // First try if the text is already valid JSON
    return JSON.parse(text);
  } catch (e) {
    // If not, try to extract JSON from the text
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch (e2) {
        throw new Error(`Failed to parse JSON from OpenAI response: ${text.substring(0, 100)}...`);
      }
    }
    throw new Error(`No JSON found in OpenAI response: ${text.substring(0, 100)}...`);
  }
};

// Call OpenAI with the improved prompt structure
export const callOpenAI = async (category: string, content: string, apiKey: string): Promise<any> => {
  if (!apiKey) {
    throw new Error('OpenAI API key not provided');
  }

  // Create improved category-based prompt
  const prompt = `
You are reviewing a government RFP. Summarize what this document says about ${category}.
Provide a sentence summary (10 max) and 5 relevant keywords.

Return the output in this format:
{
  "summary": "...",
  "keywords": ["...", "...", "..."]
}

Document excerpt:
${content.substring(0, 4000)}
`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are an AI assistant that summarizes government RFP documents.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.2,
        max_tokens: 800,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`OpenAI API error: ${response.status} ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    if (!data.choices || !data.choices[0] || !data.choices[0].message || !data.choices[0].message.content) {
      throw new Error('Invalid response from OpenAI');
    }

    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error calling OpenAI:', error);
    throw error;
  }
};

// Chunk content into smaller pieces for processing
export const chunkContent = (content: string): { startIndex: number; endIndex: number; content: string }[] => {
  const chunks = [];
  const chunkSize = 4000;
  
  for (let i = 0; i < content.length; i += chunkSize) {
    chunks.push({
      startIndex: i,
      endIndex: Math.min(i + chunkSize, content.length),
      content: content.substring(i, Math.min(i + chunkSize, content.length))
    });
  }
  
  return chunks;
};

// Get document content from Supabase
export const getDocumentContent = async (supabase: any, documentId: string): Promise<string> => {
  // Try to get the cleaned_rfp_text first, fall back to content
  const { data, error } = await supabase
    .from('knowledge_bank_documents')
    .select('content, cleaned_rfp_text')
    .eq('id', documentId)
    .single();
  
  if (error) {
    throw new Error(`Error fetching document content: ${error.message}`);
  }
  
  if (!data) {
    throw new Error('Document not found');
  }
  
  return data.cleaned_rfp_text || data.content || '';
};

// Create a fallback/empty category response in case of API failure
export const createFallbackCategory = (category: string): any => {
  return {
    summary: `⚠️ OpenAI analysis failed for ${category}`,
    keywords: [],
    fields: {}
  };
};
