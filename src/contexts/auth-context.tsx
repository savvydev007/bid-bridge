import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Session } from '@supabase/supabase-js'; 
import { supabase, SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { jwtDecode } from 'jwt-decode';
import { sessionService } from '@/services/sessionService';
import axios from "axios";

export interface UserInfo {
  id: string;
  email?: string;
  full_name?: string;
  avatar_url?: string;
  role?: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  profileId?: string;
  accountId?: string;
  created_at?: string;
  permission?: string;
}

export interface AuthContextType {
  session: Session | null;
  user: UserInfo | null;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (email: string, password: string, phone?: string, firstName?: string, lastName?: string) => Promise<{ 
    success: boolean; 
    error?: string; 
    emailExists?: boolean;
    emailConfirmationRequired?: boolean;
    phoneConfirmationRequired?: boolean;
  }>;
  signOut: () => Promise<void>;
  resendEmailVerification: (email: string) => Promise<boolean>;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    return {
      session: null,
      user: null,
      signIn: async () => ({ success: false, error: 'Auth context not available' }),
      signUp: async () => ({ 
        success: false, 
        error: 'Auth context not available', 
        emailExists: false,
        emailConfirmationRequired: false,
        phoneConfirmationRequired: false
      }),
      signOut: async () => {},
      resendEmailVerification: async () => false,
      isLoading: false,
      isAuthenticated: false
    };
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const processSessionData = async (sessionData: Session | null) => {
    
    if (!sessionData?.access_token || !sessionData?.user) {
      setUser(null);
      setIsAuthenticated(false);
      return;
    }

    try {
      // Start with basic user info from session
      let userInfo: UserInfo = {
        id: sessionData.user.id,
        email: sessionData.user.email,
        created_at: sessionData.user.created_at
      };

      // Try to decode JWT for additional metadata and role
      try {
        const decoded = jwtDecode(sessionData.access_token) as any;
        
        if (decoded.user_metadata) {
          userInfo.firstName = decoded.user_metadata.first_name;
          userInfo.lastName = decoded.user_metadata.last_name;
          userInfo.name = decoded.user_metadata.name || decoded.user_metadata.email?.split('@')[0];
          userInfo.accountId = decoded.acc_number;
          userInfo.role = decoded.user_role || 'user';
        }

        if(decoded.tier_id) {
          try {
            const response = await axios.get(
              `${SUPABASE_URL}/rest/v1/subscription_tiers`,
              {
                params: {
                  id: `eq.${decoded.tier_id}`,
                  select: 'permission'
                },
                headers: {
                  apikey: SUPABASE_PUBLISHABLE_KEY,
                  Authorization: `Bearer ${sessionData.access_token}`
                }
              }
            );

            if (response.data && Array.isArray(response.data) && response.data.length > 0) {
              const permission = response.data[0]?.permission;
              if (permission) {
                userInfo.permission = permission;
              } else {
                console.warn("No permission found for tier_id:", decoded.tier_id);
                userInfo.permission = '';
              }
            } else {
              console.warn("No subscription tier found for id:", decoded.tier_id);
              userInfo.permission = '';
            }
          } catch (error) {
            console.error("Error fetching subscription tier permissions:", error);
            userInfo.permission = '';
          }
        } else {
          userInfo.permission = '';
        }

      } catch (jwtError) {
        console.warn("JWT decode failed, using fallback user data:", jwtError);
        const metadata = sessionData.user.user_metadata;
        userInfo.firstName = metadata?.first_name;
        userInfo.lastName = metadata?.last_name;
        userInfo.name = metadata?.name || sessionData.user.email?.split('@')[0];
        userInfo.accountId = '#'
      }

      setUser(userInfo);
      setIsAuthenticated(true);
      
    } catch (error) {
      console.error("Error in processSessionData:", error);
      // Even if profile processing fails, we can still set basic user info
      const fallbackUserInfo: UserInfo = {
        id: sessionData.user.id,
        email: sessionData.user.email,
        name: sessionData.user.email?.split('@')[0] || 'User',
        accountId: "0000000",
        created_at: sessionData.user.created_at,
      };
      setUser(fallbackUserInfo);
      setIsAuthenticated(true);
    }
  };

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, newSession) => {
        setSession(newSession);
        
        try {
          // Process session data
          await processSessionData(newSession);

          // Store session in localStorage for backup
          if (newSession) {
            try {
              localStorage.setItem('supabase.auth.token', JSON.stringify(newSession));
            } catch (error) {
              console.warn("Failed to store session in localStorage:", error);
            }
          } else {
            localStorage.removeItem('supabase.auth.token');
          }
        } catch (error) {
          console.error("Error processing session:", error);
        }
      }
    );

    // THEN check for existing session
    const initSession = async () => {
      try {
        
        // Get current session from Supabase
        const { data: { session: currentSession }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error("Error getting session:", error);
          setIsLoading(false);
          return;
        }

        if (currentSession) {
          setSession(currentSession);
          await processSessionData(currentSession);
        } else {
          // Try fallback from localStorage as last resort
          try {
            const storedSession = localStorage.getItem('supabase.auth.token');
            if (storedSession) {
              const parsedSession = JSON.parse(storedSession);
              setSession(parsedSession);
              await processSessionData(parsedSession);
            }
          } catch (storageError) {
            console.warn("Failed to parse stored session:", storageError);
          }
        }
      } catch (error) {
        console.error('Error initializing session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initSession();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        // Log failed login attempt
        setTimeout(() => {
          sessionService.logLoginAttempt(false, error.message);
        }, 0);

        toast.error('Error signing in', {
          description: error.message
        });
        return { success: false, error: error.message };
      }

      if (!data?.user || !data?.session) {
        return { success: false, error: 'No user returned from sign in' };
      }

      // Log successful login attempt
      setTimeout(() => {
        sessionService.logLoginAttempt(true);
      }, 0);

      // Store complete session and user
      setSession(data.session);
      await processSessionData(data.session);
      
      toast.success('Successfully signed in!');
      return { success: true };
    } catch (error: any) {
      toast.error('Error signing in', {
        description: error.message || 'An unexpected error occurred'
      });
      return { success: false, error: error.message || 'Failed to sign in' };
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (email: string, password: string, phone?: string, firstName?: string, lastName?: string) => {
    try {
      setIsLoading(true);
      // Use proper metadata to capture first/last name
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            name: firstName && lastName ? `${firstName} ${lastName}` : undefined,
            phone,
            sign_role: 'admin'
          },
          emailRedirectTo: `${window.location.origin}/dashboard`,
        }
      });

      if (error) {
        console.error('Signup error:', error);
        let errorMessage = error.message;
        let emailExists = error.message.includes('already registered');
        
        toast.error('Error creating account', {
          description: errorMessage
        });
        
        return { 
          success: false, 
          error: errorMessage,
          emailExists,
          emailConfirmationRequired: false
        };
      }

      if (!data?.user) {
        return { 
          success: false, 
          error: 'No user returned from sign up',
          emailExists: false,
          emailConfirmationRequired: false
        };
      }

      // Check if email confirmation is required
      const emailConfirmationRequired = !data.session && !!data.user.confirmation_sent_at;
      
      if (emailConfirmationRequired) {
        toast.info('Please check your email to verify your account');
      } else if (data.session) {
        // If we have a session, user is already verified
        setSession(data.session);
        await processSessionData(data.session);
        toast.success('Account created successfully!');
      }
      
      return { 
        success: true,
        emailConfirmationRequired,
        emailExists: false
      };
    } catch (error: any) {
      console.error('Error signing up:', error);
      toast.error('Error creating account', {
        description: error.message || 'An unexpected error occurred'
      });
      return { 
        success: false, 
        error: error.message || 'Failed to sign up',
        emailExists: false,
        emailConfirmationRequired: false
      };
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setIsLoading(true);
      await supabase.auth.signOut();
      setSession(null);
      setUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('supabase.auth.token');
      toast.success('Successfully signed out');
    } catch (error: any) {
      toast.error('Error signing out', {
        description: error.message || 'An unexpected error occurred'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resendEmailVerification = async (email: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
        }
      });

      if (error) {
        console.error('Error resending verification email:', error);
        toast.error('Error resending verification email', {
          description: error.message
        });
        return false;
      }

      return true;
    } catch (error: any) {
      console.error('Error resending verification email:', error);
      toast.error('Error resending verification email', {
        description: error.message || 'An unexpected error occurred'
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        signIn,
        signUp,
        signOut,
        resendEmailVerification,
        isLoading,
        isAuthenticated
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
