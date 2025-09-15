
import { supabase } from '@/integrations/supabase/client';

// Sign in with email and password
export const signInWithEmail = async (email: string, password: string) => {
  try {
    // First check if we have a stored session and try to refresh it
    const storedSession = localStorage.getItem('supabase.auth.token');
    if (storedSession) {
      try {
        await supabase.auth.refreshSession();
        const { data } = await supabase.auth.getUser();
        if (data.user) {
          const session = await supabase.auth.getSession();
          return {
            success: true,
            user: data.user,
            session: session.data.session
          };
        }
      } catch (refreshError) {
        // console.log('Session refresh failed, proceeding with normal sign in');
        // If refresh failed, continue with normal sign in
      }
    }
    
    // Log the attempt and proceed with sign-in
    // console.log('Attempting sign in for email:', email);
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      console.error('Sign in error:', error.message);
      
      // More specific error handling for different situations
      if (error.message.includes('Invalid login credentials')) {
        return { 
          success: false, 
          error: 'The email or password you entered is incorrect. Please try again.' 
        };
      }
      
      return { success: false, error: error.message };
    }

    if (!data?.user) {
      return { success: false, error: 'No user returned from sign in' };
    }

    return {
      success: true,
      user: data.user,
      session: data.session
    };
  } catch (error) {
    console.error('Sign in error:', error);
    return { success: false, error: 'Failed to sign in' };
  }
};
