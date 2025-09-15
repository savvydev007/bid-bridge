
import { supabase } from '@/integrations/supabase/client';

/**
 * Checks if a session exists and refreshes it if needed
 */
export const checkAndRefreshSession = async (testMode: boolean = false) => {
  try {
    if (testMode) {
      // console.log('Running in test mode, skipping session check');
      return { success: true, user: { id: 'test-user-id' } };
    }
    
    // Try to refresh the session
    const { data, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error('Session refresh error:', error);
      return { success: false, error: error.message };
    }
    
    if (!data.session) {
      console.warn('No active session found');
      return { success: false, error: 'No active session' };
    }
    
    // Check if session is about to expire and refresh it
    const expiryTime = new Date(data.session.expires_at || 0).getTime();
    const now = Date.now();
    const timeUntilExpiry = expiryTime - now;
    
    // If session expires in less than 5 minutes, refresh it
    if (timeUntilExpiry < 5 * 60 * 1000) {
      // console.log('Session about to expire, refreshing...');
      const { data: refreshData, error: refreshError } = await supabase.auth.refreshSession();
      
      if (refreshError) {
        console.error('Session refresh error:', refreshError);
        return { success: false, error: refreshError.message };
      }
      
      return {
        success: true,
        user: refreshData.user
      };
    }
    
    return {
      success: true,
      user: data.session.user
    };
  } catch (error) {
    console.error('Error during session check:', error);
    return { success: false, error: 'Unexpected error during session check' };
  }
};
