import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useBidNavigator } from '@/contexts/bid-navigator';
import DocumentUploadSection from './document-upload/DocumentUploadSection';
import GoalActionPlan from './GoalActionPlan';
const BidNavigator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('upload');
  const {
    selectedProjectId
  } = useBidNavigator();

  // Handler to change tabs
  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  // Function to check if we should automatically navigate to GAP
  React.useEffect(() => {
    // If a project is selected and we're on the upload tab, switch to GAP
    if (selectedProjectId && activeTab === 'upload') {
      setActiveTab('gap');
    }
  }, [selectedProjectId]);
  return <div className="container mx-auto p-4">
      {/* BIDNavigator Header Section */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-[#004aad] mb-4">BIDNavigator</h1>
        <p className="text-lg max-w-4xl mx-auto leading-relaxed text-zinc-950">Turn lengthy RFPs into organized, step-by-step action plans. BIDNavigator breaks down complex solicitations, extracts key requirements, and guides your team from upload to submission — faster and smarter. ****All uploads must be in PDF format.***</p>
      </div>

      <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-4">
        <TabsList className="grid grid-cols-2 w-full">
          <TabsTrigger value="upload" data-tab="upload">Document Upload</TabsTrigger>
          <TabsTrigger value="gap" data-tab="gap">Goal Action Plan (GAP)</TabsTrigger>
        </TabsList>

        <TabsContent value="upload">
          <DocumentUploadSection />
        </TabsContent>
        
        <TabsContent value="gap">
          <GoalActionPlan />
        </TabsContent>
      </Tabs>
    </div>;
};
export default BidNavigator;