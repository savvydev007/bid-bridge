
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

/**
 * Custom hook to manage and verify Supabase connection status
 */
export const useSupabaseConnection = () => {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isChecking, setIsChecking] = useState<boolean>(true);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  
  // Check connection status on mount
  useEffect(() => {
    checkConnection();
  }, []);
  
  /**
   * Verify that we can connect to Supabase
   */
  const checkConnection = async () => {
    try {
      setIsChecking(true);
      setConnectionError(null);
      
      // Modified query to use a proper format that doesn't cause a parsing error
      // Instead of using count(*) which causes a PGRST100 error, use a simple query
      const { data, error } = await supabase
        .from('bid_projects')
        .select('id')
        .limit(1);
      
      if (error) {
        console.error('Supabase connection error:', error);
        setConnectionError(`Failed to connect to Supabase: ${error.message}`);
        setIsConnected(false);
        toast.error('Database connection error', { 
          description: 'Could not connect to the database. Some features may not work.'
        });
      } else {
        // console.log('Supabase connection successful');
        setIsConnected(true);
      }
    } catch (err: any) {
      console.error('Failed to check Supabase connection:', err);
      setConnectionError(err.message || 'Unknown connection error');
      setIsConnected(false);
      toast.error('Database connection error', {
        description: 'Could not verify database connection. Please try again.'
      });
    } finally {
      setIsChecking(false);
    }
  };
  
  return {
    isConnected,
    isChecking,
    connectionError,
    refreshConnection: checkConnection
  };
};
