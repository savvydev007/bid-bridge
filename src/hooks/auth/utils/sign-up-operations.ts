import { supabase } from '@/integrations/supabase/client';
// import { toast } from 'sonner';

// Sign up with email, password, and phone
export const signUpWithEmail = async (
  email: string,
  password: string,
  phone: string,
  firstName?: string,
  lastName?: string
) => {
  try {
    // console.log('Starting sign up process for:', email);
    
    // First, sign up with email and password
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      phone,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
          name: firstName && lastName ? `${firstName} ${lastName}` : undefined,
          phone: phone
        },
        emailRedirectTo: `${window.location.origin}/dashboard`,
      }
    });
    
    if (error) {
      console.error('Auth sign up error:', error.message);
      
      // Handle specific errors
      if (error.message.includes('already registered') || error.message.includes('User already registered')) {
        return { 
          success: false, 
          error: 'An account with this email already exists. Please sign in instead.',
          emailExists: true,
          emailConfirmationRequired: false
        };
      }
      
      return { success: false, error: error.message, emailExists: false, emailConfirmationRequired: false };
    }
    
    if (!data.user) {
      return { 
        success: false, 
        error: 'No user data returned from sign up', 
        emailExists: false,
        emailConfirmationRequired: false 
      };
    }

    // console.log('User created in auth system with ID:', data.user.id);
    
    // Send phone verification
    const { error: phoneError } = await supabase.auth.signInWithOtp({
      phone,
    });

    if (phoneError) {
      console.error('Phone verification error:', phoneError.message);
      // Continue with the signup process even if phone verification fails
      // The user can verify their phone later
    }
    
    // Handle email confirmation if required
    if (!data.session && data.user.confirmation_sent_at) {
      return { 
        success: true, 
        error: 'Please check your email and phone to confirm your account.',
        emailExists: false,
        emailConfirmationRequired: true,
        phoneConfirmationRequired: true
      };
    }

    // If there was no error at this point, we consider the signup successful
    // console.log('Sign up successful. User created with ID:', data.user.id);
    
    return {
      success: true,
      user: data.user,
      session: data.session,
      emailConfirmationRequired: !data.session && !!data.user.confirmation_sent_at,
      phoneConfirmationRequired: true
    };
  } catch (error: any) {
    console.error('Sign up error:', error);
    return { 
      success: false, 
      error: error.message || 'Failed to sign up',
      emailExists: false,
      emailConfirmationRequired: false,
      phoneConfirmationRequired: false
    };
  }
};
