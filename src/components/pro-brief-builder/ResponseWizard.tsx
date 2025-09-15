
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useResponseWizardState } from './response-wizard/hooks/useResponseWizardState';
import { ProposalConfig } from './response-wizard/types';
import ProposalTypePrompts from './response-wizard/ProposalTypePrompts';
import QuestionWizard from './response-wizard/QuestionWizard';
import WizardLoadingState from './response-wizard/components/WizardLoadingState';
import WizardEmptyState from './response-wizard/components/WizardEmptyState';
import WizardHeader from './response-wizard/components/WizardHeader';
import CompileWizardButton from './compile-wizard/CompileWizardButton';
import CompileWizard from './compile-wizard/CompileWizard';
import DocuMerge from './docu-merge/DocuMerge';
import { CompileData, CompletedSection } from './compile-wizard/types';
import { DocuMergeData, CompletedSection as DocuMergeCompletedSection } from './docu-merge/types';

interface ResponseWizardProps {
  projectId: string;
  proposalConfig: ProposalConfig;
  initialWizardState?: {
    activeProposalType: string | null;
    proposalStatuses: Record<string, any>;
  };
  onWizardStateChange?: (state: any) => void;
}

const ResponseWizard: React.FC<ResponseWizardProps> = ({ 
  projectId, 
  proposalConfig, 
  initialWizardState,
  onWizardStateChange 
}) => {
  const [showCompileWizard, setShowCompileWizard] = useState(false);
  const [showDocuMerge, setShowDocuMerge] = useState(false);
  const [viewingProposal, setViewingProposal] = useState<string | null>(null);
  
  // Get enabled proposal types from config
  const enabledProposalTypes = Object.entries(proposalConfig.proposalSections)
    .filter(([_, enabled]) => enabled)
    .map(([type, _]) => type);

  const {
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
  } = useResponseWizardState({ 
    enabledProposalTypes,
    initialState: initialWizardState 
  });

  // Notify parent of wizard state changes
  useEffect(() => {
    if (onWizardStateChange) {
      onWizardStateChange({
        activeProposalType,
        proposalStatuses
      });
    }
  }, [activeProposalType, proposalStatuses, onWizardStateChange]);

  // Check if all sections are completed
  const allSectionsCompleted = getTotalCount() > 0 && getCompletedCount() === getTotalCount();

  const handleStartCompileWizard = () => {
    setShowCompileWizard(true);
  };

  const handleStartDocuMerge = () => {
    setShowDocuMerge(true);
  };

  const handleCompileWizardComplete = () => {
    setShowCompileWizard(false);
  };

  const handleDocuMergeComplete = () => {
    setShowDocuMerge(false);
  };

  const prepareCompileData = (): CompileData => {
    // Get cover page data from localStorage
    const coverPageData = localStorage.getItem(`cover-page-data-${projectId}`);
    
    // Convert proposal statuses to completed sections
    const completedSections: CompletedSection[] = Object.entries(proposalStatuses)
      .filter(([_, status]) => status.completed && status.responses)
      .map(([proposalType, status], index) => ({
        proposalType,
        title: proposalType,
        responses: status.responses,
        order: index
      }));

    return {
      projectId,
      projectTitle: proposalConfig?.projectTitle || 'Proposal Package',
      companyName: proposalConfig?.companyName || '',
      coverPageData: coverPageData ? JSON.parse(coverPageData) : null,
      completedSections,
      documentStyle: proposalConfig?.documentStyle || 'professional',
      includeTableOfContents: proposalConfig?.tableOfContents || true
    };
  };

  const prepareDocuMergeData = (): DocuMergeData => {
    let coverPageData = null;
    
    if (proposalConfig.coverPage == true) {
      const possibleKeys = [
        `cover-page-data-${projectId}`,
        `coverPageData-${projectId}`,
        `cover-page-${projectId}`,
        `cover_page_data_${projectId}`,
        'cover-page-data',
        'coverPageData',
        'cover-page',
        'cover-page-data-default-project'
      ];
      
      // console.log('Searching for cover page data with keys:', possibleKeys);
      
      // Check all possible localStorage keys
      for (const key of possibleKeys) {
        const storedData = localStorage.getItem(key);
        // console.log(`Checking localStorage key "${key}":`, storedData);
        
        if (storedData) {
          try {
            const parsedData = JSON.parse(storedData);
            // console.log(`✅ Found valid cover page data with key "${key}":`, parsedData);
            
            // Validate that this is actually cover page data
            if (parsedData && typeof parsedData === 'object') {
              // Check for common cover page fields
              const hasCoverPageFields = 
                'companyName' in parsedData || 
                'projectTitle' in parsedData || 
                'solicitationNumber' in parsedData ||
                'bidderName' in parsedData ||
                'date' in parsedData;
              
              if (hasCoverPageFields) {
                coverPageData = parsedData;
                // console.log('✅ Valid cover page data structure confirmed');
                break;
              } else {
                // console.log(`❌ Data found but doesn't match cover page structure:`, parsedData);
              }
            }
          } catch (error) {
            console.error(`❌ Error parsing data for key "${key}":`, error);
          }
        }
      }
      
      // Also check for data in the current session or component state
    } else {
      const fallbackData = {
        companyName: proposalConfig.companyName || '',
        projectTitle: proposalConfig.projectTitle || 'Proposal Package',
        solicitationNumber: '',
        bidderName: proposalConfig.companyName || '',
        date: new Date().toISOString().split('T')[0],
        tagline: '',
        logoUrl: '',
        coverImageUrl: ''
      };
      
      coverPageData = fallbackData;
    }
    
    // Filter completed sections to only include those from enabled proposal types
    const completedSections: DocuMergeCompletedSection[] = Object.entries(proposalStatuses)
      .filter(([proposalType, status]) => {
        const isCompleted = status.completed && status.responses;
        const isEnabledType = enabledProposalTypes.includes(proposalType);
        const hasValidResponses = isCompleted && Object.values(status.responses).some(response => {
          if (typeof response === 'string') return response.trim() !== '';
          return response != null;
        });
        
        // console.log(`Section ${proposalType}: completed=${isCompleted}, enabled=${isEnabledType}, hasValidResponses=${hasValidResponses}`);
        
        return isCompleted && isEnabledType && hasValidResponses;
      })
      .map(([proposalType, status], index) => ({
        proposalType,
        title: proposalType,
        responses: status.responses,
        order: index
      }));

    const docuMergeData = {
      projectId,
      projectTitle: proposalConfig.projectTitle || 'Proposal Package',
      companyName: proposalConfig.companyName || '',
      coverPageData,
      tocEnabled: proposalConfig.tableOfContents !== false, // Default to true
      completedSections,
      documentStyle: (proposalConfig.documentStyle as 'elegant' | 'professional' | 'standard' | 'basic') || 'professional'
    };

    return docuMergeData;
  };

  const handleViewProposal = (proposalType: string) => {
    setViewingProposal(proposalType);
  };

  // Don't render until initialized to prevent race conditions
  if (!isInitialized) {
    return <WizardLoadingState />;
  }

  if (enabledProposalTypes.length === 0) {
    return <WizardEmptyState />;
  }

  // Show DocuMerge if requested
  if (showDocuMerge) {
    return (
      <Card className="border border-gray-200 shadow-sm">
        <CardContent className="p-6">
          <DocuMerge
            data={prepareDocuMergeData()}
            onBack={() => setShowDocuMerge(false)}
            onComplete={handleDocuMergeComplete}
          />
        </CardContent>
      </Card>
    );
  }

  // Show CompileWizard if requested
  if (showCompileWizard) {
    return (
      <Card className="border border-gray-200 shadow-sm">
        <CardContent className="p-6">
          <CompileWizard
            data={prepareCompileData()}
            onBack={() => setShowCompileWizard(false)}
            onComplete={handleCompileWizardComplete}
          />
        </CardContent>
      </Card>
    );
  }

  // Show read-only proposal view
  if (viewingProposal) {
    return (
      <Card className="border border-gray-200 shadow-sm">
        <CardContent className="p-6">
          <QuestionWizard
            projectId={projectId}
            proposalType={viewingProposal}
            onComplete={() => {}} // No-op for read-only
            onUpdateProgress={() => {}} // No-op for read-only
            onBack={() => setViewingProposal(null)}
            initialResponses={proposalStatuses[viewingProposal]?.responses || {}}
            currentStep={proposalStatuses[viewingProposal]?.currentStep || 0}
            documentStyle={proposalConfig?.documentStyle}
            readOnly={true}
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-gray-200 shadow-sm">
      <WizardHeader 
        completedCount={getCompletedCount()} 
        totalCount={getTotalCount()} 
      />
      
      <CardContent className="p-6">
        {activeProposalType ? (
          <QuestionWizard
            projectId={projectId}
            proposalType={activeProposalType}
            onComplete={(responses) => handleCompleteProposal(activeProposalType, responses)}
            onUpdateProgress={(step, responses) => handleUpdateProgress(activeProposalType, step, responses)}
            onBack={() => setActiveProposalType(null)}
            initialResponses={proposalStatuses[activeProposalType]?.responses || {}}
            currentStep={proposalStatuses[activeProposalType]?.currentStep || 0}
            documentStyle={proposalConfig.documentStyle}
            onStartDocuMerge={handleStartDocuMerge}
          />
        ) : (
          <>
            <ProposalTypePrompts
              enabledProposalTypes={enabledProposalTypes}
              proposalStatuses={proposalStatuses}
              onStartProposal={handleStartProposal}
              onViewProposal={handleViewProposal}
            />
            
            {/* Show DocuMerge Button when sections are completed */}
            {getCompletedCount() > 0 && (
              <CompileWizardButton
                onStartCompile={handleStartDocuMerge}
                isEnabled={getCompletedCount() > 0}
                completedCount={getCompletedCount()}
                totalCount={getTotalCount()}
              />
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default ResponseWizard;
