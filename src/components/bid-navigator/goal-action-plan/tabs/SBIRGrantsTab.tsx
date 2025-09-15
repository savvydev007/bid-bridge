import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ExtractedData } from '../../document-upload/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { RefreshCw, AlertTriangle, FileText } from 'lucide-react';
import { useSBIRAnalyze } from '@/hooks/use-sbir-analyze';
import { SolicitationDetailsData, FieldDetail } from '@/services/solicitation-analyzer';
import { SectionField } from '../sections/SolicitationDetailsSection';
import { generateGapSectionPDF } from '../utils/gapPdfGenerator';
import { toast } from 'sonner';

interface SBIRGrantsTabProps {
  data: ExtractedData;
  projectId?: string;
  documentId?: string;
}

const SBIRGrantsTab: React.FC<SBIRGrantsTabProps> = ({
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
  } = useSBIRAnalyze({
    projectId,
    documentId
  });

  const handlePrintToPDF = () => {
    if (!solicitationData) {
      toast.error('No SBIR data available to generate PDF');
      return;
    }

    try {
      const pdf = generateGapSectionPDF({
        sectionTitle: 'SBIR Grants Overview',
        data: solicitationData
      });
      const fileName = `SBIR_Grants_${new Date().toISOString().split('T')[0]}.pdf`;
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
            <p className="text-sm text-black mt-2">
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
            <h3 className="text-lg font-medium">Analyzing SBIR Grants</h3>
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
            <p className="text-sm text-black mt-2">{error}</p>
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
            <h2 className="text-lg font-semibold text-[#ffffff]">SBIR Grants Overview</h2>
          </div>
          <div className="flex gap-2 ml-auto">
            <Button
              onClick={handlePrintToPDF}
              variant="outline"
              size="sm"
              className="text-xs text-[#ffffff] border-white hover:bg-blue-700"
              disabled={!solicitationData}
            >
              <FileText className="w-3 h-3 mr-1" />
              Print to PDF
            </Button>
            <Button
              onClick={() => analyzeDocument()}
              variant="outline"
              size="sm"
              className="text-xs text-[#ffffff] border-white hover:bg-blue-700"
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
              <DetailedSBIRGrantsView 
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
const DetailedSBIRGrantsView = ({ 
  solicitationData,
  onRefresh,
  isAnalyzing 
}: { 
  solicitationData: SolicitationDetailsData;
  onRefresh: () => void;
  isAnalyzing: boolean;
}) => {
  // Define categories to display based on the provided structure
  const categories = [
    { key: 'researchObjectivesAndTechnicalFocus', title: "Research Objectives & Technical Focus" },
    { key: 'principalInvestigatorAndTeam', title: "Principal Investigator & Team Requirements" },
    { key: 'workPlanAndMilestones', title: "Work Plan & Milestones" },
    { key: 'commercializationPlan', title: "Commercialization Plan Requirements" },
    { key: 'sbirSpecificCertifications', title: "SBIR-Specific Certifications & Clauses" },
    { key: 'agencySpecificForms', title: "Agency-Specific Forms & Systems" },
    { key: 'humanSubjectsCompliance', title: "Human Subjects / Animal Use Compliance" },
    { key: 'technicalAssistance', title: "Technical Assistance & Support Programs" },
    { key: 'requiredAttachments', title: "Required Attachments & Supplemental Documents" },
    { key: 'priorAwards', title: "Prior Awards & Submission History" },
    { key: 'registrationAndSubmission', title: "Registration & Submission Systems" },
    { key: 'budgetConstraints', title: "Budget Constraints & Indirect Cost Limits" },
    { key: 'dualUseAndSecurity', title: "Dual Use & National Security Relevance" },
    { key: 'phaseIIICommercialization', title: "Phase III Commercialization Expectations" },
    { key: 'resubmissionPolicies', title: "Resubmission or Revision Policies" },
    { key: 'reviewerScoring', title: "Reviewer Scoring Criteria Breakdown" },
    { key: 'reportingAndPostAward', title: "Reporting & Post-Award Obligations" }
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

export default SBIRGrantsTab;
