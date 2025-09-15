
import { RetryConfig, APIError } from './types.ts';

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

export function chunkContent(content: string, maxLength: number = 15000): string[] {
  const chunks: string[] = [];
  let currentChunk = '';
  
  // Split by paragraphs to maintain context
  const paragraphs = content.split(/\n\n+/);
  
  for (const paragraph of paragraphs) {
    if ((currentChunk + paragraph).length <= maxLength) {
      currentChunk += (currentChunk ? '\n\n' : '') + paragraph;
    } else {
      if (currentChunk) chunks.push(currentChunk);
      currentChunk = paragraph;
    }
  }
  
  if (currentChunk) chunks.push(currentChunk);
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
            { role: 'system', content: 'You analyze RFP documents and extract structured information.' },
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
