
import { UploadedDocument } from '@/contexts/bid-navigator';
import { extractPlainTextFromHTML } from './document-utils';
import { supabase } from '@/integrations/supabase/client';
import { extractDocumentWithAI } from '@/hooks/smart-match/extractors/ai-document-extractor';
import { cleanupDocumentText } from '@/hooks/smart-match/document-utils';
import { toast } from 'sonner';

/**
 * Parse document content based on file type using a combination of approaches
 * - Local parsing for simple formats
 * - AI-powered extraction for PDFs and complex documents
 * - Edge Function fallback for traditional parsing
 */
export const parseDocumentContent = async (file: File): Promise<string> => {
  try {
    const fileType = file.type;
    // console.log('Parsing document of type:', fileType);
    
    // For HTML or plain text, handle directly in the client
    if (fileType === 'text/plain') {
      return await file.text();
    }
    
    if (fileType === 'text/html') {
      const htmlContent = await file.text();
      return extractPlainTextFromHTML(htmlContent);
    }
    
    // Show toast for PDF processing
    if (fileType === 'application/pdf' || file.name.endsWith('.pdf')) {
      toast.info('Processing PDF document', {
        description: 'This may take a moment for complex PDFs'
      });
    }
    
    // For PDFs, use direct Claude upload via AI document processor
    if (fileType === 'application/pdf' || file.name.endsWith('.pdf')) {
      // console.log('PDF detected, using AI document processor with direct Claude upload...');
      
      try {
        // Convert PDF to base64 for direct upload to Claude
        const base64 = await fileToBase64(file);
        
        // Call the AI document processor with the PDF base64 data
        const { data, error } = await supabase.functions.invoke('ai-document-processor', {
          body: { 
            fileName: file.name,
            fileType: file.type,
            fileBase64: base64
          }
        });
        
        if (error) {
          console.error('Error calling AI document processor:', error);
          throw new Error(`AI extraction failed: ${error.message}`);
        }
        
        if (data && data.success && data.content) {
          // console.log(`Received extracted content from AI document processor: ${data.content.length} characters`);
          return data.content;
        }
        
        // Fall back to old extraction if AI document processor didn't return content
        // console.log('AI document processor returned no content, falling back...');
      } catch (aiError) {
        console.error('Error in AI document processor extraction:', aiError);
        // console.log('Falling back to standard extraction...');
      }
    }
    
    // For DOCX files and fallback for PDFs, try standard AI extraction
    if (fileType === 'application/pdf' || fileType.includes('word') || 
        file.name.endsWith('.pdf') || file.name.endsWith('.docx') || file.name.endsWith('.doc')) {
      
      // console.log('Attempting AI-powered document extraction with structure analysis...');
      const aiResult = await extractDocumentWithAI(file);
      
      if (aiResult.success && aiResult.content) {
        // console.log('AI extraction successful!');
        return aiResult.content;
      }
      
      // console.log('AI extraction failed or returned empty content, falling back to Edge Function...');
    }
    
    // Fall back to using the document-parser Edge Function
    try {
      // console.log('Using document-parser Edge Function for extraction');
      
      // Upload the file to a temporary Supabase storage bucket
      const formData = new FormData();
      formData.append('file', file);
      
      // First upload the file to get a URL
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('temp_documents')
        .upload(`temp_${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`, file);
      
      if (uploadError) {
        console.error('Error uploading file for parsing:', uploadError);
        throw new Error(`Upload failed: ${uploadError.message}`);
      }
      
      // Get the public URL for the file
      const { data: publicUrlData } = await supabase.storage
        .from('temp_documents')
        .getPublicUrl(uploadData.path);
      
      if (!publicUrlData || !publicUrlData.publicUrl) {
        throw new Error('Failed to get public URL for uploaded file');
      }
      
      // Call the Edge Function to parse the document
      const { data: parserData, error: parserError } = await supabase.functions.invoke('document-parser', {
        body: { 
          fileUrl: publicUrlData.publicUrl,
          fileName: file.name,
          fileType: file.type
        }
      });
      
      // Clean up the temporary file
      await supabase.storage
        .from('temp_documents')
        .remove([uploadData.path]);
      
      if (parserError) {
        console.error('Error calling document-parser function:', parserError);
        throw new Error(`Parsing failed: ${parserError.message}`);
      }
      
      if (parserData && parserData.success && parserData.content) {
        // console.log(`Received parsed content from Edge Function: ${parserData.content.length} characters`);
        return cleanupDocumentText(parserData.content);
      }
      
      console.warn('Edge Function returned no content');
      
      // Last resort: try to get raw text from the file
      // console.log('Attempting to extract raw text as last resort');
      const rawText = await file.text();
      return cleanupDocumentText(rawText);
    } catch (edgeFunctionError) {
      console.error('Error in Edge Function document parsing:', edgeFunctionError);
      
      // Last resort: try to get raw text from the file
      // console.log('Attempting to extract raw text as last resort after error');
      const rawText = await file.text();
      return cleanupDocumentText(rawText);
    }

  } catch (error) {
    console.error('Error parsing document content:', error);
    
    // Last resort: try to get any content from the file
    try {
      const rawContent = await file.text();
      return rawContent || 'Error: Unable to extract content from document';
    } catch (finalError) {
      return 'Error: Unable to extract content from document';
    }
  }
};

/**
 * Convert a file to base64 encoding
 */
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64String = reader.result as string;
      // Extract just the base64 data from the data URL
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

/**
 * Extract document structure (headings, sections)
 */
export const extractDocumentStructure = async (content: string) => {
  // This is a placeholder for future implementation
  return {
    sections: [],
    headings: []
  };
};

/**
 * Extract metadata from document
 */
export const extractDocumentMetadata = (content: string) => {
  // Placeholder for metadata extraction
  return {
    title: '',
    date: '',
    author: '',
    keywords: []
  };
};
