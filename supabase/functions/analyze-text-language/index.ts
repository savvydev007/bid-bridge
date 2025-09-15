
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const openAIApiKey = Deno.env.get('OPENAI_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface LanguageSuggestion {
  id: string;
  type: 'grammar' | 'spelling' | 'punctuation' | 'clarity' | 'tone';
  message: string;
  suggestion: string;
  severity: 'low' | 'medium' | 'high';
  start: number;
  end: number;
  replacement?: string;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { text } = await req.json();

    if (!text || text.trim().length === 0) {
      return new Response(JSON.stringify({ suggestions: [] }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const prompt = `Analyze the following text for grammar, spelling, punctuation, clarity, and tone issues. 
    Return suggestions in JSON format with the following structure for each issue:
    {
      "id": "unique-id",
      "type": "grammar|spelling|punctuation|clarity|tone",
      "message": "Brief description of the issue",
      "suggestion": "How to improve it",
      "severity": "low|medium|high",
      "start": number (character position),
      "end": number (character position),
      "replacement": "corrected text (optional)"
    }

    Focus on professional proposal writing standards. Be concise and practical.

    Text to analyze: "${text}"

    Return only a JSON array of suggestions, no other text.`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { 
            role: 'system', 
            content: 'You are a professional writing assistant specializing in government proposals. Analyze text and return JSON suggestions.' 
          },
          { role: 'user', content: prompt }
        ],
        temperature: 0.3,
        max_tokens: 1000,
      }),
    });

    const data = await response.json();
    const analysisResult = data.choices[0].message.content;

    let suggestions: LanguageSuggestion[] = [];
    
    try {
      suggestions = JSON.parse(analysisResult);
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      suggestions = [];
    }

    return new Response(JSON.stringify({ suggestions }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in analyze-text-language function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      suggestions: []
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
