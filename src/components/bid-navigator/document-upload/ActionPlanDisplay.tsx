import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { LoadingState } from './components/LoadingState';
import { TabContent } from './components/TabContent';

interface ActionPlanDisplayProps {
  projectId: string | null;
  documentId: string | null;
  projectTitle?: string;
}

const ActionPlanDisplay: React.FC<ActionPlanDisplayProps> = ({ 
  projectId, 
  documentId,
  projectTitle = 'Your BID Project'
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [mainDocument, setMainDocument] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [isGenerated, setIsGenerated] = useState(false);
  const [analyzedData, setAnalyzedData] = useState<any>(null);
  const [analysisAttempted, setAnalysisAttempted] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('gap');

  useEffect(() => {
    if (!projectId) return;

    const loadProjectData = async () => {
      setIsLoading(true);
      try {
        const { data: projectData, error: projectError } = await supabase
          .from('bid_projects')
          .select('*')
          .eq('id', projectId)
          .single();
          
        if (projectError) throw projectError;
        setSelectedProject(projectData);
        
        const { data: docData, error: docError } = await supabase
          .from('knowledge_bank_documents')
          .select('*')
          .eq('bid_project_id', projectId)
          .eq('is_main_document', true)
          .maybeSingle();
          
        if (docError) throw docError;
        setMainDocument(docData);
        
        const { data: gapData, error: gapError } = await supabase
          .from('goal_action_plans')
          .select('*')
          .eq('bid_project_id', projectId)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();
          
        if (!gapError && gapData) {
          setIsGenerated(true);
          setAnalyzedData(gapData.generated_data);
        }
        
      } catch (error) {
        console.error('Error loading project data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadProjectData();
  }, [projectId]);
  
  const handleGenerateGAP = async () => {
    if (!projectId || !documentId) {
      return;
    }
    
    setIsGenerating(true);
    setAnalysisAttempted(true);
    setGenerationProgress(0);
    
    try {
      const { data, error } = await supabase.functions.invoke('analyze-rfp', {
        body: { 
          projectId,
          documentId,
          action: 'extract-details'
        }
      });
      
      if (error) throw error;
      
      if (data && data.success) {
        const { error: insertError } = await supabase
          .from('goal_action_plans')
          .insert({
            bid_project_id: projectId,
            document_id: documentId,
            generated_data: data.data,
            status: 'completed'
          });
          
        if (insertError) throw insertError;
        
        setIsGenerated(true);
        setAnalyzedData(data.data);
        setGenerationProgress(100);
        setActiveTab('full');
      } else {
        throw new Error(data?.error || 'Failed to analyze document');
      }
    } catch (error) {
      console.error('Error generating GAP:', error);
      setIsGenerated(false);
    } finally {
      setIsGenerating(false);
    }
  };
  
  const clearSelectedProject = () => {
    setSelectedProject(null);
    setIsGenerated(false);
    setAnalyzedData(null);
  };
  
  if (!projectId) {
    return null;
  }
  
  return (
    <Card className="mt-6 border-[#007bff]/20">
      <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent">
        <CardTitle className="text-[#004aad] text-lg md:text-xl flex items-center">
          <FileText className="h-5 w-5 mr-2" />
          {projectTitle || 'Goal Action Plan'}
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        {isLoading ? (
          <LoadingState />
        ) : (
          <Tabs defaultValue={activeTab} value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full mb-4">
              <TabsTrigger value="gap" className="flex-1">Goal Action Plan</TabsTrigger>
              <TabsTrigger value="details" className="flex-1">Solicitation Details</TabsTrigger>
              <TabsTrigger value="full" className="flex-1">Full Analysis</TabsTrigger>
            </TabsList>
            
            <TabContent 
              activeTab={activeTab}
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
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
};

export default ActionPlanDisplay;
