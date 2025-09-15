
import { supabase } from '@/integrations/supabase/client';

// Sign out user
export const signOutUser = async () => {
  try {
    await supabase.auth.signOut();
    return { success: true };
  } catch (error) {
    console.error('Sign out error:', error);
    return { success: false, error: 'Failed to sign out' };
  }
};
