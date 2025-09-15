
import React, { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, RotateCcw, CheckCircle } from 'lucide-react';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { useProBriefBuilderState } from '@/hooks/useProBriefBuilderState';
import ProjectSelector from './ProjectSelector';
import RPTDRExtractor from './RPTDRExtractor';
import RPTDRDisplay from './RPTDRDisplay';
import ProposalCustomization from './ProposalCustomization';
import ResponseWizard from './ResponseWizard';

const ProBriefBuilder: React.FC = () => {
  const { bidProjects, selectProject } = useBidNavigator();
  const { state, updateState, clearState, hasSavedState, isRestoring } = useProBriefBuilderState();

  // Sync with BidNavigator context when project is selected
  useEffect(() => {
    if (state.selectedProjectId) {
      selectProject(state.selectedProjectId);
    }
  }, [state.selectedProjectId, selectProject]);

  const handleProjectSelect = (projectId: string) => {
    updateState({ selectedProjectId: projectId });
    selectProject(projectId);
  };

  const handleRPTDRExtracted = (data: any) => {
    updateState({ extractedRPTDR: data, isExtracting: false });
  };

  const handleConfigChange = (config: any) => {
    updateState({ proposalConfig: config });
  };

  const handleCoverPageChange = (data: any) => {
    // console.log('Cover page data:', data);
  };

  const handleStyleChange = (style: string) => {
    updateState({
      proposalConfig: {
        ...state.proposalConfig,
        documentStyle: style
      }
    });
    // console.log('Style changed:', style);
  };

  const handleStartFresh = () => {
    clearState();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <FileText className="h-8 w-8 text-[#004aad]" />
            <h1 className="text-4xl font-bold text-[#004aad]">Pro Brief Builder</h1>
          </div>
          <p className="text-gray-600 max-w-2xl text-lg">
            The Pro Brief Builder is a tool that helps you craft a competitive, compliant, and crisp proposal using our TurboTax-style interface.
          </p>
        </div>
        
        {hasSavedState && (
          <Button 
            variant="outline" 
            onClick={handleStartFresh}
            className="flex items-center gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            Start Fresh
          </Button>
        )}
      </div>

      {/* State Restoration Banner */}
      {isRestoring && (
        <Card className="border border-green-200 bg-green-50 mb-6">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-green-800">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">Restoring your previous session...</span>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-6">
        {/* Bid Project Log Section */}
        <Card className="border border-gray-200 shadow-sm">
          <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent">
            <CardTitle className="text-[#004aad] text-xl">Bid Project Log</CardTitle>
            <CardDescription className="text-base">
              Select a bid project to extract proposal requirements and begin building your response.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <ProjectSelector 
              projects={bidProjects}
              selectedProjectId={state.selectedProjectId}
              onSelectProject={handleProjectSelect}
            />
          </CardContent>
        </Card>

        {/* RPTDR Extractor Section */}
        {state.selectedProjectId && (
          <RPTDRExtractor
            projectId={state.selectedProjectId}
            onExtracted={handleRPTDRExtracted}
            isExtracting={state.isExtracting}
            setIsExtracting={(extracting) => updateState({ isExtracting: extracting })}
          />
        )}

        {/* RPTDR Display Section */}
        {state.extractedRPTDR && (
          <RPTDRDisplay data={state.extractedRPTDR} />
        )}

        {/* Proposal Customization Section */}
        {state.extractedRPTDR && state.selectedProjectId && (
          <ProposalCustomization 
            onConfigChange={handleConfigChange}
            onCoverPageChange={handleCoverPageChange}
            onStyleChange={handleStyleChange}
            initialConfig={state.proposalConfig}
            initialActiveTab={state.activeSection}
            initialDocumentStyle={state.documentStyle}
            onActiveTabChange={(tab) => updateState({ activeSection: tab })}
          />
        )}

        {/* Response Wizard Section */}
        {state.proposalConfig && state.selectedProjectId && (
          <ResponseWizard
            projectId={state.selectedProjectId}
            proposalConfig={state.proposalConfig}
            initialWizardState={state.wizardState}
            onWizardStateChange={(wizardState) => updateState({ wizardState })}
          />
        )}
      </div>
    </div>
  );
};

export default ProBriefBuilder;
