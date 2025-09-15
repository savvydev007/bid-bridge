// @ts-ignore
import { BedrockRuntimeClient } from 'npm:@aws-sdk/client-bedrock-runtime';

export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type'
};

export const handleCors = (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }
  return null;
};

export const bedrockClient = new BedrockRuntimeClient({
  region: Deno.env.get('AWS_DEFAULT_REGION') ?? 'us-east-1',
  credentials: {
    accessKeyId: Deno.env.get('AWS_ACCESS_KEY_ID') ?? '',
    secretAccessKey: Deno.env.get('AWS_SECRET_ACCESS_KEY') ?? '',
    sessionToken: Deno.env.get('AWS_SESSION_TOKEN') ?? '',
  },
});

export const DEFAULT_MODEL_ID = 'us.anthropic.claude-3-7-sonnet-20250219-v1:0';
export const NETLIFY_PARSER_API = 'https://bidbridgeparser.netlify.app/.netlify/functions/parse';

export const DEFAULT_MODEL_CONFIG = {
  anthropic_version: "bedrock-2023-05-31",
  max_tokens: 1000,
  temperature: 0.7,
  top_p: 1,
};

export const NORMAL_PDF_PAGE_LIMIT = 80;
export const MIN_TOKENS_FOR_CHUNKING = 5000; 