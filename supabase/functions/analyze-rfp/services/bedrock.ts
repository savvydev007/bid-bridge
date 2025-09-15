
import { InvokeModelCommand } from "npm:@aws-sdk/client-bedrock-runtime";
import { bedrockClient, DEFAULT_MODEL_ID } from '../../_shared/constants.ts';
import { ExtractionResponse } from '../types/interface.ts';
import { processClaudeResponse } from '../utils/response-processor.ts';

// Helper function to add delay between requests
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Common function to make Bedrock API calls
async function callBedrockAPI(prompt: string, categoryText?: string): Promise<ExtractionResponse> {
  const payload = {
    modelId: DEFAULT_MODEL_ID,
    contentType: "application/json",
    accept: "application/json",
    body: JSON.stringify({
      anthropic_version: "bedrock-2023-05-31",
      max_tokens: 4000,
      temperature: 0,
      top_p: 1,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: prompt
            }
          ]
        }
      ]
    })
  };

  const command = new InvokeModelCommand(payload);
  const response = await bedrockClient.send(command);

  if (!response.body) {
    throw new Error('No response body from Bedrock');
  }

  const responseBody = JSON.parse(new TextDecoder().decode(response.body));
  
  // Log token usage information
  if (responseBody.usage) {
    console.log(`Token usage${categoryText ? ` for category ${categoryText}` : ' for batch processing'}:`, {
      inputTokens: responseBody.usage.input_tokens,
      outputTokens: responseBody.usage.output_tokens,
      totalTokens: responseBody.usage.input_tokens + responseBody.usage.output_tokens
    });
  }
  
  console.log(`Bedrock response received${categoryText ? ` for category: ${categoryText}` : ' for batch processing'}`);
  
  return processClaudeResponse(responseBody);
}

export async function processAllCategoriesWithBedrock(
  categories: (string | object)[],
  parsedContent: string,
  summary: string,
  rule: string
): Promise<ExtractionResponse> {
  const categoryTexts = categories.map(category => 
    typeof category === 'string' ? category : JSON.stringify(category)
  ).join('\n\n');

  const prompt = `${summary}\n\n${rule}\n\n${categoryTexts}\n\nHere's the RFP document, check it: ${parsedContent}\n\n`;
  
  return callBedrockAPI(prompt);
}

export async function processCategoryWithBedrock(
  categoryText: string,
  parsedContent: string,
  summary: string,
  rule: string,
  isFirstCategory: boolean
): Promise<ExtractionResponse> {
  await delay(1000);

  const prompt = isFirstCategory 
    ? `${summary}\n\n${rule}\n\n${categoryText}\n\nHere's the RFP document, check it: ${parsedContent}\n\n`
    : `${summary}\n\n${rule}\n\n${categoryText}\n\n`;
  
  return callBedrockAPI(prompt, categoryText);
}
