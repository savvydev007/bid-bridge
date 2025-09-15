import { RetryConfig, APIError, SmartSummaryCategory } from './types.ts';

const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxAttempts: 3,
  initialDelay: 1000,
  maxDelay: 10000
};

export async function withRetry<T>(
  operation: () => Promise<T>,
  config: RetryConfig = DEFAULT_RETRY_CONFIG
): Promise<T> {
  let lastError: Error | null = null;
  let delay = config.initialDelay;

  for (let attempt = 1; attempt <= config.maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      
      // Check if we should retry based on error type
      if (!shouldRetry(error as APIError) || attempt === config.maxAttempts) {
        throw error;
      }

      // console.log(`Attempt ${attempt} failed, retrying in ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      delay = Math.min(delay * 2, config.maxDelay);
    }
  }

  throw lastError || new Error('Operation failed after max retries');
}

function shouldRetry(error: APIError): boolean {
  // Retry on rate limits and specific API errors
  if (error.status === 429) return true;
  if (error.status && error.status >= 500) return true;
  if (error.code === 'timeout') return true;
  return false;
}

export function chunkContent(content: string, maxLength: number = 15000): Array<{section: string, content: string}> {
  const chunks: Array<{section: string, content: string}> = [];
  
  // Split by paragraphs to maintain context
  const paragraphs = content.split(/\n\n+/);
  
  let currentChunk = '';
  let currentSection = 'introduction';
  
  // Try to identify sections in the document
  for (const paragraph of paragraphs) {
    // Look for potential section headers
    if (/^[A-Z0-9\s\.]{2,50}$/.test(paragraph.trim())) {
      // Looks like a section header
      if (currentChunk) {
        chunks.push({
          section: currentSection,
          content: currentChunk
        });
      }
      currentSection = paragraph.trim();
      currentChunk = paragraph;
    } else {
      // Add to current chunk if it fits
      if ((currentChunk + '\n\n' + paragraph).length <= maxLength) {
        currentChunk += (currentChunk ? '\n\n' : '') + paragraph;
      } else {
        // Save current chunk and start a new one
        if (currentChunk) {
          chunks.push({
            section: currentSection,
            content: currentChunk
          });
        }
        currentChunk = paragraph;
      }
    }
  }
  
  // Add the final chunk if there is one
  if (currentChunk) {
    chunks.push({
      section: currentSection,
      content: currentChunk
    });
  }
  
  return chunks;
}

export async function callOpenAI(
  prompt: string,
  openAIApiKey: string,
  model: string = 'gpt-4o-mini'
): Promise<string> {
  const startTime = performance.now();
  
  try {
    const response = await withRetry(async () => {
      const openAIResponse = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openAIApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: 'You analyze RFP documents and extract meaningful information.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.3,
          max_tokens: 1000,
        }),
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        const apiError = new Error(error.message || 'OpenAI API error') as APIError;
        apiError.status = response.status;
        apiError.code = error.code;
        throw apiError;
      }

      return response;
    });

    const data = await response.json();
    const duration = performance.now() - startTime;
    // console.log(`OpenAI API call completed in ${duration.toFixed(2)}ms`);
    
    return data.choices?.[0]?.message?.content || '';
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    throw error;
  }
}

// Intelligent prompting for each category
export const extractCategoryData = async (
  category: string,
  fieldsToExtract: string[],
  content: string,
  openAIApiKey: string
): Promise<SmartSummaryCategory> => {
  try {
    // console.log(`Extracting data for category: ${category} with ${fieldsToExtract.length} fields`);
    
    // Generate an intelligent prompt based on the category
    let prompt = generateCategoryPrompt(category, fieldsToExtract, content);
    
    // Call OpenAI with the prompt
    const responseText = await callOpenAI(prompt, openAIApiKey);
    
    // Process the response into structured data
    const result = processResponseToCategory(category, fieldsToExtract, responseText);
    
    // console.log(`Successfully extracted data for ${category}`);
    return result;
  } catch (error) {
    console.error(`Error extracting data for ${category}:`, error);
    throw error;
  }
};

// Generate an intelligent prompt for each category
export const generateCategoryPrompt = (
  category: string, 
  fieldsToExtract: string[],
  content: string
): string => {
  // Base system prompt for all categories
  const basePrompt = `You are an expert at analyzing government solicitation documents (RFPs, RFQs, etc.).
I will provide content from a government solicitation document, and I need you to extract specific information about the "${category}" section.
Please respond with the requested information in a clear and concise manner. If the information is not found, respond with "Not specified".`;

  // Category-specific prompts
  const fieldPrompts = fieldsToExtract.map(field => {
    return `What is the ${field}? (Respond with just the value, no explanation)`;
  }).join('\n');
  
  return `${basePrompt}

Here are the specific pieces of information I need:
${fieldPrompts}

Government solicitation document content:
${content.substring(0, 8000)}`;
}

export const processResponseToCategory = (
  category: string,
  fieldsToExtract: string[],
  responseText: string
): SmartSummaryCategory => {
  // console.log(`Processing response for ${category}, text length: ${responseText.length}`);
  
  const fields: Record<string, string> = {};
  
  // Extract field values from the response
  for (const field of fieldsToExtract) {
    // Try to find the field in the response
    const fieldRegex = new RegExp(`${field}[:\\-]?\\s*([^\n]+)`, 'i');
    const match = responseText.match(fieldRegex);
    
    // Assign the value or default to "Not specified"
    fields[field] = match && match[1].trim() ? match[1].trim() : "Not specified";
  }
  
  // Generate a summary and keywords
  const filledFields = Object.values(fields).filter(v => v !== "Not specified");
  const summary = filledFields.length > 0 
    ? `Found ${filledFields.length} items related to ${category}.` 
    : `No specific information found about ${category}.`;
  
  // Extract keywords from field values
  const keywords = extractKeywords(filledFields, category);
  
  return {
    summary,
    keywords,
    fields
  };
}

// Extract keywords from field values
function extractKeywords(fieldValues: string[], category: string): string[] {
  const keywords: string[] = [category.toLowerCase()];
  
  // Get words from fields that are specified
  const allWords = fieldValues.join(' ').toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 3 && !isCommonWord(word));
  
  // Add unique words
  const uniqueWords = Array.from(new Set(allWords));
  keywords.push(...uniqueWords.slice(0, 10));
  
  return keywords;
}

// Check if a word is common and should be excluded from keywords
function isCommonWord(word: string): boolean {
  const commonWords = new Set([
    "with", "that", "this", "will", "from", "have", "been", "were", "they", "their",
    "should", "would", "could", "about", "there", "these", "those", "must", "such",
    "please", "information", "provided"
  ]);
  
  return commonWords.has(word);
}

export async function getDocumentContent(supabase: any, documentId: string): Promise<string> {
  if (!documentId) {
    throw new Error('Document ID is required');
  }
  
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
  
  // Return cleaned content if available, otherwise fall back to raw content
  return data.cleaned_rfp_text || data.content || '';
}

export async function updateJobStatus(supabase: any, jobId: string, updates: Record<string, any>) {
  if (!jobId) return;
  
  const { error } = await supabase
    .from('smart_summary_jobs')
    .update({
      ...updates,
      updated_at: new Date().toISOString()
    })
    .eq('id', jobId);
    
  if (error) {
    console.error(`Error updating job status: ${error.message}`);
  }
}

export function createFallbackCategory(category: string, fieldsToExtract: string[]): SmartSummaryCategory {
  const fields: Record<string, string> = {};
  
  // Populate each requested field with a default value
  fieldsToExtract.forEach(field => {
    fields[field] = "Not specified";
  });
  
  return {
    summary: `Information about ${category} could not be extracted automatically.`,
    keywords: ["review", "required", "verification"],
    fields
  };
}

export async function processCategoryWithChunks(
  category: string,
  fieldsToExtract: string[],
  chunks: Array<{section: string, content: string}>,
  openAIApiKey: string
): Promise<SmartSummaryCategory> {
  try {
    // console.log(`Processing ${category} with ${chunks.length} document chunks...`);
    
    // Sort chunks by relevance to this category (using simple heuristics)
    const sortedChunks = sortChunksByRelevance(chunks, category);
    
    // Process the most relevant chunk first
    let result = await extractCategoryData(
      category,
      fieldsToExtract,
      sortedChunks[0].content,
      openAIApiKey
    );
    
    // Check if we got good data or need to try more chunks
    const emptyFields = fieldsToExtract.filter(field => 
      !result.fields?.[field] || result.fields[field] === "Not specified"
    );
    
    // If we have empty fields and more chunks, try the next most relevant chunk
    if (emptyFields.length > 0 && sortedChunks.length > 1) {
      // console.log(`First chunk didn't have all data for ${category}, trying more chunks...`);
      
      // Try up to 3 more chunks if needed
      for (let i = 1; i < Math.min(4, sortedChunks.length); i++) {
        // Only look for fields that are still empty
        const additionalResult = await extractCategoryData(
          category,
          emptyFields,
          sortedChunks[i].content,
          openAIApiKey
        );
        
        // Merge the results
        if (result.fields && additionalResult.fields) {
          for (const field of emptyFields) {
            if (additionalResult.fields[field] && additionalResult.fields[field] !== "Not specified") {
              result.fields[field] = additionalResult.fields[field];
            }
          }
        }
        
        // Update the keywords
        result.keywords = [...new Set([...result.keywords, ...additionalResult.keywords])].slice(0, 10);
        
        // Update summary if we found more information
        const filledFields = Object.values(result.fields || {}).filter(v => v !== "Not specified");
        if (filledFields.length > 0) {
          result.summary = `Information regarding ${category} includes ${filledFields.length} specified items.`;
        }
        
        // Check if we've filled all fields
        const stillEmptyFields = emptyFields.filter(field => 
          !result.fields?.[field] || result.fields[field] === "Not specified"
        );
        
        if (stillEmptyFields.length === 0) {
          break; // We've filled all fields, no need to process more chunks
        }
      }
    }
    
    return result;
  } catch (error) {
    console.error(`Error processing ${category} with chunks:`, error);
    return createFallbackCategory(category, fieldsToExtract);
  }
}

// Helper to sort chunks by relevance to the category
function sortChunksByRelevance(
  chunks: Array<{section: string, content: string}>,
  category: string
): Array<{section: string, content: string}> {
  // Convert category to keywords for matching
  const categoryKeywords = category.toLowerCase().split(/[^a-z0-9]+/);
  
  // Score each chunk based on keyword matches and section titles
  return [...chunks].sort((a, b) => {
    const scoreA = calculateRelevanceScore(a, categoryKeywords);
    const scoreB = calculateRelevanceScore(b, categoryKeywords);
    return scoreB - scoreA; // Highest score first
  });
}

// Calculate relevance score for a chunk
function calculateRelevanceScore(
  chunk: {section: string, content: string},
  keywords: string[]
): number {
  let score = 0;
  
  // Check section title for matches
  const sectionLower = chunk.section.toLowerCase();
  keywords.forEach(keyword => {
    if (sectionLower.includes(keyword)) {
      score += 10; // High score for section title matches
    }
  });
  
  // Check content for matches
  const contentLower = chunk.content.toLowerCase();
  keywords.forEach(keyword => {
    const matches = contentLower.match(new RegExp(keyword, 'g')) || [];
    score += matches.length; // Score based on number of keyword occurrences
  });
  
  return score;
}
