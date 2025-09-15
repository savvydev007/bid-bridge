import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import OverviewContentTab from './OverviewContentTab';
import SolicitationDetailsTab from './SolicitationDetailsTab';
import SolicitationDetailsSection from '../sections/SolicitationDetailsSection';
import { KnowledgeBankDocument } from '@/contexts/bid-navigator/types';
import RPTDRTab from './RPTDRTab';
import SBIRGrantsTab from './SBIRGrantsTab';
interface GapTabsProps {
  extractedData: any;
  isGenerating: boolean;
  isAdmin: boolean;
  isLocked: boolean;
  mainDocument: KnowledgeBankDocument | null;
  isMobile: boolean;
  onRefreshSection: (section: string) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
}
const GapTabs: React.FC<GapTabsProps> = ({
  extractedData,
  isGenerating,
  isAdmin,
  isLocked,
  mainDocument,
  isMobile,
  onRefreshSection,
  activeTab,
  onTabChange
}) => {
  return <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
      <TabsList className="grid grid-cols-3 mb-6">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="solicitation-details">Smart Summary</TabsTrigger>
        <TabsTrigger value="sbir-grants">SBIR Grants</TabsTrigger>
      </TabsList>
      
      <TabsContent value="overview" className="mt-0">
        <div className="flex justify-between items-center mb-4">
          <div className="flex flex-col gap-2 items-start">
            <h3 className="text-lg font-semibold text-red-600">Review the Solicitation Overview thoroughly.</h3>
            <h4 className="text-md font-normal text-gray-800 text-left">
              It contains the core details of the opportunity — including the solicitation type, agency info, and key 
              deadlines — plus the <strong>Required Proposal Types & Detail Requirements</strong>, so you know exactly what 
              formats and documents must be submitted. Don't skip this step — it sets the foundation for a compliant, 
              complete proposal.
            </h4>
          </div>
          {isAdmin && !isLocked && <Button variant="outline" size="sm" onClick={() => onRefreshSection('overview')} disabled={isGenerating} className="text-xs">
              <RefreshCw className="w-3 h-3 mr-1" />
              Refresh Section
            </Button>}
        </div>
        <OverviewContentTab extractedData={extractedData} isMobile={isMobile} />
        <RPTDRTab extractedData={extractedData} isMobile={isMobile} />
      </TabsContent>
      
      <TabsContent value="solicitation-details" className="mt-0">
        <div className="flex justify-between items-center mb-4">
          <div className="flex flex-col gap-2 items-start">
            <h3 className="text-lg font-semibold text-red-600">Read through your Smart Summary carefully.</h3>
            <h4 className="text-md font-normal text-black text-left">
            It highlights the most important parts of the solicitation — including deadlines, requirements, evaluation criteria, 
            and submission details — so you know exactly what you're working with before you begin your response.
            </h4>
          </div>
          {isAdmin && !isLocked && <Button variant="outline" size="sm" onClick={() => onRefreshSection('solicitation-details')} disabled={isGenerating} className="text-xs">
              <RefreshCw className="w-3 h-3 mr-1" />
              Refresh Section
            </Button>}
        </div>
        <SolicitationDetailsTab data={extractedData} projectId={mainDocument?.bid_project_id || null} documentId={mainDocument?.id || null} />
      </TabsContent>

      <TabsContent value="sbir-grants" className="mt-0">
        <div className="flex justify-between items-center mb-4">
          <div className="flex flex-col gap-2 items-start">
            <h3 className="text-lg font-semibold text-red-600">Review SBIR Grant Requirements</h3>
            <h4 className="text-md font-normal text-black text-left">
              This section provides detailed information about SBIR/STTR grant opportunities, including program specifics,
              eligibility criteria, and funding phases. Use this to ensure your proposal meets all SBIR program requirements.
            </h4>
          </div>
          {isAdmin && !isLocked && <Button variant="outline" size="sm" onClick={() => onRefreshSection('sbir-grants')} disabled={isGenerating} className="text-xs">
              <RefreshCw className="w-3 h-3 mr-1" />
              Refresh Section
            </Button>}
        </div>
        <SBIRGrantsTab 
          data={extractedData}
          projectId={mainDocument?.bid_project_id || null}
          documentId={mainDocument?.id || null}
        />
      </TabsContent>
    </Tabs>;
};
export default GapTabs;