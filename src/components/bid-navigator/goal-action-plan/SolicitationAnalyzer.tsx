
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SolicitationDetails from './SolicitationDetails';
import TimelinePanel from './sections/TimelinePanel';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { SolicitationDetailsData, createEmptySolicitationDetails } from '@/services/solicitation-analyzer';

// Helper function to safely get project data
const getProjectInfo = (project) => {
  return {
    agency: project?.agency || 'Unknown Agency',
    rfp_number: project?.rfp_number || 'Unknown'
  };
};

// Component for analyzing a solicitation document
const SolicitationAnalyzer: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [solicitationData, setSolicitationData] = useState<SolicitationDetailsData | null>(null);
  
  const { 
    selectedProjectId, 
    knowledgeBankDocuments,
    bidProjects
  } = useBidNavigator();

  // Get the main document for the selected project
  const mainDocument = knowledgeBankDocuments.find(doc => 
    doc.bid_project_id === selectedProjectId && 
    (doc.is_main_document || doc.document_type === 'RFP' || doc.document_type === 'RFQ')
  );

  // Find the associated project
  const selectedProject = bidProjects.find(project => project.id === selectedProjectId);
  const projectInfo = getProjectInfo(selectedProject);

  // Function to analyze the document
  const analyzeDocument = async () => {
    if (!mainDocument) {
      toast.error('No main document found');
      return;
    }

    try {
      setIsAnalyzing(true);
      
      // Create empty solicitation data
      const basicData = createEmptySolicitationDetails();
      
      // Add project-specific information
      if (basicData.basic && projectInfo) {
        basicData.basic.agencyName = { value: projectInfo.agency, source: 'project' };
        basicData.basic.solicitationNumber = { value: projectInfo.rfp_number, source: 'project' };
        basicData.basic.solicitationType = { value: mainDocument.document_type || 'RFP', source: 'document' };
      }
      
      setSolicitationData(basicData);
      toast.success('Document analyzed successfully');
    } catch (error) {
      console.error('Error analyzing document:', error);
      toast.error('Failed to analyze document');
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  // Analyze the document when it changes
  useEffect(() => {
    if (mainDocument && !solicitationData) {
      analyzeDocument();
    }
  }, [mainDocument]);

  // If no document is selected, show a message
  if (!mainDocument) {
    return (
      <Card className="border border-gray-200">
        <CardContent className="p-6">
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">Upload a solicitation document to analyze</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg text-[#004aad]">Solicitation Analysis</CardTitle>
      </CardHeader>
      
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-[#004aad]">Document Analysis</h2>
          
          <Button
            variant="outline"
            size="sm"
            onClick={analyzeDocument}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? (
              <RotateCcw className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <RotateCcw className="h-4 w-4 mr-2" />
            )}
            Re-Analyze
          </Button>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-4">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
          </TabsList>
          
          <TabsContent value="details">
            <SolicitationDetails 
              data={solicitationData} 
              isLoading={isAnalyzing}
              onRefresh={analyzeDocument}
            />
          </TabsContent>
          
          <TabsContent value="timeline">
            <TimelinePanel 
              data={solicitationData} 
              isLoading={isAnalyzing}
              onRefresh={analyzeDocument}
            />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default SolicitationAnalyzer;
