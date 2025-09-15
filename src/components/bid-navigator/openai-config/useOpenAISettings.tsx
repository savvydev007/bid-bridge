
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

export const useOpenAISettings = () => {
  const [apiKey, setApiKey] = useState<string>('');
  const [isEnabled, setIsEnabled] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [keyValidated, setKeyValidated] = useState<boolean | null>(null);
  const [isCheckingStatus, setIsCheckingStatus] = useState<boolean>(true);
  
  // Check if OpenAI key is already configured on component mount
  useEffect(() => {
    checkOpenAIStatus();
  }, []);
  
  const checkOpenAIStatus = async () => {
    setIsCheckingStatus(true);
    
    try {
      // console.log('Checking OpenAI status...');
      // Call the edge function to check status instead of direct API call
      const { data, error } = await supabase.functions.invoke('check-openai-status');
      
      if (error) {
        console.error('Error checking OpenAI status:', error);
        toast.error('Failed to check OpenAI configuration');
        setIsCheckingStatus(false);
        return;
      }
      
      // The edge function returns whether a key is configured, not the key itself
      if (data?.keyConfigured) {
        setIsEnabled(true);
        setApiKey('•'.repeat(32)); // Display masked key
        // console.log('OpenAI API key is configured');
      } else {
        setIsEnabled(false);
        setApiKey('');
        // console.log('OpenAI API key is not configured');
      }
    } catch (error) {
      console.error('Error invoking check-openai-status function:', error);
      toast.error('Failed to check OpenAI status');
    } finally {
      setIsCheckingStatus(false);
    }
  };

  const handleSaveSettings = async () => {
    if (!apiKey || apiKey.trim().length < 10) {
      toast.error('Please enter a valid API key');
      return;
    }
    
    setIsSaving(true);
    setKeyValidated(null);
    
    try {
      // console.log('Saving OpenAI key...');
      // Send the API key to the edge function which will securely store it
      const { data, error } = await supabase.functions.invoke('save-openai-key', {
        body: { apiKey: apiKey }
      });
      
      if (error) {
        console.error('Error saving OpenAI key:', error);
        toast.error('Failed to save API key');
        setIsSaving(false);
        return;
      }
      
      if (data?.success) {
        setIsEnabled(true);
        setApiKey('•'.repeat(32)); // Mask the key after saving
        setKeyValidated(true);
        toast.success('API key saved successfully');
      } else {
        toast.error(data?.message || 'Failed to save API key');
        setKeyValidated(false);
      }
    } catch (error) {
      console.error('Error invoking save-openai-key function:', error);
      toast.error('Failed to save API settings');
      setKeyValidated(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearSettings = async () => {
    setIsSaving(true);
    
    try {
      // console.log('Clearing OpenAI key...');
      // Call edge function to remove the API key
      const { data, error } = await supabase.functions.invoke('clear-openai-key');
      
      if (error) {
        console.error('Error clearing OpenAI key:', error);
        toast.error('Failed to clear API key');
        return;
      }
      
      if (data?.success) {
        setApiKey('');
        setIsEnabled(false);
        setKeyValidated(null);
        toast.success('API key removed');
      } else {
        toast.error(data?.message || 'Failed to clear API key');
      }
    } catch (error) {
      console.error('Error invoking clear-openai-key function:', error);
      toast.error('Failed to clear API settings');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    setKeyValidated(null);
    
    try {
      // console.log('Testing OpenAI connection...');
      // Test connection through edge function
      const { data, error } = await supabase.functions.invoke('test-openai-connection');
      
      if (error) {
        console.error('OpenAI test failed:', error);
        setKeyValidated(false);
        toast.error('Connection test failed');
        return;
      }
      
      if (data?.success) {
        setKeyValidated(true);
        toast.success('OpenAI connection successful!');
      } else {
        setKeyValidated(false);
        toast.error(data?.message || 'Connection test failed');
      }
    } catch (error) {
      console.error('OpenAI test failed:', error);
      setKeyValidated(false);
      toast.error('Connection test failed');
    } finally {
      setIsTesting(false);
    }
  };

  return {
    apiKey,
    setApiKey,
    isEnabled,
    isSaving,
    isTesting,
    isCheckingStatus,
    keyValidated,
    handleSaveSettings,
    handleClearSettings,
    handleTestConnection
  };
};
