import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ExtractedData } from '../../document-upload/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { RefreshCw, AlertTriangle, FileText } from 'lucide-react';
import { useSolicitionAnalyzer } from '@/hooks/use-solicitation-analyzer';
import { SolicitationDetailsData, FieldDetail } from '@/services/solicitation-analyzer';
import { SectionField } from '../sections/SolicitationDetailsSection';
import { generateGapSectionPDF } from '../utils/gapPdfGenerator';
import { toast } from 'sonner';

interface SolicitationDetailsTabProps {
  data: ExtractedData;
  projectId?: string;
  documentId?: string;
}

const SolicitationDetailsTab: React.FC<SolicitationDetailsTabProps> = ({
  data,
  projectId,
  documentId
}) => {
  // Use the solicitation analyzer hook to fetch detailed data
  const {
    solicitationData,
    isAnalyzing,
    analyzeDocument,
    error,
    progress,
    isLoaded
  } = useSolicitionAnalyzer({
    projectId,
    documentId
  });

  const handlePrintToPDF = () => {
    if (!solicitationData) {
      toast.error('No solicitation data available to generate PDF');
      return;
    }

    try {
      const pdf = generateGapSectionPDF({
        sectionTitle: 'Solicitation Details',
        data: solicitationData
      });
      const fileName = `Solicitation_Details_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
      toast.success('PDF generated successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate PDF. Please try again.');
    }
  };

  // If no solicitation data and no document/project ID, show a message
  if (!solicitationData && (!documentId || !projectId)) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center p-6">
            <AlertTriangle className="mx-auto h-10 w-10 text-amber-500 mb-2" />
            <h3 className="text-lg font-medium">No Solicitation Document Selected</h3>
            <p className="text-sm text-gray-500 mt-2">
              Please upload and select a solicitation document to view detailed information.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // If analyzing or error state
  if (isAnalyzing) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center p-6">
            <RefreshCw className="mx-auto h-10 w-10 text-blue-500 animate-spin mb-2" />
            <h3 className="text-lg font-medium">Analyzing Solicitation Details</h3>
            <p className="text-sm text-gray-500 mt-2">
              This might take a minute. We're extracting detailed information from your document.
            </p>
            {progress > 0 && (
              <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center p-6">
            <AlertTriangle className="mx-auto h-10 w-10 text-red-500 mb-2" />
            <h3 className="text-lg font-medium">Error Analyzing Document</h3>
            <p className="text-sm text-gray-500 mt-2">{error}</p>
            <Button
              onClick={() => analyzeDocument()}
              className="mt-4"
              variant="outline"
            >
              {error ? "Retry Analysis" : "Start Analysis"}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isLoaded && !solicitationData) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center p-6">
            <AlertTriangle className="mx-auto h-10 w-10 text-amber-500 mb-2" />
            <h3 className="text-lg font-medium">Document Analysis Required</h3>
            <p className="text-sm text-gray-500 mt-2 mb-4">
              This is a heavy operation that may take several minutes to complete.
              Please be patient while we analyze your document.
            </p>
            <Button
              onClick={() => analyzeDocument()}
              className="mt-4"
              variant="outline"
            >
              Start Analysis
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="flex justify-between items-center p-3 border-b relative bg-[#004aad]">
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <h2 className="text-lg font-semibold text-[#ffffff]">Smart Summary Overview</h2>
          </div>
          <div className="flex gap-2 ml-auto">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handlePrintToPDF}
              className="flex items-center gap-2 text-[#ffffff] border-white hover:bg-white hover:text-[#004aad]"
            >
              <FileText className="h-4 w-4" />
              Print to PDF
            </Button>
            <Button
              onClick={() => analyzeDocument()}
              variant="outline"
              size="sm"
              className="text-xs text-[#ffffff] border-white hover:bg-white hover:text-[#004aad]"
              disabled={isAnalyzing}
            >
              <RefreshCw className={`w-3 h-3 mr-1 ${isAnalyzing ? 'animate-spin' : ''}`} />
              {isAnalyzing ? 'Analyzing...' : 'Retry Analysis'}
            </Button>
          </div>
        </div>
        <ScrollArea className="h-[600px] rounded-md border p-4">
          <div className="space-y-8">
            {solicitationData ? (
              <DetailedSolicitationView 
                solicitationData={solicitationData} 
                onRefresh={() => analyzeDocument()}
                isAnalyzing={isAnalyzing}
              />
            ) : (
              <div />
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

// Component for detailed solicitation view using the new data format
const DetailedSolicitationView = ({ 
  solicitationData,
  onRefresh,
  isAnalyzing 
}: { 
  solicitationData: SolicitationDetailsData;
  onRefresh: () => void;
  isAnalyzing: boolean;
}) => {
  // Define categories to display based on the provided structure
  console.log("solicitationData:", solicitationData);

  const categories = [
    { key: 'prebidDetails', title: "Prebid Details" },
    { key: 'contractTermsAndLegalClauses', title: "Contract Terms & Legal Clauses" },
    { key: 'disputes', title: "Disputes" },
    { key: 'contractStructureAndSupport', title: "Contract Structure & Post-Award Support Requirements" },
    { key: 'qaProcess', title: "Q&A Process" },
    { key: 'performanceSchedule', title: "Performance Schedule / Contract Period/ Deliverables" },
    { key: 'certificationsAndCompliance', title: "Certifications & Compliance Requirements" },
    { key: 'submissionEligibility', title: "Submission Eligibility / Who Can Bid" },
    { key: 'insuranceAndBonding', title: "Insurance, Bonding, Risk Management & Legal Requirements" },
    { key: 'inspectionAndAcceptance', title: "Inspection and Acceptance" },
    { key: 'pastPerformance', title: "Past Performance & Incumbent Details" },
    { key: 'farDfarsClauses', title: "Referenced FAR/DFARS Clauses" }
  ];

  return (
    <div className="space-y-8">
      {categories.map(category => {
        const categoryData = solicitationData[category.key];

        return (
          <div key={category.key}>
            <h3 className="text-lg font-semibold text-[#004aad] mb-3">{category.title}</h3>
            <div className="flex flex-col gap-4">
              {(() => {
                const entries = Object.entries(categoryData);
                const allNull = entries.every(([_, field]) => {
                  const typedField = field as FieldDetail;
                  return !typedField || (typedField.value === null && typedField.source === null);
                });
                
                if (allNull) {
                  return (
                    <SectionField
                      key="not-mentioned"
                      label=""
                      field={{ value: "Not mentioned", source: null }}
                      badge={false}
                    />
                  );
                }

                return entries.map(([key, field]: [string, FieldDetail]) => {
                  if (!field || field.value === null) return null;

                  const label = key
                    .replace(/([A-Z])/g, ' $1')
                    .replace(/^./, str => str.toUpperCase());

                  return (
                    <SectionField
                      key={key}
                      label={label}
                      field={field}
                      badge={false}
                    />
                  );
                });
              })()}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SolicitationDetailsTab;
