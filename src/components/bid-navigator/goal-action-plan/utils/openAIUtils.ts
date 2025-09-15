
import { supabase } from '@/integrations/supabase/client';

/**
 * Check if OpenAI is configured with better error handling
 */
export const checkOpenAIStatus = async (): Promise<boolean> => {
  try {
    // console.log('Checking OpenAI configuration status...');
    
    // Call our consolidated edge function with a simple check
    const { data, error } = await supabase.functions.invoke('check-openai-status', {
      body: {} // No body needed, the edge function will check if the key exists
    });
    
    if (error) {
      console.error('Error checking OpenAI status:', error);
      return false;
    }
    
    // console.log('OpenAI status check response:', data);
    
    // If the response is successful, OpenAI is configured
    if (data && data.success) {
      // console.log('OpenAI API connected successfully');
      return true;
    } else {
      console.error('OpenAI API is not properly configured:', data?.error || 'Unknown error');
      return false;
    }
  } catch (error) {
    console.error('Error invoking check-openai-status function:', error);
    return false;
  }
};

/**
 * Test OpenAI connection with a simple completion to confirm it's working
 */
export const testOpenAIConnection = async (): Promise<{
  success: boolean;
  message?: string;
  error?: string;
}> => {
  try {
    // console.log('Testing OpenAI connection...');
    
    const { data, error } = await supabase.functions.invoke('test-openai-connection', {
      body: {} // No body needed, the edge function will perform a test query
    });
    
    if (error) {
      console.error('Error testing OpenAI connection:', error);
      return {
        success: false,
        error: `Connection error: ${error.message}`
      };
    }
    
    // console.log('OpenAI test response:', data);
    
    if (data && data.success) {
      return {
        success: true,
        message: data.response || 'Connection successful'
      };
    } else {
      return {
        success: false,
        error: data?.error || 'Connection failed'
      };
    }
  } catch (error) {
    console.error('Error in testOpenAIConnection:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred'
    };
  }
};
