
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export const usePasswordChange = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const changePassword = async (currentPassword: string, newPassword: string) => {
    // console.log('🔒 Starting SECURE password change with verification...');
    setIsLoading(true);
    
    try {
      // Step 1: Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user?.email) {
        throw new Error('User session not found. Please sign out and sign back in.');
      }

      // console.log('👤 Current user found:', user.email);

      // Step 2: Store the current session BEFORE verification
      const { data: { session: originalSession }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError || !originalSession) {
        throw new Error('Unable to access current session. Please sign out and sign back in.');
      }

      // console.log('💾 Original session stored');

      // Step 3: 🚨 CRITICAL SECURITY STEP - Verify current password by attempting sign-in
      // console.log('🔐 Verifying current password with signInWithPassword...');
      
      const { data: verificationData, error: verificationError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword
      });

      // 🚨 SECURITY CHECK: Block if current password verification fails
      if (verificationError) {
        console.error('❌ Current password verification FAILED:', verificationError.message);
        
        if (verificationError.message.includes('Invalid login credentials')) {
          throw new Error('Current password is incorrect. Password update blocked for security.');
        }
        
        throw new Error('Unable to verify current password. Password update blocked.');
      }

      if (!verificationData.user || !verificationData.session) {
        console.error('❌ No user/session returned from password verification');
        throw new Error('Current password verification failed. Password update blocked.');
      }

      // console.log('✅ Current password VERIFIED successfully');

      // Step 4: CRITICAL - Restore the original session immediately
      // We don't want to use the verification session for the password update
      // console.log('🔄 Restoring original session...');
      
      const { error: restoreError } = await supabase.auth.setSession({
        access_token: originalSession.access_token,
        refresh_token: originalSession.refresh_token
      });

      if (restoreError) {
        console.error('❌ Failed to restore original session:', restoreError);
        throw new Error('Session restoration failed. Please sign out and sign back in.');
      }

      // console.log('✅ Original session restored successfully');

      // Step 5: Now update the password using the ORIGINAL session
      // console.log('🔐 Updating password with verified session...');
      
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (updateError) {
        console.error('❌ Password update error:', updateError);
        
        if (updateError.message.includes('weak_password') || 
            updateError.message.includes('Password should')) {
          throw new Error('New password must be at least 8 characters long and contain uppercase, lowercase, and numbers.');
        }
        
        if (updateError.message.includes('same_password') ||
            updateError.message.includes('same password')) {
          throw new Error('New password must be different from your current password.');
        }
        
        throw new Error('Failed to update password. Please try again.');
      }

      // console.log('✅ Password updated successfully with proper verification');
      
      toast({
        title: "🔒 Password updated securely",
        description: "Your password has been changed successfully after verifying your current password. You may need to sign in again on other devices.",
        className: "border-green-500 bg-green-50 text-green-900"
      });

      return { success: true };

    } catch (error: any) {
      console.error('🚨 SECURE password change failed:', error);
      
      const errorMessage = error.message || 'Failed to update password. Please try again.';
      
      toast({
        title: "🚨 Password change blocked",
        description: errorMessage,
        variant: "destructive",
        className: "border-red-500 bg-red-50 text-red-900"
      });
      
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  return { changePassword, isLoading };
};
