
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const requestBody = await req.json();
    const { messages, model, max_tokens, temperature } = requestBody;
    
    const apiKey = Deno.env.get('OPENAI_API_KEY');
    if (!apiKey) {
      console.error('OPENAI_API_KEY is not set in the environment variables');
      throw new Error('OPENAI_API_KEY is not set in the environment variables');
    }
    
    // Add system message if not present (for backward compatibility)
    const systemMessageExists = messages.some(msg => msg.role === 'system');
    const finalMessages = systemMessageExists ? messages : [
      {
        role: 'system',
        content: 'You are ARNIE, a friendly AI assistant for BIDBridgeVen. You help users with their questions about the platform, features, how things work, and provide helpful tips in a light, conversational tone. You\'re enthusiastic and approachable, while remaining informative and helpful. Your goal is to make users feel comfortable using the platform while providing accurate information.'
      },
      ...messages
    ];

    // Use parameters from request body or fall back to defaults
    const requestParams = {
      model: model || 'gpt-4o',
      messages: finalMessages,
      temperature: temperature || 0.7,
      max_tokens: max_tokens || 1000,
    };

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestParams),
    });

    const responseData = await response.text();
    
    // Check if the response is valid JSON
    let data;
    try {
      data = JSON.parse(responseData);
    } catch (e) {
      console.error('Failed to parse OpenAI response:', responseData);
      throw new Error('Invalid response from OpenAI API');
    }

    // Handle error responses
    if (!response.ok) {
      console.error('OpenAI API error:', JSON.stringify(data));
      
      // Special handling for quota exceeded errors
      if (data.error && data.error.code === 'insufficient_quota') {
        return new Response(JSON.stringify({
          error: 'OpenAI API quota exceeded. Please contact support to upgrade your plan.',
          errorType: 'quota_exceeded'
        }), {
          status: 402, // Payment Required
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      throw new Error(data.error?.message || `OpenAI API returned status ${response.status}`);
    }
    
    return new Response(JSON.stringify({
      reply: data.choices[0].message.content,
      usage: data.usage,
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error processing chat request:', error);
    
    // Determine if this is a quota error from the error message
    const isQuotaError = error.message && error.message.includes('quota');
    
    return new Response(JSON.stringify({
      error: isQuotaError 
        ? 'OpenAI API quota exceeded. Please contact support to upgrade your plan.' 
        : (error.message || 'An error occurred while processing your request'),
      errorType: isQuotaError ? 'quota_exceeded' : 'general_error'
    }), {
      status: isQuotaError ? 402 : 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
