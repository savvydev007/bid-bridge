
import { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from '@/hooks/auth/hooks/useLocalStorage';

interface ProBriefBuilderState {
  selectedProjectId: string | null;
  extractedRPTDR: any | null;
  proposalConfig: any | null;
  activeSection: 'sections' | 'style' | 'cover' | 'preview';
  documentStyle: 'elegant' | 'professional' | 'standard' | 'basic';
  isExtracting: boolean;
  lastActiveTab: string | null;
  wizardState: {
    activeProposalType: string | null;
    proposalStatuses: Record<string, any>;
  };
}

const initialState: ProBriefBuilderState = {
  selectedProjectId: null,
  extractedRPTDR: null,
  proposalConfig: null,
  activeSection: 'sections',
  documentStyle: 'professional',
  isExtracting: false,
  lastActiveTab: null,
  wizardState: {
    activeProposalType: null,
    proposalStatuses: {}
  }
};

export const useProBriefBuilderState = () => {
  const [persistentState, setPersistentState] = useLocalStorage<ProBriefBuilderState>('proBriefBuilder_state', initialState);
  const [isRestoring, setIsRestoring] = useState(false);

  // Update a specific part of the state
  const updateState = useCallback((updates: Partial<ProBriefBuilderState>) => {
    const newState = { ...persistentState, ...updates };
    setPersistentState(newState);
  }, [persistentState, setPersistentState]);

  // Clear all state (start fresh)
  const clearState = useCallback(() => {
    setPersistentState(initialState);
    localStorage.removeItem('proBriefBuilder_state');
  }, [setPersistentState]);

  // Check if there's saved state to restore
  const hasSavedState = useCallback(() => {
    return persistentState.selectedProjectId !== null || persistentState.extractedRPTDR !== null;
  }, [persistentState]);

  // Restore state on component mount
  useEffect(() => {
    if (hasSavedState()) {
      setIsRestoring(true);
      const timer = setTimeout(() => setIsRestoring(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [hasSavedState]);

  return {
    state: persistentState,
    updateState,
    clearState,
    hasSavedState: hasSavedState(),
    isRestoring
  };
};
