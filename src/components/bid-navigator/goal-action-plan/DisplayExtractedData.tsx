
import React from 'react';
import { CheckCircle2, FileText, AlertTriangle, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface DisplayExtractedDataProps {
  data: any;
  projectTitle?: string;
}

const DisplayExtractedData: React.FC<DisplayExtractedDataProps> = ({ data, projectTitle }) => {
  // Extract the title from different possible locations in the data structure
  const getTitle = () => {
    if (data?.solicitation?.basic?.agencyName?.value) {
      return `${data.solicitation.basic.agencyName.value} Solicitation`;
    }
    if (data?.basicInfo?.title) {
      return data.basicInfo.title;
    }
    if (data?.basicInformation?.title) {
      return data.basicInformation.title;
    }
    return projectTitle || 'Document Analysis';
  };

  // Get the solicitation summary or purpose from the data
  const getSolicitationSummary = () => {
    if (data?.solicitation?.basic?.summary?.value) {
      return data.solicitation.basic.summary.value;
    }
    if (data?.insightSummary) {
      return data.insightSummary;
    }
    if (data?.basicInfo?.summary) {
      return data.basicInfo.summary;
    }
    // If no data is found, show a message encouraging the user to upload documents
    if (!data || Object.keys(data).length === 0) {
      return "Project created successfully. Upload documents to see analysis.";
    }
    // Fallback to a default message if we have data but no specific summary
    return "Document uploaded. Review the solicitation details tab for more information.";
  };

  // Get key findings from the data
  const getKeyFindings = () => {
    if (data?.keyFindings && Array.isArray(data.keyFindings)) {
      return data.keyFindings;
    }
    if (data?.insights?.keyFindings && Array.isArray(data.insights.keyFindings)) {
      return data.insights.keyFindings;
    }
    // Fallback if no key findings are found
    return ["Documents are being processed", "Check back for detailed analysis"];
  };

  // Get next steps from the data
  const getNextSteps = () => {
    if (data?.nextSteps && Array.isArray(data.nextSteps)) {
      return data.nextSteps;
    }
    if (data?.insights?.nextSteps && Array.isArray(data.insights.nextSteps)) {
      return data.insights.nextSteps;
    }
    // Fallback if no next steps are found
    return [
      "Upload project documents",
      "Wait for analysis to complete",
      "Review project requirements when available"
    ];
  };

  // Get basic solicitation information for the document details section
  const getSolicitationDetails = () => {
    const details = [];
    
    if (data?.solicitation?.basic) {
      const basic = data.solicitation.basic;
      
      // Agency Name
      if (basic.agencyName?.value) {
        details.push({
          label: "Agency Name",
          value: basic.agencyName.value
        });
      }
      
      // Solicitation Number
      if (basic.solicitationNumber?.value) {
        details.push({
          label: "Solicitation Number",
          value: basic.solicitationNumber.value
        });
      }
      
      // Solicitation Type
      if (basic.solicitationType?.value) {
        details.push({
          label: "Solicitation Type",
          value: basic.solicitationType.value
        });
      }
      
      // Contract Type
      if (basic.contractType?.value) {
        details.push({
          label: "Contract Type",
          value: basic.contractType.value
        });
      }
      
      // Type of Work
      if (basic.typeOfWork?.value) {
        details.push({
          label: "Type of Work",
          value: basic.typeOfWork.value
        });
      }
      
      // Reason for Solicitation
      if (basic.reasonForSolicitation?.value) {
        details.push({
          label: "Reason for Solicitation",
          value: basic.reasonForSolicitation.value
        });
      }
    }
    
    // Add some timeline details if available
    if (data?.solicitation?.timeline) {
      const timeline = data.solicitation.timeline;
      
      // Submission Deadline
      if (timeline.submissionDeadline?.value) {
        details.push({
          label: "Submission Deadline",
          value: timeline.submissionDeadline.value
        });
      }
      
      // Contract Start Date
      if (timeline.contractStartDate?.value) {
        details.push({
          label: "Contract Start Date",
          value: timeline.contractStartDate.value
        });
      }
      
      // Initial Contract Length
      if (timeline.initialContractLength?.value) {
        details.push({
          label: "Initial Contract Length",
          value: timeline.initialContractLength.value
        });
      }
    }
    
    return details;
  };

  // Get the document title
  const title = getTitle();
  
  // Get the solicitation summary
  const summary = getSolicitationSummary();
  
  // Get key findings
  const keyFindings = getKeyFindings();
  
  // Get next steps
  const nextSteps = getNextSteps();
  
  // Get solicitation details
  const solicitationDetails = getSolicitationDetails();

  // Handle the case where we have no meaningful data
  if (!data || Object.keys(data).length === 0) {
    return (
      <div className="space-y-6">
        <Card className="border-blue-100">
          <CardContent className="p-6">
            <div className="flex items-start space-x-3">
              <FileText className="h-6 w-6 text-blue-500 mt-1" />
              <div>
                <h2 className="text-xl font-bold text-[#004aad]">Document Analysis</h2>
                <p className="mt-2 text-gray-700">Upload your documents and click "Analyze Document" to see a comprehensive analysis of your solicitation.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[70vh]">
      <div className="space-y-6 pr-4">
        <Card className="border-blue-100">
          <CardContent className="p-6">
            <h1 className="text-2xl font-bold text-[#004aad]">{title}</h1>
            <p className="mt-2 text-gray-700">{summary}</p>
          </CardContent>
        </Card>

        {solicitationDetails.length > 0 && (
          <Card className="border-blue-100">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-[#004aad] mb-4">Document Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {solicitationDetails.map((detail, index) => (
                  <div key={index} className="border rounded-lg p-3 bg-blue-50/30">
                    <p className="text-sm font-semibold text-gray-500">{detail.label}</p>
                    <p className="text-base">{detail.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="border-blue-100">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#004aad] mb-4">Key Findings</h2>
            <div className="space-y-2 bg-green-50/30 rounded-lg p-4 border border-green-100">
              {keyFindings.map((finding, index) => (
                <div key={index} className="flex items-start pb-2 border-b border-green-100 last:border-b-0 last:pb-0">
                  <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                  <p className="text-gray-800 text-left">{finding}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-100">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#004aad] mb-4">Next Steps</h2>
            <div className="space-y-2 bg-blue-50/30 rounded-lg p-4 border border-blue-100">
              {nextSteps.map((step, index) => (
                <div key={index} className="flex items-start pb-2 border-b border-blue-100 last:border-b-0 last:pb-0">
                  <ArrowRight className="h-5 w-5 text-[#007bff] mr-2 shrink-0 mt-0.5" />
                  <p className="text-gray-800 text-left">{step}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
};

export default DisplayExtractedData;
