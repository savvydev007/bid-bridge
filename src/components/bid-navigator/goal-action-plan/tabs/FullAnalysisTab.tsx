import React from 'react';
import { KnowledgeBankDocument } from '@/contexts/bid-navigator/types';
import { GapSection } from '../components/GapSection';
import { GapSectionId } from '../sections/types';
import { 
  Section1SolicitationDetails, Section2SolicitationOverview, Section3ContactDetails,
  Section4ClarificationProcess, Section5BidEligibility, Section6FinancialOverview,
  Section7SubmissionFormat, Section8SubmissionDeadline, Section9Deliverables,
  Section10Pricing, Section11Forms, Section12PostSubmission, Section13ContractTerms,
  Section14PerformanceMetrics, Section15PastIncumbents, Section16Appendices 
} from '../sections';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SmartSectionProps } from '../sections/types/section-props';

interface FullAnalysisTabProps {
  extractedData: any;
  isGenerating: boolean;
  isAdmin: boolean;
  isLocked: boolean;
  mainDocument: KnowledgeBankDocument | null;
  onRefreshSection: (sectionId: string) => Promise<void>;
}

const sections = [
  { id: GapSectionId.SOLICITATION_DETAILS, title: "Solicitation Details", component: Section1SolicitationDetails },
  { id: GapSectionId.SOLICITATION_OVERVIEW, title: "Solicitation Overview", component: Section2SolicitationOverview },
  { id: GapSectionId.CONTACT_DETAILS, title: "Contact Details", component: Section3ContactDetails },
  { id: GapSectionId.CLARIFICATION_PROCESS, title: "Clarification Process", component: Section4ClarificationProcess },
  { id: GapSectionId.BID_ELIGIBILITY, title: "Bid Eligibility", component: Section5BidEligibility },
  { id: GapSectionId.FINANCIAL_OVERVIEW, title: "Financial Overview", component: Section6FinancialOverview },
  { id: GapSectionId.SUBMISSION_FORMAT, title: "Submission Format", component: Section7SubmissionFormat },
  { id: GapSectionId.SUBMISSION_DEADLINE, title: "Submission Deadline", component: Section8SubmissionDeadline },
  { id: GapSectionId.DELIVERABLES, title: "Deliverables", component: Section9Deliverables },
  { id: GapSectionId.PRICING, title: "Pricing", component: Section10Pricing },
  { id: GapSectionId.FORMS, title: "Forms", component: Section11Forms },
  { id: GapSectionId.POST_SUBMISSION, title: "Post Submission", component: Section12PostSubmission },
  { id: GapSectionId.CONTRACT_TERMS, title: "Contract Terms", component: Section13ContractTerms },
  { id: GapSectionId.PERFORMANCE_METRICS, title: "Performance Metrics", component: Section14PerformanceMetrics },
  { id: GapSectionId.PAST_INCUMBENTS, title: "Past Incumbents & Award History", component: Section15PastIncumbents },
  { id: GapSectionId.APPENDICES, title: "Appendices & Reference Materials", component: Section16Appendices }
];

const FullAnalysisTab: React.FC<FullAnalysisTabProps> = ({
  extractedData,
  isGenerating,
  isAdmin,
  isLocked,
  mainDocument,
  onRefreshSection
}) => {
  const hasData = !!extractedData && typeof extractedData === 'object';
  
  if (!hasData) {
    return (
      <div className="text-center p-8 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-gray-600">Generate a Goal Action Plan to view the full document analysis.</p>
        {mainDocument && (
          <Button 
            variant="outline" 
            className="mt-4" 
            onClick={() => onRefreshSection('all')}
            disabled={isGenerating}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Generate Analysis
          </Button>
        )}
      </div>
    );
  }

  const hasValidStructure = hasData && (
    (extractedData.solicitation && typeof extractedData.solicitation === 'object') || 
    (extractedData.basicInformation && typeof extractedData.basicInformation === 'object')
  );

  if (!hasValidStructure) {
    return (
      <div className="space-y-4">
        <Alert variant="destructive" className="bg-amber-50 text-amber-800 border-amber-300">
          <AlertDescription>
            The document analysis data structure is incomplete. Some sections may not display properly.
          </AlertDescription>
        </Alert>
        
        <div className="text-center p-8 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-gray-600 mb-4">The analysis data is not in the expected format. Try regenerating the analysis.</p>
          <Button 
            variant="outline" 
            onClick={() => onRefreshSection('all')} 
            disabled={isGenerating}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Regenerate Analysis
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-8">
      {sections.map((section) => {
        const sectionIdParts = section.id.split('_');
        const numericId = parseInt(sectionIdParts[0], 10);
        const SectionComponent = section.component as React.ComponentType<SmartSectionProps>;
        
        return (
          <div 
            key={section.id} 
            id={`section-${section.id}`} 
            className="scroll-mt-24 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <GapSection
              section={{
                id: numericId,
                title: section.title,
                component: SectionComponent
              }}
              analyzedData={extractedData}
              isGenerating={isGenerating}
              isAdmin={isAdmin}
              isLocked={isLocked}
              mainDocument={mainDocument}
              onRefreshSection={onRefreshSection}
            />
          </div>
        );
      })}
    </div>
  );
};

export default FullAnalysisTab;
