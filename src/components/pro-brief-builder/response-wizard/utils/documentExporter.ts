
import { supabase } from '@/integrations/supabase/client';
import { generateCoverPageHTML } from '../../cover-page-builder/StyleTemplates';

interface ExportDocumentOptions {
  responses: Record<string, any>;
  proposalType: string;
  documentStyle?: string;
  projectTitle?: string;
  companyName?: string;
  coverPageData?: any;
  includeCoverPage?: boolean;
}

const formatProposalType = (type: string) => {
  return type
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
};

export const exportToWordDocument = async (options: ExportDocumentOptions) => {
  const { 
    responses = {}, 
    proposalType = 'executiveSummary', 
    documentStyle = 'professional', 
    projectTitle = 'Untitled Project', 
    companyName = 'Your Company', 
    coverPageData = null, 
    includeCoverPage = false 
  } = options;
  
  try {
    // console.log('Starting Word document export...');
    // console.log('Export options:', {
    //   proposalType,
    //   documentStyle,
    //   projectTitle,
    //   companyName,
    //   responsesCount: Object.keys(responses).length,
    //   responseKeys: Object.keys(responses),
    //   hasCoverPageData: !!coverPageData,
    //   includeCoverPage
    // });
    
    // Validate responses data
    if (!responses || typeof responses !== 'object') {
      console.error('Invalid responses data:', responses);
      throw new Error('Invalid responses data provided');
    }

    if (Object.keys(responses).length === 0) {
      console.warn('No responses found to export');
      throw new Error('No content available to export. Please complete some sections first.');
    }

    // Prepare request payload with detailed logging
    const requestPayload = {
      responses: responses,
      proposalType: proposalType,
      documentStyle: documentStyle,
      projectTitle: projectTitle || 'Untitled Project',
      companyName: companyName || 'Your Company',
      coverPageData: coverPageData,
      includeCoverPage: Boolean(includeCoverPage)
    };

    // console.log('Request payload prepared:', {
    //   ...requestPayload,
    //   responses: `${Object.keys(requestPayload.responses).length} responses`,
    //   responseKeys: Object.keys(requestPayload.responses)
    // });
    
    // Stringify and log the actual payload being sent
    const payloadString = JSON.stringify(requestPayload);
    // console.log('Payload string length:', payloadString.length);
    // console.log('Payload preview:', payloadString.substring(0, 500));
    
    // Call the Edge Function with detailed error handling and proper headers
    // console.log('Calling Supabase function...');
    console.log("requestPayload:", requestPayload);

    const { data, error } = await supabase.functions.invoke('generate-word-document', {
      body: { ...requestPayload }
    });
    
    if (error) {
      console.error('Supabase function error:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.status,
        details: error.details
      });
      throw new Error(`Function call failed: ${error.message || 'Unknown error'}`);
    }

    if (!data) {
      console.error('No data received from Word generation function');
      throw new Error('No data received from Word generation function');
    }

    // console.log('Function call successful, data type:', typeof data);
    // console.log('Data size:', data instanceof Blob ? data.size : 'Not a blob');
    
    // Handle the response - check if it's already a blob or needs conversion
    let blob: Blob;
    
    if (data instanceof Blob) {
      // console.log('Data is already a Blob, size:', data.size);
      blob = data;
    } else if (data instanceof ArrayBuffer) {
      // console.log('Converting ArrayBuffer to Blob, size:', data.byteLength);
      blob = new Blob([data], { 
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' 
      });
    } else if (typeof data === 'string') {
      // console.log('Converting string to Blob, length:', data.length);
      // Try to decode base64 if it looks like base64
      try {
        const binaryString = atob(data);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        blob = new Blob([bytes], { 
          type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' 
        });
      } catch (e) {
        // If not base64, treat as plain text
        blob = new Blob([data], { 
          type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' 
        });
      }
    } else {
      // console.log('Converting unknown data type to Blob, type:', typeof data);
      blob = new Blob([JSON.stringify(data)], { 
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' 
      });
    }
    
    // Validate blob size
    if (blob.size === 0) {
      console.error('Generated blob is empty');
      throw new Error('Generated document is empty. Please check your content and try again.');
    }
    
    // console.log('Final blob size:', blob.size);
    
    // Create download link
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    const fileName = `${formatProposalType(proposalType).replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.docx`;
    link.download = fileName;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    // console.log('Word document export completed successfully, filename:', fileName);
    return true;
    
  } catch (error) {
    console.error('Error in exportToWordDocument:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      options: {
        proposalType,
        documentStyle,
        projectTitle,
        companyName,
        responsesKeys: Object.keys(responses || {}),
        hasCoverPageData: !!coverPageData,
        includeCoverPage
      }
    });
    
    // Re-throw with more context
    throw new Error(`Word export failed: ${error.message}`);
  }
};
