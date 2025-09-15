
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable';
import StepNavigation from './response-wizard/StepNavigation';
import StepQuestions from './response-wizard/StepQuestions';
import GeneratedResponse from './response-wizard/GeneratedResponse';
import ToneSettingsPanel from './response-wizard/ToneSettingsPanel';
import ReminderCard from './response-wizard/ReminderCard';
import { useResponseWizard } from './response-wizard/useResponseWizard';
import { useIsMobile } from '@/hooks/use-mobile';

const ResponseWizard: React.FC = () => {
  const {
    currentStepIndex,
    wizardSteps,
    response,
    isGenerating,
    documentData,
    handleNext,
    handlePrevious,
    handleSaveResponse,
    handleSaveProgress,
    handleInputChange,
    generateResponse,
    totalSteps,
    canProceed,
    handleCopyResponse,
    handleDownloadResponse,
    handleFeedback,
    currentStep,
    answers
  } = useResponseWizard();
  
  const isMobile = useIsMobile();

  const handleRefresh = () => {
    // Reset wizard to beginning
    window.location.reload();
  };
  
  return (
    <Card className="shadow-lg border-t-4 border-t-[#007bff]">
      <CardHeader className="bg-gradient-to-r from-[#f8f9fa] to-white">
        <CardTitle className="text-xl text-[#004aad] flex items-center">
          Response Wizard
        </CardTitle>
        <CardDescription className="text-gray-600">
          Step-by-step guidance to complete your bid response
          {documentData?.title && (
            <span className="block mt-1 text-[#004aad] font-medium">
              Based on: {documentData.title}
            </span>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        {/* Add Reminder Card */}
        <ReminderCard />
        
        {isMobile ? (
          // Mobile view - stack the panels vertically
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-4">
              <h3 className="text-lg font-medium mb-2">BIDPulse Tone Settings</h3>
              <p className="text-gray-600 mb-4">Customize the tone and style of your response</p>
              <ToneSettingsPanel />
            </div>
            
            <div className="my-6 px-1">
              <h3 className="text-lg font-medium mb-2">{currentStep?.title || 'Loading...'}</h3>
              <p className="text-gray-600 mb-4">{currentStep?.description || 'Please wait...'}</p>
              
              {currentStep?.questions ? (
                <StepQuestions 
                  questions={currentStep.questions}
                  answers={answers}
                  onChange={handleInputChange}
                  onSave={handleSaveProgress}
                />
              ) : null}
              
              {(currentStepIndex === totalSteps - 1 || response) && (
                <GeneratedResponse 
                  title="Generated Response"
                  content={response}
                  isGenerating={isGenerating}
                  onCopy={handleCopyResponse}
                  onDownload={handleDownloadResponse}
                  onFeedback={handleFeedback}
                />
              )}
              
              <StepNavigation 
                currentStep={currentStepIndex}
                totalSteps={totalSteps}
                onPrevious={handlePrevious}
                onNext={handleNext}
                onRefresh={handleRefresh}
                isGenerating={isGenerating}
                canProceed={canProceed}
              />
            </div>
          </div>
        ) : (
          // Desktop view - use resizable panels side by side
          <ResizablePanelGroup direction="horizontal" className="min-h-[600px]">
            <ResizablePanel defaultSize={60} className="p-4">
              <div className="h-full">
                <h3 className="text-lg font-medium mb-2">{currentStep?.title || 'Loading...'}</h3>
                <p className="text-gray-600 mb-4">{currentStep?.description || 'Please wait...'}</p>
                
                {currentStep?.questions ? (
                  <StepQuestions 
                    questions={currentStep.questions}
                    answers={answers}
                    onChange={handleInputChange}
                    onSave={handleSaveProgress}
                  />
                ) : null}
                
                {(currentStepIndex === totalSteps - 1 || response) && (
                  <GeneratedResponse 
                    title="Generated Response"
                    content={response}
                    isGenerating={isGenerating}
                    onCopy={handleCopyResponse}
                    onDownload={handleDownloadResponse}
                    onFeedback={handleFeedback}
                  />
                )}
                
                <div className="mt-auto pt-4">
                  <StepNavigation 
                    currentStep={currentStepIndex}
                    totalSteps={totalSteps}
                    onPrevious={handlePrevious}
                    onNext={handleNext}
                    onRefresh={handleRefresh}
                    isGenerating={isGenerating}
                    canProceed={canProceed}
                  />
                </div>
              </div>
            </ResizablePanel>
            
            <ResizableHandle withHandle />
            
            <ResizablePanel defaultSize={40} className="p-4">
              <div className="h-full">
                <h3 className="text-lg font-medium mb-2">BIDPulse Tone Settings</h3>
                <p className="text-gray-600 mb-4">Customize the tone and style of your response</p>
                <ToneSettingsPanel />
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </CardContent>
    </Card>
  );
};

export default ResponseWizard;
