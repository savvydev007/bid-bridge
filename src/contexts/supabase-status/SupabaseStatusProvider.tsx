
import React, { createContext, useContext, ReactNode } from 'react';
import { useSupabaseConnection } from '@/hooks/use-supabase-connection';

interface SupabaseStatusContextValue {
  isConnected: boolean;
  isChecking: boolean;
  connectionError: string | null;
  refreshConnection: () => Promise<void>;
}

const SupabaseStatusContext = createContext<SupabaseStatusContextValue | undefined>(undefined);

export const useSupabaseStatus = () => {
  const context = useContext(SupabaseStatusContext);
  if (context === undefined) {
    throw new Error('useSupabaseStatus must be used within a SupabaseStatusProvider');
  }
  return context;
};

export const SupabaseStatusProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const connection = useSupabaseConnection();
  
  return (
    <SupabaseStatusContext.Provider value={connection}>
      {children}
    </SupabaseStatusContext.Provider>
  );
};
