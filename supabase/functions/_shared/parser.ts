import { NETLIFY_PARSER_API } from './constants.ts';

export async function fetchParsedContent(fileUrl: string): Promise<string> {
  const parserResponse = await fetch(NETLIFY_PARSER_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fileUrl: fileUrl
    })
  });

  if (!parserResponse.ok) {
    throw new Error(`Failed to fetch from parser API: ${parserResponse.statusText}`);
  }

  return parserResponse.text();
} 