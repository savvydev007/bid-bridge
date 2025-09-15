
import React from 'react';
import { TabsContent } from '@/components/ui/tabs';
import GapGenerationCard from '../../goal-action-plan/GapGenerationCard';
import SolicitationAnalyzer from '../../goal-action-plan/SolicitationAnalyzer';
import GapTabs from '../../goal-action-plan/tabs/GapTabs';
import { KnowledgeBankDocument } from '@/contexts/bid-navigator/types';

interface TabContentProps {
  activeTab: string;
  isGenerating: boolean;
  generationProgress: number;
  handleGenerateGAP: () => Promise<void>;
  mainDocument: KnowledgeBankDocument | null;
  analysisAttempted: boolean;
  isGenerated: boolean;
  selectedProject: any;
  clearSelectedProject: () => void;
  analyzedData: any;
}

export const TabContent = ({
  activeTab,
  isGenerating,
  generationProgress,
  handleGenerateGAP,
  mainDocument,
  analysisAttempted,
  isGenerated,
  selectedProject,
  clearSelectedProject,
  analyzedData,
}: TabContentProps) => {
  return (
    <>
      <TabsContent value="gap">
        <GapGenerationCard
          uploadedDocuments={[]}
          isGenerating={isGenerating}
          generationProgress={generationProgress}
          handleGenerateGAP={handleGenerateGAP}
          mainDocument={mainDocument}
          analysisAttempted={analysisAttempted}
          isGenerated={isGenerated}
          selectedProject={selectedProject}
          clearSelectedProject={clearSelectedProject}
          analyzedData={analyzedData}
        />
      </TabsContent>
      
      <TabsContent value="details">
        <SolicitationAnalyzer />
      </TabsContent>
      
      <TabsContent value="full">
        <div className="space-y-6">
          {analyzedData ? (
            <GapTabs
              extractedData={analyzedData}
              isGenerating={isGenerating}
              isAdmin={true}
              isLocked={false}
              mainDocument={mainDocument}
              isMobile={false}
              onRefreshSection={async () => {}}
              activeTab="full"
              onTabChange={() => {}}
            />
          ) : (
            <div className="text-center p-8 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-gray-600">Generate a Goal Action Plan to view the full analysis.</p>
            </div>
          )}
        </div>
      </TabsContent>
    </>
  );
};
