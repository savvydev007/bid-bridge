import React, { createContext, useContext } from 'react';
import { AuthContextType, UserInfo } from './types';
import { useAuthSession } from './useAuthSession';
import { useAuthActions } from './useAuthActions';
import { useActivityMonitor } from './useActivityMonitor';
import { useAuth } from './useAuth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// AuthProvider with improved session persistence
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Use our custom hooks
  const {
    isAuthenticated,
    user,
    lastActivity,
    setIsAuthenticated,
    setUser,
    setIsLoading,
    setLastActivity
  } = useAuthSession();
  
  const {
    resendEmailVerification,
    isLoading
  } = useAuth();

  const triggerAutoSave = async () => {
    // Update last activity timestamp
    setUser(prev => prev ? { ...prev } : null);
  };
  
  // Use activity monitor with longer timeouts
  const { extendSession } = useActivityMonitor({
    isAuthenticated,
    lastActivity,
    setLastActivity,
    triggerAutoSave,
    onSessionExpired: () => {
      setIsAuthenticated(false);
      setUser(null);
    }
  });

  // Use authentication actions
  const { signIn: authActionsSignIn, signUp: authActionsSignUp, signOut: authActionsSignOut } = useAuthActions({
    setIsAuthenticated,
    setUser,
    setIsLoading,
    triggerAutoSave
  });

  const contextValue: AuthContextType = {
    isAuthenticated,
    user,
    signIn: authActionsSignIn,
    signUp: authActionsSignUp,
    signOut: authActionsSignOut,
    resendEmailVerification,
    isLoading,
    updateUserActivity: () => {
      // Update last activity timestamp
      setUser(prev => prev ? { ...prev } : null);
    },
    extendSession
  };

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
