
import { useState, useEffect, useCallback } from 'react';
import { ProposalStatuses } from '../types';

interface UseResponseWizardStateProps {
  enabledProposalTypes: string[];
  initialState?: {
    activeProposalType: string | null;
    proposalStatuses: Record<string, any>;
  };
}

export const useResponseWizardState = ({ enabledProposalTypes, initialState }: UseResponseWizardStateProps) => {
  const [activeProposalType, setActiveProposalType] = useState<string | null>(
    initialState?.activeProposalType || null
  );
  const [proposalStatuses, setProposalStatuses] = useState<ProposalStatuses>(
    initialState?.proposalStatuses || {}
  );
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize proposal statuses - use useCallback to prevent recreating the function
  const initializeStatuses = useCallback(() => {
    const statuses: ProposalStatuses = { ...initialState?.proposalStatuses || {} };
    
    enabledProposalTypes.forEach(type => {
      if (!statuses[type]) {
        const saved = localStorage.getItem(`proposal-status-${type}`);
        if (saved) {
          try {
            statuses[type] = JSON.parse(saved);
          } catch (error) {
            console.error('Error parsing saved status:', error);
          }
        }
      }
    });
    
    setProposalStatuses(statuses);
    setIsInitialized(true);
  }, [enabledProposalTypes.join(','), initialState?.proposalStatuses]);

  // Initialize proposal statuses
  useEffect(() => {
    if (!isInitialized) {
      initializeStatuses();
    }
  }, [initializeStatuses, isInitialized]);

  const handleStartProposal = (proposalType: string) => {
    const currentStatus = proposalStatuses[proposalType];
    
    // If proposal is completed, reset to step 0 for editing
    if (currentStatus?.completed) {
      const updatedStatus = {
        ...currentStatus,
        currentStep: 0, // Always start from beginning when editing completed proposal
        started: true
      };
      
      setProposalStatuses(prev => ({
        ...prev,
        [proposalType]: updatedStatus
      }));
      
      localStorage.setItem(`proposal-status-${proposalType}`, JSON.stringify(updatedStatus));
    }
    
    setActiveProposalType(proposalType);
  };

  const handleCompleteProposal = (proposalType: string, responses: Record<string, any>) => {
    const updatedStatus = {
      started: true,
      completed: true,
      currentStep: 0, // Reset step after completion
      totalSteps: Object.keys(responses).length,
      responses
    };

    setProposalStatuses(prev => ({
      ...prev,
      [proposalType]: updatedStatus
    }));

    localStorage.setItem(`proposal-status-${proposalType}`, JSON.stringify(updatedStatus));
    setActiveProposalType(null);
  };

  const handleUpdateProgress = (proposalType: string, step: number, responses: Record<string, any>) => {
    const updatedStatus = {
      started: true,
      completed: false,
      currentStep: step,
      totalSteps: Math.max(step + 1, proposalStatuses[proposalType]?.totalSteps || 0),
      responses
    };

    setProposalStatuses(prev => ({
      ...prev,
      [proposalType]: updatedStatus
    }));

    localStorage.setItem(`proposal-status-${proposalType}`, JSON.stringify(updatedStatus));
  };

  // New function to reset proposal status (called after successful save to Vendor Vault)
  const handleResetProposal = (proposalType: string) => {
    // Remove from localStorage
    localStorage.removeItem(`proposal-status-${proposalType}`);
    
    // Remove from state
    setProposalStatuses(prev => {
      const updated = { ...prev };
      delete updated[proposalType];
      return updated;
    });
    
    // console.log(`Reset proposal status for ${proposalType}`);
  };

  const getCompletedCount = () => {
    return Object.values(proposalStatuses).filter(status => status.completed).length;
  };

  const getTotalCount = () => {
    return enabledProposalTypes.length;
  };

  return {
    activeProposalType,
    setActiveProposalType,
    proposalStatuses,
    isInitialized,
    handleStartProposal,
    handleCompleteProposal,
    handleUpdateProgress,
    handleResetProposal,
    getCompletedCount,
    getTotalCount
  };
};
