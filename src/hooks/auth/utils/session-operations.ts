
import { supabase } from '@/integrations/supabase/client';

// Check and refresh session
export const checkAndRefreshSession = async (bypassAuth = false) => {
  // In test mode, bypass authentication checks and return a mock successful session
  if (bypassAuth) {
    // console.log('Operating in test mode - bypassing authentication checks');
    return { 
      success: true, 
      user: { 
        id: 'test-user-id',
        email: 'test@example.com'
      }
    };
  }

  try {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      return { success: false };
    }
    
    // If session exists but is about to expire, refresh it
    const expiresAt = session.expires_at ? new Date(session.expires_at * 1000) : null;
    const now = new Date();
    
    // If expires in less than 5 minutes or undefined, refresh
    if (!expiresAt || expiresAt.getTime() - now.getTime() < 5 * 60 * 1000) {
      const { data: refreshData, error: refreshError } = await supabase.auth.refreshSession();
      
      if (refreshError || !refreshData.session) {
        return { success: false, error: refreshError?.message };
      }
      
      return { success: true, session: refreshData.session, user: refreshData.user };
    }
    
    return { success: true, session, user: session.user };
  } catch (error) {
    console.error('Session check error:', error);
    return { success: false, error: 'Failed to check session' };
  }
};
