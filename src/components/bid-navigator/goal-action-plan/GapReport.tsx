import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, FileText, Building2, ScrollText } from 'lucide-react';
import { formatDate } from '@/hooks/account/formatters';
import { BidProject } from '@/contexts/bid-navigator/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { trimAsterisks, markdownToBold } from './utils/textFormatters';
export interface GapReportProps {
  projectData: BidProject | null;
  analyzedData: any;
  generationDate: string;
}
const GapReport: React.FC<GapReportProps> = ({
  projectData,
  analyzedData,
  generationDate
}) => {
  if (!analyzedData) {
    return <Card className="mt-6 border-[#007bff]/20">
        <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent pb-4">
          <CardTitle className="text-[#004aad] flex items-center text-lg">
            <FileText className="h-5 w-5 mr-2" />
            Your Goal Action Plan
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 md:px-6 py-4">
          <div className="text-center p-4">
            <p className="text-gray-500 text-sm">
              No data available. Please analyze a document first.
            </p>
          </div>
        </CardContent>
      </Card>;
  }

  // Extract data from the analyzed RFP
  const basicInfo = analyzedData.basicInformation || {};
  const importantDates = analyzedData.importantDates || {};
  const submissionReqs = analyzedData.submissionRequirements || {};
  const evaluationCriteria = analyzedData.evaluationCriteria || {};

  // Extract fields with fallbacks
  const title = basicInfo.title || "Untitled Project";
  const agency = basicInfo.agency || "Unknown Agency";
  const rfpNumber = basicInfo.solicitationNumber || "Not specified";
  const dueDate = basicInfo.dueDate || importantDates.submissionDeadline || "Not specified";
  const startDate = basicInfo.startDate || "Not specified";
  const contractDuration = basicInfo.contractDuration || "Not specified";
  return <Card className="mt-6 border-[#007bff]/20">
      <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent pb-4">
        <CardTitle className="text-[#004aad] flex items-center text-lg">
          <FileText className="h-5 w-5 mr-2" />
          Your Goal Action Plan
        </CardTitle>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between text-sm text-gray-600 mt-2">
          <div className="flex items-center gap-2 mb-2 md:mb-0">
            <span className="font-semibold">Project:</span>
            <span className="text-zinc-950">{title}</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
            <div className="flex items-center gap-1">
              <Building2 className="h-4 w-4 text-gray-500" />
              <span className="text-zinc-950">{agency}</span>
            </div>
            
            <div className="flex items-center gap-1">
              <CalendarDays className="h-4 w-4 text-gray-500" />
              <span className="text-zinc-950">Generated: {formatDate(generationDate)}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="px-4 md:px-6 py-4">
        <ScrollArea className="h-[410px] pr-4">
          <div className="p-4 bg-[#f8faff] rounded-lg border border-[#e0e9f7] mb-4">
            <h3 className="font-medium text-[#004aad] mb-3">RFP Details</h3>
            <div className="text-sm text-gray-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                <div className="flex flex-col">
                  <span className="font-medium text-red-600">RFP #:</span>
                  <span className="text-zinc-950">{rfpNumber}</span>
                </div>
                
                <div className="flex flex-col">
                  <span className="font-medium text-red-600">Due Date:</span>
                  <span className="text-zinc-950">{dueDate}</span>
                </div>
                
                <div className="flex flex-col">
                  <span className="font-medium text-red-600">Start Date:</span>
                  <span className="text-zinc-950">{startDate}</span>
                </div>
                
                <div className="flex flex-col">
                  <span className="font-medium text-red-600">Contract Duration:</span>
                  <span className="text-zinc-950">{contractDuration}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-[#f8faff] rounded-lg border border-[#e0e9f7] mb-4">
            <h3 className="font-medium text-[#004aad] mb-3">Your Goal Action Plan is your blueprint for bidding success.</h3>
            <div className="text-sm text-gray-700">
              <span className="text-zinc-950 mx-0 text-left py-0 px-0 text-base">Step 1: Review the Solicitation Overview Step 2: Run your Smart Summary for key requirements Step 3: If it’s an SBIR, review the separate SBIR Grant Section.  Everything you need — all in one place, so you can respond faster and smarter.</span>
            </div>
          </div>
          
          {/* {importantDates?.timeline && importantDates.timeline.length > 0 && (
            <div className="p-4 bg-white rounded-lg border border-gray-200 mb-4">
              <h3 className="font-medium text-[#004aad] mb-3">Timeline</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-2 text-left font-medium text-gray-500">Event</th>
                      <th className="py-2 text-left font-medium text-gray-500">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {importantDates.timeline.map((item: any, index: number) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="py-2" dangerouslySetInnerHTML={{ __html: trimAsterisks(item.event) }} />
                        <td className="py-2" dangerouslySetInnerHTML={{ __html: trimAsterisks(item.date) }} />
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
           )}
                     {submissionReqs?.format && submissionReqs.format.length > 0 && (
            <div className="p-4 bg-white rounded-lg border border-gray-200 mb-4">
              <h3 className="font-medium text-[#004aad] mb-3">Submission Requirements</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                {submissionReqs.format.map((item: string, index: number) => (
                  <li key={index} className="text-left" dangerouslySetInnerHTML={{ __html: trimAsterisks(item) }} />
                ))}
              </ul>
            </div>
           )}
                     {evaluationCriteria?.criteria && evaluationCriteria.criteria.length > 0 && (
            <div className="p-4 bg-white rounded-lg border border-gray-200 mb-4">
              <h3 className="font-medium text-[#004aad] mb-3">Evaluation Criteria</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                {evaluationCriteria.criteria.map((item: string, index: number) => (
                  <li key={index} className="text-left" dangerouslySetInnerHTML={{ __html: trimAsterisks(item) }} />
                ))}
              </ul>
            </div>
           )} */}
        </ScrollArea>
        
        <div className="text-center mt-4 text-sm text-gray-500">
          <div className="flex items-center justify-center gap-1">
            <ScrollText className="h-4 w-4" />
            <span className="text-zinc-950">Use the tabs above to navigate through the detailed analysis.</span>
          </div>
        </div>
      </CardContent>
    </Card>;
};
export default GapReport;