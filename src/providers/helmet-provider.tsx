
import React from 'react';
import { HelmetProvider } from 'react-helmet-async';

export function HelmetAsyncProvider({ children }: { children: React.ReactNode }) {
  return (
    <HelmetProvider>
      {children}
    </HelmetProvider>
  );
}
