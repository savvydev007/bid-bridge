
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { FieldDetail } from '@/services/solicitation-analyzer/types';
import { SectionProps } from '../types';
import { Card, CardContent } from '@/components/ui/card';

interface SectionFieldProps {
  label: string;
  field?: FieldDetail | null;
  badge?: boolean;
}

export const SectionField: React.FC<SectionFieldProps> = ({ 
  label, 
  field, 
  badge = false
}) => {
  const renderFieldValue = (field?: FieldDetail | null): React.ReactNode => {
    if (!field || field.value === null) return "Not specified";
    
    if (Array.isArray(field.value)) {
      if (field.value.length === 0) return "Not specified";
      
      if (typeof field.value[0] === 'object' && field.value[0] !== null) {
        return (
          <ul className="list-disc pl-5">
            {(field.value as Record<string, string>[]).map((item, index) => (
              <li key={index}>
                {Object.entries(item).map(([key, value]) => (
                  <span key={key} className="mr-2">
                    {key}: {value}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        );
      }
      
      return (
        <ul className="list-disc pl-5">
          {(field.value as string[]).map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      );
    }
    
    // If it's a string
    return field.value as string;
  };
  
  const source = field?.source;
  const value = renderFieldValue(field);
  
  return (

    <div className="p-4 bg-[#f8faff] rounded-lg border border-[#e0e9f7] mb-0">
      <h3 className="font-medium text-[#004aad] mb-3">{label}</h3>
      <div className="text-sm text-gray-700">
        <span>
          {badge ? (
            <Badge variant="outline" className="font-normal py-0.5 mt-1">
              {value}
            </Badge>
          ) : (
            <div className="text-base text-black">
              {value}
            </div>
          )}
          {source && (
            <p className="text-xs font-semibold text-purple-900">Source: {source}</p>
          )}
        </span>
      </div>
    </div>
  );
};

const SolicitationDetailsSection: React.FC<SectionProps> = ({
  sectionData,
  isLoading,
}) => {
  // Get the section type from props or default to 'details'
  const sectionType = sectionData?.sectionType || 'details';
  
  // Map section type to the appropriate data key from the new structure
  const sectionMap: Record<string, string> = {
    'contact': 'contactCommunication',
    'timeline': 'timelineKeyDates',
    'preBid': 'preBidActivities',
    'financial': 'financialPricingInformation',
    'location': 'locationServiceArea',
    'evaluation': 'evaluationAwardCriteria',
    'scope': 'scopePerformanceDeliverables',
    'submission': 'proposalSubmissionInstructions',
    'contractTerms': 'contractTermsAndLegalClauses',
    'bonding': 'bondingAndRiskManagement',
    'compliance': 'complianceAndReporting',
    'disputes': 'disputes',
    'reference': 'referenceAndHistoricalContext',
    'research': 'researchObjectivesAndTechnicalFocus',
    'investigator': 'principalInvestigatorAndTeamRequirements',
    'workplan': 'workPlanAndMilestones',
    'commercialization': 'commercializationPlanRequirements',
    'sbir': 'sbirSpecificCertificationsAndClauses',
    'agencyForms': 'agencySpecificFormsAndSystems',
    'humanSubjects': 'humanSubjectsAnimalUseCompliance',
    'technicalAssistance': 'technicalAssistanceAndSupportPrograms',
    'attachments': 'requiredAttachmentsAndSupplementalDocuments',
    'priorAwards': 'priorAwardsAndSubmissionHistory',
    'registration': 'registrationAndSubmissionSystems',
    'budget': 'budgetConstraintsAndIndirectCostLimits',
    'dualUse': 'dualUseAndNationalSecurityRelevance',
    'phaseIII': 'phaseIIICommercializationExpectations',
    'resubmission': 'resubmissionOrRevisionPolicies',
    'reviewer': 'reviewerScoringCriteriaBreakdown',
    'reporting': 'reportingAndPostAwardObligations',
    'other': 'otherInformation'
  };

  // Get the appropriate section data using the mapping
  const dataKey = sectionMap[sectionType] || sectionType;
  
  // Try to get data first from the new structure, then from the old structure
  const sectionDetails = sectionData?.solicitation?.[dataKey] || 
                         sectionData?.[dataKey] || 
                         {};

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <p>Loading {getSectionTitle(sectionType)} details...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">{getSectionTitle(sectionType)}</h3>
            
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(sectionDetails).map(([key, field]) => {
              // Format the key into a more readable label
              const label = key
                .replace(/([A-Z])/g, ' $1') // Insert a space before uppercase letters
                .replace(/^./, (str) => str.toUpperCase()) // Capitalize first character
                .trim();
                
              return (
                <SectionField 
                  key={key} 
                  label={label} 
                  field={field as FieldDetail} 
                />
              );
            })}
            
            {Object.keys(sectionDetails).length === 0 && (
              <div className="col-span-2 text-center py-4 text-gray-500">
                No {getSectionTitle(sectionType).toLowerCase()} information available.
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Helper function to get a display-friendly section title
function getSectionTitle(sectionType: string): string {
  const titleMap: Record<string, string> = {
    'contact': 'Contact Information',
    'timeline': 'Timeline & Key Dates',
    'preBid': 'Pre-Bid Activities',
    'financial': 'Financial & Pricing Information',
    'location': 'Location & Service Area',
    'evaluation': 'Evaluation & Award Criteria',
    'scope': 'Scope & Performance Deliverables',
    'submission': 'Proposal Submission Instructions',
    'contractTerms': 'Contract Terms & Legal Clauses',
    'bonding': 'Bonding & Risk Management',
    'compliance': 'Compliance & Reporting',
    'disputes': 'Disputes & Protests',
    'reference': 'Reference & Historical Context',
    'research': 'Research Objectives & Technical Focus',
    'investigator': 'Principal Investigator & Team Requirements',
    'workplan': 'Work Plan & Milestones',
    'commercialization': 'Commercialization Plan Requirements',
    'sbir': 'SBIR Specific Certifications & Clauses',
    'agencyForms': 'Agency Specific Forms & Systems',
    'humanSubjects': 'Human Subjects & Animal Use Compliance',
    'technicalAssistance': 'Technical Assistance & Support Programs',
    'attachments': 'Required Attachments & Supplemental Documents',
    'priorAwards': 'Prior Awards & Submission History',
    'registration': 'Registration & Submission Systems',
    'budget': 'Budget Constraints & Indirect Cost Limits',
    'dualUse': 'Dual Use & National Security Relevance',
    'phaseIII': 'Phase III Commercialization Expectations',
    'resubmission': 'Resubmission & Revision Policies',
    'reviewer': 'Reviewer Scoring Criteria Breakdown',
    'reporting': 'Reporting & Post-Award Obligations',
    'other': 'Other Information',
    'details': 'Solicitation Details'
  };
  
  return titleMap[sectionType] || 'Solicitation Details';
}

export default SolicitationDetailsSection;
