
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import LocationPanel from './sections/LocationPanel';
import PreBidSectionPanel from './sections/PreBidSectionPanel';
import SolicitationDetailsSection from './sections/SolicitationDetailsSection';
import { SolicitationDetailsData } from '@/services/solicitation-analyzer/types';

interface SolicitationDetailsProps {
  data: SolicitationDetailsData | null;
  isLoading: boolean;
  onRefresh?: () => void;
}

const SolicitationDetails: React.FC<SolicitationDetailsProps> = ({ data, isLoading, onRefresh }) => {
  const [activeTab, setActiveTab] = useState('basic');
  
  // Define section categories based on the new data structure
  const sections = [
    { id: 'contactCommunication', label: 'Contact', component: SolicitationDetailsSection },
    { id: 'preBidActivities', label: 'Pre-Bid', component: PreBidSectionPanel },
    { id: 'scopePerformanceDeliverables', label: 'Scope', component: SolicitationDetailsSection },
    { id: 'proposalSubmissionInstructions', label: 'Submission', component: SolicitationDetailsSection },
    { id: 'evaluationAwardCriteria', label: 'Evaluation', component: SolicitationDetailsSection },
    { id: 'contractTermsAndLegalClauses', label: 'Contract Terms', component: SolicitationDetailsSection },
    { id: 'locationServiceArea', label: 'Location', component: LocationPanel },
    { id: 'financialPricingInformation', label: 'Financial', component: SolicitationDetailsSection },
    { id: 'bondingAndRiskManagement', label: 'Bonding', component: SolicitationDetailsSection },
    { id: 'disputes', label: 'Disputes', component: SolicitationDetailsSection },
    { id: 'complianceAndReporting', label: 'Compliance', component: SolicitationDetailsSection },
    { id: 'referenceAndHistoricalContext', label: 'Reference', component: SolicitationDetailsSection },
    { id: 'otherInformation', label: 'Other', component: SolicitationDetailsSection },
    // SBIR specific sections
    { id: 'researchObjectivesAndTechnicalFocus', label: 'Research', component: SolicitationDetailsSection },
    { id: 'principalInvestigatorAndTeamRequirements', label: 'Team Reqs', component: SolicitationDetailsSection },
    { id: 'workPlanAndMilestones', label: 'Work Plan', component: SolicitationDetailsSection },
    { id: 'commercializationPlanRequirements', label: 'Commercialization', component: SolicitationDetailsSection },
    { id: 'sbirSpecificCertificationsAndClauses', label: 'SBIR Specific', component: SolicitationDetailsSection },
    { id: 'agencySpecificFormsAndSystems', label: 'Agency Forms', component: SolicitationDetailsSection },
    { id: 'humanSubjectsAnimalUseCompliance', label: 'Human/Animal', component: SolicitationDetailsSection },
    { id: 'technicalAssistanceAndSupportPrograms', label: 'Tech Support', component: SolicitationDetailsSection },
    { id: 'requiredAttachmentsAndSupplementalDocuments', label: 'Attachments', component: SolicitationDetailsSection },
    { id: 'priorAwardsAndSubmissionHistory', label: 'Prior Awards', component: SolicitationDetailsSection },
    { id: 'registrationAndSubmissionSystems', label: 'Registration', component: SolicitationDetailsSection },
    { id: 'budgetConstraintsAndIndirectCostLimits', label: 'Budget', component: SolicitationDetailsSection },
    { id: 'dualUseAndNationalSecurityRelevance', label: 'Security', component: SolicitationDetailsSection },
    { id: 'phaseIIICommercializationExpectations', label: 'Phase III', component: SolicitationDetailsSection },
    { id: 'resubmissionOrRevisionPolicies', label: 'Resubmission', component: SolicitationDetailsSection },
    { id: 'reviewerScoringCriteriaBreakdown', label: 'Scoring', component: SolicitationDetailsSection },
    { id: 'reportingAndPostAwardObligations', label: 'Reporting', component: SolicitationDetailsSection },
  ];
  
  // Filter sections based on whether we have data for them
  const availableSections = sections.filter(section => {
    if (isLoading) return true;
    
    // Include the section if we have data for it
    return data && data[section.id] && Object.keys(data[section.id] || {}).length > 0;
  });
  
  // Create a wrapped onRefresh function that returns a Promise and takes a sectionId
  const handleRefreshSection = async (sectionId: string): Promise<void> => {
    if (onRefresh) {
      onRefresh();
    }
    return Promise.resolve();
  };
  
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64 mb-4" />
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
        <Skeleton className="h-16" />
      </div>
    );
  }

  if (!data) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center py-6">
            <p className="text-gray-600">No solicitation data available.</p>
            <p className="text-gray-500 text-sm mt-1">Click "Analyze Document" to extract details.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 md:grid-cols-6 lg:flex mb-4 overflow-x-auto">
          {availableSections.map(section => (
            <TabsTrigger key={section.id} value={section.id}>
              {section.label}
            </TabsTrigger>
          ))}
        </TabsList>
        
        {availableSections.map(section => {
          const SectionComponent = section.component;
          return (
            <TabsContent key={section.id} value={section.id}>
              <SectionComponent
                sectionData={{ 
                  solicitation: data,
                  sectionType: section.id 
                }}
                isLoading={isLoading}
                canEdit={!!onRefresh}
                onRefreshSection={handleRefreshSection}
              />
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
};

export default SolicitationDetails;
