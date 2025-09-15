import React from 'react';
import { ResizablePanelGroup, ResizablePanel } from '@/components/ui/resizable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { markdownToBold } from '../utils/textFormatters';
interface OverviewContentTabProps {
  extractedData: any | null;
  isMobile: boolean;
}
const OverviewContentTab: React.FC<OverviewContentTabProps> = ({
  extractedData,
  isMobile
}) => {
  if (!extractedData) {
    return <div className="text-center p-8 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-red-600">Click the Generate Goal Action Plan Button to view your detailed YGAP analysis.</p>
      </div>;
  }

  // Extract the basic information from the data
  const basicInfo = extractedData.basicInformation || extractedData.basicInfo || {};
  const importantDates = extractedData.importantDates || {};

  // Extract document title with fallbacks
  const documentTitle = basicInfo.title || "Untitled Document";
  const content = <div className="space-y-6">
      {/* Socialization Overview Section */}
      <div className="bg-white rounded-lg overflow-hidden">
        <div className="bg-[#004aad] text-white px-6 py-4">
          <h2 className="text-lg font-medium">Solicitation Overview</h2>
        </div>
        <div className="p-6">
          <p className="text-black text-center mb-6">
            {documentTitle} has been issued by {basicInfo.agency || "the agency"} with responses
            due by {basicInfo.dueDate || importantDates.submissionDeadline || "the deadline"}. 
            Review all sections carefully to ensure full compliance with
            requirements and submission guidelines. Pay close attention to evaluation criteria, required forms, and any
            unique provisions that may impact your response strategy.
          </p>
          
          <h3 className="text-center text-[#004aad] font-medium text-lg mb-6">Solicitation Details</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="border-t py-4">
              <p className="text-gray-500 text-center">Solicitation Closing Date:</p>
              <p className="text-center font-medium">{basicInfo.dueDate || importantDates.submissionDeadline || "Not specified"}</p>
            </div>
            
            <div className="border-t py-4">
              <p className="text-gray-500 text-center">Proposal Submission Deadline:</p>
              <p className="text-center font-medium">{basicInfo.dueDate || importantDates.submissionDeadline || "Not specified"}</p>
            </div>
            
            <div className="border-t py-4">
              <p className="text-gray-500 text-center">Solicitation Number:</p>
              <p className="text-center font-medium">{basicInfo.solicitationNumber || "Not specified"}</p>
            </div>
            
            <div className="border-t py-4">
              <p className="text-gray-500 text-center">Issuing Agency:</p>
              <p className="text-center font-medium">{basicInfo.agency || "Not specified"}</p>
            </div>
            
            <div className="border-t py-4">
              <p className="text-gray-500 text-center">Contract Start Date:</p>
              <p className="text-center font-medium">{basicInfo.startDate || "Not specified"}</p>
            </div>
            
            <div className="border-t py-4">
              <p className="text-gray-500 text-center">Contract Duration:</p>
              <p className="text-center font-medium">{basicInfo.contractDuration || "Not specified"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>;
  if (isMobile) {
    return <div className="space-y-6">{content}</div>;
  }
  return <ResizablePanelGroup direction="horizontal" className="min-h-[600px] rounded-lg border mb-8">
      <ResizablePanel defaultSize={100} minSize={30} className="bg-white overflow-auto">
        {content}
      </ResizablePanel>
    </ResizablePanelGroup>;
};
export default OverviewContentTab;