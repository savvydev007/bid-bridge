
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getQuestionsForProposalType } from './proposal-flows/questionDefinitions';
import { toast } from 'sonner';
import DocumentPreview from './DocumentPreview';
import CompletionScreen from './components/CompletionScreen';
import QuestionInput from './components/QuestionInput';
import WizardNavigation from './components/WizardNavigation';
import WizardProgressHeader from './components/WizardProgressHeader';
import SaveProgressButton from './components/SaveProgressButton';
import ReminderCard from '../../bid-navigator/response-wizard/ReminderCard';
import HoverableDescription from './components/HoverableDescription';
import { useQuestionWizardLogic } from './hooks/useQuestionWizardLogic';

interface QuestionWizardProps {
  projectId: string;
  proposalType: string;
  onComplete: (responses: Record<string, any>) => void;
  onUpdateProgress: (step: number, responses: Record<string, any>) => void;
  onBack: () => void;
  initialResponses: Record<string, any>;
  currentStep: number;
  documentStyle?: string;
  readOnly?: boolean;
  onStartDocuMerge?: () => void;
}

const QuestionWizard: React.FC<QuestionWizardProps> = ({
  projectId,
  proposalType,
  onComplete,
  onUpdateProgress,
  onBack,
  initialResponses,
  currentStep,
  documentStyle = 'professional',
  readOnly = false,
  onStartDocuMerge
}) => {
  const [showPreview, setShowPreview] = useState(false);
  
  const {
    step,
    setStep,
    responses,
    setResponses,
    questions,
    currentQuestion,
    handleResponseChange,
    handleNext,
    handlePrevious
  } = useQuestionWizardLogic({
    proposalType,
    initialResponses,
    currentStep,
    readOnly,
    projectId,
    onUpdateProgress,
    onComplete
  });

  const handleSaveProgress = async () => {
    // Save current responses to localStorage with a unique key
    const saveKey = `wizard-progress-${projectId}-${proposalType}`;
    const progressData = {
      step,
      responses,
      timestamp: new Date().toISOString(),
      proposalType,
      projectId
    };
    
    try {
      localStorage.setItem(saveKey, JSON.stringify(progressData));
      
      // Also trigger the parent's update progress function
      onUpdateProgress(step, responses);
      
      // console.log('Progress saved successfully:', progressData);
    } catch (error) {
      console.error('Error saving progress:', error);
      throw error;
    }
  };

  const handleSectionDocuMerge = () => {
    // console.log('Starting DocuMerge for section:', proposalType);
    
    // First complete the proposal to save all responses
    onComplete(responses);
    
    // Then trigger the DocuMerge if the callback is provided
    if (onStartDocuMerge) {
      onStartDocuMerge();
    } else {
      // console.log('No DocuMerge callback provided, using toast fallback');
      toast.info('DocuMerge feature will be available soon');
    }
  };

  const handleRefresh = () => {
    // Reset to first step and clear responses
    setStep(0);
    setResponses({});
    setShowPreview(false);
    
    // Clear saved progress
    const saveKey = `wizard-progress-${projectId}-${proposalType}`;
    localStorage.removeItem(saveKey);
    
    // Reset parent progress
    onUpdateProgress(0, {});
    
    toast.success('Proposal reset. Starting fresh!');
  };

  if (showPreview) {
    return (
      <DocumentPreview 
        responses={responses} 
        proposalType={proposalType} 
        documentStyle={documentStyle} 
        onBack={() => setShowPreview(false)} 
      />
    );
  }

  // Show completion screen when step equals questions length (beyond last question)
  if (step >= questions.length) {
    // console.log('Showing completion screen for proposal type:', proposalType);
    return (
      <CompletionScreen 
        proposalType={proposalType} 
        onComplete={onComplete} 
        responses={responses} 
        onStartDocuMerge={handleSectionDocuMerge} 
        projectId={projectId} 
      />
    );
  }

  return (
    <div className="space-y-6">
      <WizardProgressHeader 
        onBack={onBack} 
        step={step} 
        totalSteps={questions.length} 
        proposalType={proposalType} 
        readOnly={readOnly} 
      />

      {/* Add Reminder Card */}
      <ReminderCard />

      {readOnly && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800 text-sm">
            <strong>Read-Only Mode:</strong> You are viewing a completed proposal. No changes can be made.
          </p>
        </div>
      )}

      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg text-[#004aad]">
            {currentQuestion.title}
          </CardTitle>
          {currentQuestion.description && (
            <>
              {(currentQuestion.id === 'management_oversight_plan' || currentQuestion.id === 'organizational_structure' || currentQuestion.id === 'transition_plan') ? (
                <HoverableDescription description={currentQuestion.description} />
              ) : (
                <p className="text-gray-600 mt-2 text-base">
                  {currentQuestion.description}
                </p>
              )}
            </>
          )}
        </CardHeader>
        
        <CardContent className="space-y-4">
          <QuestionInput 
            question={currentQuestion} 
            value={responses[currentQuestion.id] || ''} 
            onChange={value => handleResponseChange(currentQuestion.id, value)} 
            projectId={projectId} 
            readOnly={readOnly} 
          />

          {/* Save Progress Button */}
          {!readOnly && (
            <div className="flex justify-center pt-4 border-t border-gray-200">
              <SaveProgressButton 
                onSave={handleSaveProgress}
                className="w-full sm:w-auto"
              />
            </div>
          )}
        </CardContent>
      </Card>

      <WizardNavigation 
        step={step} 
        totalSteps={questions.length} 
        onPrevious={handlePrevious} 
        onNext={handleNext} 
        onPreview={() => setShowPreview(true)} 
        onRefresh={!readOnly ? handleRefresh : undefined}
        isLastStep={step === questions.length - 1} 
        projectId={projectId} 
        proposalType={proposalType} 
        responses={responses} 
        readOnly={readOnly} 
      />
    </div>
  );
};

export default QuestionWizard;
