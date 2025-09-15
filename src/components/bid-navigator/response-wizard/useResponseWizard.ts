
import { useState, useEffect } from 'react';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { toast } from 'sonner';
import { parseDocumentContent } from './document-parsing/parseDocumentContent';
import { generateWizardSteps, markStepAsCompleted } from './stepGenerationUtils';
import { DocumentData, WizardStep } from './types';

export const useResponseWizard = () => {
  const { uploadedDocuments, selectedRfpDocument } = useBidNavigator();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [response, setResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [documentData, setDocumentData] = useState<DocumentData>({});
  const [wizardSteps, setWizardSteps] = useState<WizardStep[]>([]);

  // Load saved progress on component mount
  useEffect(() => {
    try {
      const savedData = localStorage.getItem('bid-navigator-progress');
      if (savedData) {
        const progressData = JSON.parse(savedData);
        if (progressData.answers) {
          setAnswers(progressData.answers);
          toast.success('Previous progress restored!');
        }
      }
    } catch (error) {
      console.error('Error loading saved progress:', error);
    }
  }, []);

  // Process document when selected
  useEffect(() => {
    // Since file_url is now used instead of content, we'll generate default data
    // In a production app, we would fetch and parse the content from file_url
    const basicData: DocumentData = {
      title: selectedRfpDocument?.name || 'Untitled Document',
      agency: 'Unknown Agency',
      requirements: [
        'Please provide company background and qualifications',
        'Describe your technical approach',
        'Include past performance references',
        'Detail your implementation plan'
      ],
      deadline: '30 days from now',
      sections: [
        'Executive Summary',
        'Technical Approach',
        'Management Plan',
        'Past Performance',
        'Pricing'
      ]
    };
    
    setDocumentData(basicData);
    const steps = generateWizardSteps(basicData);
    setWizardSteps(steps);
  }, [selectedRfpDocument, uploadedDocuments]);

  // Initial steps if no document is processed
  useEffect(() => {
    if (wizardSteps.length === 0) {
      const steps = generateWizardSteps({});
      setWizardSteps(steps);
    }
  }, [wizardSteps.length]);

  const handleSaveProgress = async () => {
    const saveData = {
      currentStepIndex,
      answers,
      response,
      documentData,
      wizardSteps,
      timestamp: new Date().toISOString()
    };
    
    try {
      localStorage.setItem('bid-navigator-progress', JSON.stringify(saveData));
      // console.log('Progress saved successfully:', saveData);
    } catch (error) {
      console.error('Error saving progress:', error);
      throw error;
    }
  };
  
  const handleNext = () => {
    if (currentStepIndex < wizardSteps.length - 1) {
      // Mark current step as completed
      const updatedSteps = markStepAsCompleted(wizardSteps, currentStepIndex);
      setWizardSteps(updatedSteps);
      // Go to next step
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      // Generate the final response
      generateResponse();
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleInputChange = (id: string, value: string) => {
    setAnswers({
      ...answers,
      [id]: value
    });
  };

  const generateResponse = async () => {
    if (uploadedDocuments.length === 0) {
      toast.error('Please upload documents first', {
        description: 'You need to upload at least one document to generate a response'
      });
      return;
    }

    try {
      setIsGenerating(true);
      
      // Mock response generation delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Construct a response based on the answers
      const mockGeneratedContent = `# ${answers['title'] || 'Response to Request for Proposal'}

## Executive Summary
${answers['objective'] || 'No objective provided.'}

## Approach to Requirements
${answers['keyRequirements'] ? `The key requirements identified are:
${answers['keyRequirements']}` : 'No key requirements identified.'}

${answers['approachSummary'] || 'No approach summary provided.'}

## Qualifications and Experience
${answers['experience'] || 'No experience information provided.'}

## Competitive Advantages
${answers['differentiators'] || 'No differentiators provided.'}

This proposal is submitted by [Your Company Name], in response to [Client Name]'s request.`;
      
      setResponse(mockGeneratedContent);
      toast.success('Response generated successfully!');
    } catch (error) {
      console.error('Error generating response:', error);
      toast.error('Failed to generate response', {
        description: 'Please try again or contact support if the issue persists'
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyResponse = () => {
    navigator.clipboard.writeText(response);
    toast.success('Response copied to clipboard');
  };

  const handleDownloadResponse = () => {
    const element = document.createElement('a');
    const file = new Blob([response], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${answers['title'] || 'generated-response'}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success('Response downloaded');
  };

  const handleFeedback = (isPositive: boolean) => {
    toast.success(isPositive ? 'Thanks for the positive feedback!' : 'Thanks for your feedback. We\'ll work to improve.');
  };
  
  const handleSaveResponse = () => {
    toast.success('Response saved successfully!');
  };

  const currentStep = wizardSteps[currentStepIndex] || { id: '', title: '', description: '', completed: false };
  
  // Removed canProceed validation - users can always proceed
  const canProceed = true;

  return {
    currentStepIndex,
    wizardSteps,
    currentStep,
    totalSteps: wizardSteps.length,
    answers,
    response,
    isGenerating,
    documentData,
    handleNext,
    handlePrevious,
    handleInputChange,
    handleSaveResponse,
    handleSaveProgress,
    canProceed,
    handleCopyResponse,
    handleDownloadResponse,
    handleFeedback,
    generateResponse
  };
};
