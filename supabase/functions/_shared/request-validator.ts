import { corsHeaders } from './constants.ts';

export interface ValidationResult {
  isValid: boolean;
  response?: Response;
  data?: {
    prompt: string;
    fileUrl: string;
  };
}

export interface ValidationOptions {
  checkPrompt?: boolean;
  checkFileUrl?: boolean;
}

export const validateRequest = async (
  req: Request, 
  options: ValidationOptions = { checkPrompt: true, checkFileUrl: true }
): Promise<ValidationResult> => {
  if (req.method !== "POST") {
    return {
      isValid: false,
      response: new Response(
        JSON.stringify({ error: "Method not allowed. Please use POST." }),
        { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      )
    };
  }

  try {
    const body = await req.json();

    // Only check prompt if checkPrompt is true
    if (options.checkPrompt && !body.prompt) {
      return {
        isValid: false,
        response: new Response(
          JSON.stringify({ 
            error: "Missing prompt",
            details: "Please provide a 'prompt' field in your request body"
          }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        )
      };
    }

    // Only check fileUrl if checkFileUrl is true
    if (options.checkFileUrl && !body.fileUrl) {
      return {
        isValid: false,
        response: new Response(
          JSON.stringify({ 
            error: "Missing file URL",
            details: "Please provide a 'fileUrl' field in your request body"
          }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        )
      };
    }

    return { 
      isValid: true, 
      data: {
        prompt: body.prompt,
        fileUrl: body.fileUrl
      }
    };
  } catch (e) {
    return {
      isValid: false,
      response: new Response(
        JSON.stringify({ 
          error: "Invalid JSON in request body",
          details: "Please ensure you're sending a valid JSON object with required fields"
        }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      )
    };
  }
}; 