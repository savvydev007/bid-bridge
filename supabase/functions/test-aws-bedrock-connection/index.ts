// deno-lint-ignore-file no-explicit-any
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { InvokeModelCommand } from "npm:@aws-sdk/client-bedrock-runtime";

import { corsHeaders, bedrockClient, DEFAULT_MODEL_ID } from '../_shared/constants.ts';
import { handleBedrockError } from '../_shared/bedrock-response-fallback.ts';
import { validateRequest } from '../_shared/request-validator.ts';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const validation = await validateRequest(req, {
      checkPrompt: false,
      checkFileUrl: true
    });
    if (!validation.isValid || !validation.data) {
      return validation.response!;
    }

    const { fileUrl } = validation.data;
    const prompt = "What's the idea of this solicitation?";

    const payload = {
      modelId: DEFAULT_MODEL_ID,
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify({
        anthropic_version: "bedrock-2023-05-31",
        max_tokens: 1000,
        temperature: 0,
        top_p: 1,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `${prompt}\n\nFile URL: ${fileUrl}`
              }
            ]
          }
        ]
      })
    };

    const command = new InvokeModelCommand(payload);
    const response = await bedrockClient.send(command);

    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    const content = responseBody.content[0].text;

    return new Response(
      JSON.stringify({
        message: "Successfully processed with AWS Bedrock",
        fileUrl,
        response: content
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      }
    );
  } catch (error) {
    return handleBedrockError(error);
  }
});
