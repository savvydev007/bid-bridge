
/**
 * AI-powered document extractor for improved PDF content extraction
 * Uses Claude and OpenAI to extract both text and structured information
 */

import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { cleanupDocumentText } from '../document-utils';

/**
 * Extract document content and structure using AI models
 * @param file PDF file to extract content from
 * @returns Extracted and structured document content
 */
export const extractDocumentWithAI = async (file: File): Promise<{
  content: string;
  structure: any;
  success: boolean;
}> => {
  try {
    // console.log(`Starting AI-powered extraction for file: ${file.name}`);
    
    // Call the AI document processing edge function with file details
    // console.log('Calling AI document processing edge function...');
    const { data, error } = await supabase.functions.invoke('ai-document-processor', {
      body: { fileName: file.name, fileType: file.type }
    });
    
    if (error) {
      console.error('Error calling AI document processor:', error);
      throw new Error(`AI extraction failed: ${error.message}`);
    }
    
    if (!data || !data.content) {
      throw new Error('AI extraction returned no content');
    }
    
    // console.log(`AI extraction successful! Extracted ${data.content.length} characters`);
    // console.log('Structure data available:', Object.keys(data.structure || {}).join(', '));
    
    // Check if content appears to be raw PDF data and clean it
    let cleanedContent = data.content;
    if (cleanedContent.startsWith('%PDF') || cleanedContent.includes('/Type/Catalog')) {
      console.warn('Raw PDF data detected in AI extraction result, cleaning up');
      cleanedContent = cleanupDocumentText(cleanedContent);
      
      // If cleaning didn't yield good results, fall back to standard extraction
      if (cleanedContent.length < 100 || cleanedContent.includes('/StructTreeRoot')) {
        console.warn('AI extraction returned unusable PDF data, will try fallback extraction');
        throw new Error('AI extraction returned raw PDF data');
      }
    } else {
      // Normal cleanup for non-raw content
      cleanedContent = cleanupDocumentText(data.content);
    }
    
    // Return the processed content and structure
    return {
      content: cleanedContent,
      structure: data.structure || {},
      success: true
    };
  } catch (error) {
    console.error('AI document extraction failed:', error);
    toast.error('Advanced document extraction failed', { 
      description: 'Falling back to standard extraction method'
    });
    
    // Return empty content to trigger fallback to standard extraction
    return {
      content: '',
      structure: {},
      success: false
    };
  }
};
