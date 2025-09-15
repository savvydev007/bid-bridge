import { User } from '@supabase/supabase-js';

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
  phone?: string;
  phone_verified?: boolean;
}

export interface AuthCredentials {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface AuthContextType {
  isAuthenticated: boolean;
  user: UserInfo | null;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (email: string, password: string, phone: string, firstName?: string, lastName?: string) => Promise<{ 
    success: boolean; 
    error?: string;
    emailExists?: boolean;
    emailConfirmationRequired?: boolean;
    phoneConfirmationRequired?: boolean;
  }>;
  signOut: () => Promise<void>;
  resendEmailVerification: (email: string) => Promise<{ success: boolean; error?: string }>;
  isLoading: boolean;
  updateUserActivity?: () => void;
  extendSession?: () => void;
}

export interface UseAuthReturn extends AuthContextType {}

export interface SignUpResult {
  success: boolean;
  error?: string;
  emailExists?: boolean;
  emailConfirmationRequired?: boolean;
  phoneConfirmationRequired?: boolean;
  user?: User;
  session?: any;
}

export interface SignInResult {
  success: boolean;
  error?: string;
  user?: User;
  session?: any;
}
