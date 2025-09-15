
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';
import { KnowledgeBankDocument, BidProject } from '@/contexts/bid-navigator/types';
import { generationSteps } from './gapGenerationSteps';
import { DataUnavailableSection } from './DataUnavailableSection';
import BidProjectToAnalyze from './BidProjectToAnalyze';
import GapReport from './GapReport';
import { GenerationProgress } from './components/GenerationProgress';
import { StatusMessage } from './components/StatusMessage';

interface GapGenerationCardProps {
  uploadedDocuments: any[];
  isGenerating: boolean;
  generationProgress: number;
  handleGenerateGAP: () => Promise<void>;
  mainDocument: KnowledgeBankDocument | null;
  analysisAttempted: boolean;
  isGenerated: boolean;
  selectedProject: BidProject | null;
  clearSelectedProject: () => void;
  analyzedData: any;
}

const GapGenerationCard: React.FC<GapGenerationCardProps> = ({
  uploadedDocuments,
  isGenerating,
  generationProgress,
  handleGenerateGAP,
  mainDocument,
  analysisAttempted,
  isGenerated,
  selectedProject,
  clearSelectedProject,
  analyzedData
}) => {
  const stepIndex = Math.min(
    Math.floor(generationProgress / 10),
    generationSteps.length - 1
  );
  const currentStep = generationSteps[stepIndex];
  
  return (
    <Card className="border-[#007bff]/20">
      <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent pb-4">
        <CardTitle className="text-[#004aad] flex items-center text-lg">
          <FileText className="h-5 w-5 mr-2" />
          Goal Action Plan Generation
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <BidProjectToAnalyze
          project={selectedProject}
          isLoading={false}
          onClear={clearSelectedProject}
          onGenerate={handleGenerateGAP}
          isGenerating={isGenerating}
        />
        
        {isGenerating && (
          <GenerationProgress 
            generationProgress={generationProgress}
            currentStep={currentStep}
          />
        )}
        
        {!isGenerating && analysisAttempted && !isGenerated && (
          <StatusMessage
            type="error"
            title="Analysis could not be completed"
            description="Please check if you've selected a valid document and try again, or check the logs for more information."
          />
        )}
        
        {!isGenerating && isGenerated && (
          <StatusMessage
            type="success"
            title="Goal Action Plan generated successfully"
            description="Explore the report below to view your Goal Action Plan."
          />
        )}
        
        {!selectedProject && mainDocument && !isGenerating && !isGenerated && (
          <DataUnavailableSection mainDocument={mainDocument} />
        )}
      </CardContent>
      
      {isGenerated && analyzedData && (
        <GapReport 
          projectData={selectedProject} 
          analyzedData={analyzedData}
          generationDate={new Date().toISOString()} 
        />
      )}
    </Card>
  );
};

export default GapGenerationCard;
