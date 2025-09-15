interface ErrorResponse {
  error: string;
  details: string;
  retryAfter?: number;
  metadata?: any;
}

export function handleBedrockResponse(response: any): Response {
  switch (response.$metadata.httpStatusCode) {
    case 200:
      const textDecoder = new TextDecoder('utf-8');
      const jsonString = textDecoder.decode(response.body.buffer);
      const parsedData = JSON.parse(jsonString);
      return new Response(
        JSON.stringify(parsedData),
        { 
          headers: { "Content-Type": "application/json" },
          status: 200
        }
      );

    case 429:
      return createErrorResponse({
        error: "Rate limit exceeded",
        details: "Please try again in a few seconds",
        retryAfter: response.$metadata.httpHeaders?.['retry-after'] ?? 5
      }, 429, {
        "Retry-After": response.$metadata.httpHeaders?.['retry-after'] ?? "5"
      });

    case 400:
      return createErrorResponse({
        error: "Invalid request",
        details: "The request was malformed or contained invalid parameters"
      }, 400);

    case 401:
      return createErrorResponse({
        error: "Unauthorized",
        details: "Invalid AWS credentials or insufficient permissions"
      }, 401);

    case 403:
      return createErrorResponse({
        error: "Forbidden",
        details: "Access to the requested resource is forbidden"
      }, 403);

    case 504:
      return createErrorResponse({
        error: "Service temporarily unavailable",
        details: "AWS Bedrock service is experiencing issues. Please try again later."
      }, 503);

    default:
      return createErrorResponse({
        error: "Unexpected error",
        details: `Received status code: ${response.$metadata.httpStatusCode}`,
        metadata: response.$metadata
      }, 500);
  }
}

export function handleBedrockError(error: any): Response {
  console.error("Error processing request:", error);
  
  if (error.name === 'ThrottlingException') {
    return createErrorResponse({
      error: "Rate limit exceeded",
      details: "Please try again in a few seconds"
    }, 429, {
      "Retry-After": "5"
    });
  }

  if (error.name === 'ValidationException') {
    return createErrorResponse({
      error: "Invalid request",
      details: error.message
    }, 400);
  }

  return createErrorResponse({
    error: "Internal server error",
    details: error.message 
  }, 500);
}

function createErrorResponse(errorData: ErrorResponse, status: number, additionalHeaders: Record<string, string> = {}): Response {
  return new Response(
    JSON.stringify(errorData),
    { 
      status,
      headers: { 
        "Content-Type": "application/json",
        ...additionalHeaders
      }
    }
  );
} 