// eslint-disable-next-line import/no-restricted-paths
// Do NOT import from 'bid-navigator-old' or reference 'bid-navigator-old' anywhere in this file.
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { useGoalActionPlan } from './goal-action-plan/useGoalActionPlan';
import GapGenerationCard from './goal-action-plan/GapGenerationCard';
import GapHeader from './goal-action-plan/components/GapHeader';
import BidProjectUsageTracker from './BidProjectUsageTracker';
import { useIsMobile } from '@/hooks/use-mobile';
import GapTabs from './goal-action-plan/tabs/GapTabs';

const GoalActionPlan: React.FC = () => {
  const {
    uploadedDocuments,
    knowledgeBankDocuments,
    selectedProjectId,
    userRole,
    subscriptionLimits,
    bidProjects,
    refreshProjects,
    selectProject,
    deleteProject
  } = useBidNavigator();
  
  const isAdmin = userRole === 'admin';
  const isMobile = useIsMobile();
  const [isLocked, setIsLocked] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [extractedData, setExtractedData] = useState<any>(null);
  
  const {
    isGenerating,
    isGenerated,
    generationProgress,
    handleGenerateGAP,
    handleDownload,
    analyzedData,
    mainDocument,
    analysisAttempted,
    handleRefreshSection,
    setMainDocument,
    selectedBidProject,
    clearSelectedProject
  } = useGoalActionPlan();

  const toggleLock = () => {
    setIsLocked(prev => !prev);
    toast.success(isLocked ? "Your Goal Action Plan unlocked for editing" : "Your Goal Action Plan locked and finalized");
  };
  
  const handleRefreshAnalysis = async () => {
    if (isGenerating) {
      toast.warning("Analysis is already in progress", {
        description: "Please wait for the current analysis to complete"
      });
      return;
    }
    await handleGenerateGAP();
  };

  useEffect(() => {
    if (selectedProjectId) {
      const project = bidProjects.find(p => p.id === selectedProjectId);
      if (project) {
        const projectDocuments = knowledgeBankDocuments.filter(doc => doc.bid_project_id === selectedProjectId);
        const mainDoc = projectDocuments.find(doc => doc.is_main_document === true) || 
                      projectDocuments.find(doc => doc.document_type === 'RFP' || doc.document_type === 'RFQ') || 
                      (projectDocuments.length > 0 ? projectDocuments[0] : null);
        
        if (mainDoc) {
          setMainDocument(mainDoc);
        } else {
          console.warn("[GoalActionPlan] No main document found for project:", project.title);
        }
      }
    }
  }, [selectedProjectId, bidProjects, knowledgeBankDocuments, setMainDocument]);

  useEffect(() => {
    if (analyzedData) {
      setExtractedData(analyzedData);
    } else {
      // console.log("[GoalActionPlan] No analyzedData available to set extractedData");
    }
  }, [analyzedData]);

  if (
    typeof window !== "undefined" && // Avoid server-side logs
    activeTab === "smart-summary"
  ) {
    // console.log("[GoalActionPlan] Rendering SmartSummary with projectId:", selectedProjectId, "documentId:", mainDocument?.id);
  }

  return (
    <Card className="border border-gray-200 shadow-sm">
      <GapHeader 
        isGenerated={isGenerated} 
        isGenerating={isGenerating} 
        isAdmin={isAdmin} 
        isLocked={isLocked} 
        onRefresh={handleRefreshAnalysis} 
        onDownload={handleDownload} 
        onToggleLock={toggleLock} 
      />
      
      <CardContent className="p-6">
        <div className="space-y-6">
          <div className="mb-4">
            <BidProjectUsageTracker 
              subscriptionLimits={subscriptionLimits} 
              bidProjects={bidProjects} 
              selectedProjectId={selectedProjectId} 
              selectProject={selectProject} 
              deleteProject={deleteProject} 
              refreshProjects={refreshProjects} 
            />
          </div>
          
          <GapGenerationCard 
            uploadedDocuments={uploadedDocuments} 
            isGenerating={isGenerating} 
            generationProgress={generationProgress} 
            handleGenerateGAP={handleGenerateGAP} 
            mainDocument={mainDocument} 
            analysisAttempted={analysisAttempted} 
            isGenerated={isGenerated} 
            selectedProject={selectedBidProject} 
            clearSelectedProject={clearSelectedProject} 
            analyzedData={analyzedData} 
          />
          
          <GapTabs
            extractedData={extractedData}
            isGenerating={isGenerating}
            isAdmin={isAdmin}
            isLocked={isLocked}
            mainDocument={mainDocument}
            isMobile={isMobile}
            onRefreshSection={handleRefreshSection}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default GoalActionPlan;
