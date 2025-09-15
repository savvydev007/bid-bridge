
// Define the field detail type that represents a field with a value and source
export interface FieldDetail {
  value: string | null;
  source?: string | null;
}

// Define a record type for mapping field names to field details
export type FieldMap = Record<string, FieldDetail>;

// Define the structure for solicitation details data
export interface SolicitationDetailsData {
  // New structure sections
  contactCommunication?: FieldMap;
  preBidActivities?: FieldMap;
  financialPricingInformation?: FieldMap;
  timelineKeyDates?: FieldMap;
  locationServiceArea?: FieldMap;
  evaluationAwardCriteria?: FieldMap;
  otherInformation?: FieldMap;
  scopePerformanceDeliverables?: FieldMap;
  proposalSubmissionInstructions?: FieldMap;
  contractTermsAndLegalClauses?: FieldMap;
  bondingAndRiskManagement?: FieldMap;
  disputes?: FieldMap;
  complianceAndReporting?: FieldMap;
  referenceAndHistoricalContext?: FieldMap;
  researchObjectivesAndTechnicalFocus?: FieldMap;
  principalInvestigatorAndTeamRequirements?: FieldMap;
  workPlanAndMilestones?: FieldMap;
  commercializationPlanRequirements?: FieldMap;
  sbirSpecificCertificationsAndClauses?: FieldMap;
  agencySpecificFormsAndSystems?: FieldMap;
  humanSubjectsAnimalUseCompliance?: FieldMap;
  technicalAssistanceAndSupportPrograms?: FieldMap;
  requiredAttachmentsAndSupplementalDocuments?: FieldMap;
  priorAwardsAndSubmissionHistory?: FieldMap;
  registrationAndSubmissionSystems?: FieldMap;
  budgetConstraintsAndIndirectCostLimits?: FieldMap;
  dualUseAndNationalSecurityRelevance?: FieldMap;
  phaseIIICommercializationExpectations?: FieldMap;
  resubmissionOrRevisionPolicies?: FieldMap;
  reviewerScoringCriteriaBreakdown?: FieldMap;
  reportingAndPostAwardObligations?: FieldMap;
  
  // Old structure sections for backward compatibility
  basic?: {
    [key: string]: FieldDetail;
  };
  timeline?: {
    [key: string]: FieldDetail;
  };
  scope?: {
    [key: string]: FieldDetail;
  };
  submission?: {
    [key: string]: FieldDetail;
  };
  eligibility?: {
    [key: string]: FieldDetail;
  };
  contact?: {
    [key: string]: FieldDetail;
  };
  
  // Support for additional data that might be extracted
  // directly from analyze-rfp edge function
  basicInformation?: any;
  importantDates?: any;
  submissionRequirements?: any;
  evaluationCriteria?: any;
  contactInformation?: any;
  scopeOfWork?: any;
}

// Define the ContactInfo interface needed for contactExtractor.ts
export interface ContactInfo {
  name?: string;
  email?: string;
  phone?: string;
  position?: string;
  agency?: string;
  department?: string;
  address?: string;
  source?: string;
}
