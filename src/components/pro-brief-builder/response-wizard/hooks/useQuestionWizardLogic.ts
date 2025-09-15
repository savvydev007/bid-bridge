import { useState, useEffect } from 'react';
import { getQuestionsForProposalType } from '../proposal-flows/questionDefinitions';
import { toast } from 'sonner';

interface UseQuestionWizardLogicProps {
  proposalType: string;
  initialResponses: Record<string, any>;
  currentStep: number;
  readOnly: boolean;
  projectId: string;
  onUpdateProgress: (step: number, responses: Record<string, any>) => void;
  onComplete: (responses: Record<string, any>) => void;
}

export const useQuestionWizardLogic = ({
  proposalType,
  initialResponses,
  currentStep,
  readOnly,
  projectId,
  onUpdateProgress,
  onComplete
}: UseQuestionWizardLogicProps) => {
  const [step, setStep] = useState(currentStep);
  const [responses, setResponses] = useState<Record<string, any>>(initialResponses);
  
  const questions = getQuestionsForProposalType(proposalType);
  const currentQuestion = questions[step];

  // Load saved progress on component mount (only if not read-only)
  useEffect(() => {
    if (readOnly) return;
    
    const saveKey = `wizard-progress-${projectId}-${proposalType}`;
    
    try {
      const savedData = localStorage.getItem(saveKey);
      
      if (savedData) {
        const progressData = JSON.parse(savedData);
        
        // Only load if we don't have initial responses or if saved data is more recent
        if (Object.keys(initialResponses).length === 0 || progressData.responses) {
          setResponses(progressData.responses || {});
          
          if (progressData.step !== undefined && progressData.step >= 0) {
            setStep(progressData.step);
          }
          
          // console.log('Loaded saved progress:', progressData);
          toast.success('Previous progress restored!', {
            description: `Continued from step ${progressData.step + 1} of ${questions.length}`
          });
        }
      }
    } catch (error) {
      console.error('Error loading saved progress:', error);
      // Don't show error toast for failed loading - just continue normally
    }
  }, [projectId, proposalType, readOnly, initialResponses, questions.length]);

  // Load draft on component mount (only if not read-only) - keeping existing functionality
  useEffect(() => {
    if (readOnly) return;
    
    const draftKey = `draft-${projectId}-${proposalType}`;
    const savedDraft = localStorage.getItem(draftKey);
    
    if (savedDraft && Object.keys(initialResponses).length === 0) {
      try {
        const draftData = JSON.parse(savedDraft);
        if (draftData.responses && Object.keys(responses).length === 0) {
          setResponses(draftData.responses);
        }
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, [projectId, proposalType, initialResponses, readOnly, responses]);

  // Auto-save responses (only if not read-only)
  useEffect(() => {
    if (readOnly) return;
    
    const timeoutId = setTimeout(() => {
      onUpdateProgress(step, responses);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [responses, step, readOnly, onUpdateProgress]);

  const handleResponseChange = (questionId: string, value: any) => {
    if (readOnly) return;
    
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleNext = () => {
    if (readOnly) return;
    
    // Instead of immediately calling onComplete, advance to completion screen
    if (step < questions.length) {
      setStep(prev => prev + 1);
    }
    // Note: onComplete will be called from the CompletionScreen component
  };

  const handlePrevious = () => {
    if (step > 0) {
      setStep(prev => prev - 1);
    }
  };

  return {
    step,
    setStep,
    responses,
    setResponses,
    questions,
    currentQuestion,
    handleResponseChange,
    handleNext,
    handlePrevious
  };
};
