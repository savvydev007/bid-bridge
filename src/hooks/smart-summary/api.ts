
import { supabase } from '@/integrations/supabase/client';
import { FlatSummaryData, SmartSummaryResponse } from './types';

export const checkOpenAIStatus = async (): Promise<boolean> => {
  try {
    const { data, error } = await supabase.functions.invoke('check-openai-status');
    if (error) {
      console.error('[SmartSummary] Error checking OpenAI status:', error);
      return false;
    }
    return data?.configured === true;
  } catch (error) {
    console.error('[SmartSummary] Error checking OpenAI status:', error);
    return false;
  }
};

// Start the smart summary generation process
export const generateSmartSummary = async (
  content: string, 
  projectId: string, 
  documentId: string
): Promise<SmartSummaryResponse> => {
  try {
    // Check if content exceeds size limit
    const contentToSend = content ? content.substring(0, 1500000) : ''; // Limit to 1.5M chars max
    
    // Start the job using the initiate-smart-summary function
    const { data, error } = await supabase.functions.invoke('initiate-smart-summary', {
      body: { 
        documentId,
        contentLength: contentToSend.length,
      }
    });

    if (error) {
      console.error('[SmartSummary] Edge function error:', error);
      throw error;
    }
    
    if (!data?.success) {
      console.error('[SmartSummary] Function returned error:', data?.error);
      throw new Error(data?.error || 'Unknown error from edge function');
    }
    
    // Return initial response with job ID
    return {
      success: true,
      jobId: data?.jobId,
      status: 'processing',
      message: 'Smart summary generation started',
      progress: 0
    };
  } catch (error: any) {
    console.error('[SmartSummary] Generate error:', error);
    return { 
      success: false, 
      error: error.message || 'Failed to start summary generation',
      status: 'failed'
    };
  }
};

// Check the status of a smart summary job
export const checkSummaryStatus = async (
  jobId?: string,
  documentId?: string
): Promise<SmartSummaryResponse> => {
  if (!jobId && !documentId) {
    return {
      success: false,
      error: 'Missing required parameter: either jobId or documentId must be provided',
      status: 'failed'
    };
  }
  
  try {
    const { data, error } = await supabase.functions.invoke('check-summary-status', {
      body: { jobId, documentId }
    });

    if (error) {
      console.error('[SmartSummary] Status check error:', error);
      throw error;
    }
    
    if (!data?.success) {
      return {
        success: false,
        error: data?.error || 'No data returned from status check',
        status: 'failed'
      };
    }
    
    return {
      success: true,
      jobId: data.data?.jobId,
      status: data.data?.status,
      progress: data.data?.progress || 0,
      data: data.data?.result,
      currentCategory: data.data?.currentCategory,
      error: data.data?.error
    };
  } catch (error: any) {
    console.error('[SmartSummary] Status check error:', error);
    return { 
      success: false, 
      error: error.message || 'Failed to check summary status',
      status: 'failed'
    };
  }
};

export const refreshSummaryCategory = async (
  category: string,
  documentId: string
): Promise<SmartSummaryResponse> => {
  try {
    // Call the edge function to refresh a specific category
    const { data, error } = await supabase.functions.invoke('refresh-summary-category', {
      body: { 
        category,
        documentId
      }
    });

    if (error) {
      console.error('[SmartSummary] Edge function error:', error);
      throw error;
    }
    
    if (!data?.success) {
      console.error('[SmartSummary] Function returned error:', data?.error);
      throw new Error(data?.error || 'Unknown error from edge function');
    }
    
    return {
      success: true,
      message: `Category ${category} refreshed successfully`,
      data: data.data
    };
  } catch (error: any) {
    console.error('[SmartSummary] Error refreshing category:', error);
    return {
      success: false,
      error: error.message || `Failed to refresh category ${category}`
    };
  }
};
