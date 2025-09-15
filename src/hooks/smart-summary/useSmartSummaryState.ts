
import { useState } from 'react';
import type { FlatSummaryData } from './types';

interface SmartSummaryState {
  isLoading: boolean;
  isGenerated: boolean;
  summaryData: FlatSummaryData | null;
  error: string | null;
  progress: number;
  openAIConfigured: boolean | null;
}

export const useSmartSummaryState = () => {
  const [state, setState] = useState<SmartSummaryState>({
    isLoading: false,
    isGenerated: false,
    summaryData: null,
    error: null,
    progress: 0,
    openAIConfigured: null
  });

  const updateState = (updates: Partial<SmartSummaryState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const setSummaryData = (data: FlatSummaryData | null) => {
    updateState({
      summaryData: data,
      isGenerated: !!data,
      error: null
    });
  };

  const setError = (error: string | null) => {
    updateState({ 
      error,
      isLoading: false 
    });
  };

  const setProgress = (progress: number) => {
    updateState({ progress });
  };

  const setLoading = (isLoading: boolean) => {
    updateState({
      isLoading,
      error: isLoading ? null : state.error
    });
  };

  const setOpenAIConfigured = (configured: boolean) => {
    updateState({ openAIConfigured: configured });
  };

  return {
    state,
    setSummaryData,
    setError,
    setProgress,
    setLoading,
    setOpenAIConfigured
  };
};
