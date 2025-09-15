
import React from 'react';
import { ExtractedData } from '../../document-upload/types';
import { getKeyFindings, getNextSteps, getInsightSummary } from '../../document-upload/utils';
import { safeAccess } from '../utils/safeAccess';

interface FallbackDocumentViewProps {
  data: ExtractedData;
  basicInfo: any;
}

const FallbackDocumentView: React.FC<FallbackDocumentViewProps> = ({ data, basicInfo }) => {
  // Helper to render field value with fallbacks
  const getFieldValue = (paths: string[], defaultVal: string = 'Not specified') => {
    for (const path of paths) {
      const value = safeAccess(data, path, null);
      if (value !== null && value !== undefined && value !== '') {
        return Array.isArray(value) ? value.join(', ') : value;
      }
    }
    
    return defaultVal;
  };
  
  // Helper to render simple field-value pairs
  const renderField = (label: string, value: any) => {
    if (value === null || value === undefined || value === '') return null;
    
    return (
      <div className="mb-2">
        <div className="font-medium text-gray-700">{label}:</div>
        <div className="text-gray-800 pl-4">
          {typeof value === 'object' && !Array.isArray(value) ? JSON.stringify(value) : 
           Array.isArray(value) ? value.join(', ') : value}
        </div>
      </div>
    );
  };
  
  // Helper to render list items
  const renderListItems = (items: any[]) => {
    if (!items || items.length === 0) return null;
    
    return (
      <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
        {items.map((item, idx) => (
          <li key={idx} className="text-gray-700">
            {typeof item === 'object' ? JSON.stringify(item) : item}
          </li>
        ))}
      </ul>
    );
  };

  // All 100+ fields with their access paths (multiple possible locations)
  const allFields = [
    { label: "Agency Name", paths: ["basicInfo.agency", "solicitationDetails.agency", "agencyName", "agency"] },
    { label: "Solicitation Number/ID", paths: ["basicInfo.rfpNumber", "solicitationDetails.rfpNumber", "solicitationNumber"] },
    { label: "Solicitation Type", paths: ["solicitationDetails.solicitationType", "basicInfo.type", "solicitationType"] },
    { label: "Contract Type", paths: ["solicitationDetails.contractType", "contractType"] },
    { label: "Solicitation Closing Date", paths: ["importantDates.submissionDeadline", "solicitationDetails.closingDate", "solicitationClosingDate", "basicInfo.deadline", "deadline"] },
    { label: "Contract Start Date", paths: ["solicitationDetails.startDate", "contractStartDate"] },
    { label: "Contract End Date", paths: ["solicitationDetails.endDate", "contractEndDate"] },
    { label: "Award Decision Date", paths: ["solicitationDetails.awardDate", "importantDates.awardDate", "awardDecisionDate"] },
    { label: "Initial Contract Length", paths: ["solicitationDetails.contractLength", "initialContractLength"] },
    { label: "Option Periods", paths: ["solicitationDetails.optionPeriods", "optionPeriods"] },
    { label: "Delivery/Service Location", paths: ["solicitationDetails.location", "deliveryServiceLocation"] },
    { label: "Exact Service Address or Region", paths: ["solicitationDetails.exactLocation", "exactServiceAddressRegion"] },
    { label: "Solicitation Summary or Purpose", paths: ["executiveSummary", "insightSummary", "solicitationOverview.purpose", "solicitationSummary"] },
    { label: "Type of Contracted Work", paths: ["scopeOfWork.workType", "typeOfContractedWork"] },
    { label: "Reason for Solicitation", paths: ["scopeOfWork.reason", "reasonForSolicitation"] },
    { label: "Contract Timeline", paths: ["solicitationOverview.timeline", "contractTimeline"] },
    { label: "Service Location Details", paths: ["solicitationOverview.locationDetails", "serviceLocationDetails"] },
    { label: "Official Contact Name", paths: ["contactInformation.primaryContact", "officialContactName"] },
    { label: "Contact Title & Role", paths: ["contactInformation.contactTitle", "contactTitleRole"] },
    { label: "Contact Email", paths: ["contactInformation.contactEmail"] },
    { label: "Contact Phone", paths: ["contactInformation.contactPhone"] },
    { label: "Vendor Question Submission Process", paths: ["submissionRequirements.questionProcess", "vendorQuestionSubmissionProcess"] },
    { label: "Vendor Question Deadline", paths: ["submissionRequirements.questionDeadline", "vendorQuestionDeadline", "importantDates.questionsDeadline"] },
    { label: "Agency Response Date to Questions", paths: ["submissionRequirements.responseTimeline", "agencyResponseDateToQuestions"] },
    { label: "Submission Method", paths: ["submissionRequirements.method", "submissionMethod"] },
    { label: "Submission Address or Portal Link", paths: ["submissionRequirements.location", "submissionAddressOrPortalLink"] },
    { label: "Electronic Version/Access Link", paths: ["submissionRequirements.electronicLink", "electronicVersionAccessLink"] },
    { label: "Pre-Bid Meeting Required", paths: ["submissionRequirements.preBidRequired", "preBidMeetingRequired"] },
    { label: "Pre-Bid Meeting Date", paths: ["submissionRequirements.preBidDate", "preBidMeetingDate", "importantDates.preBidMeeting"] },
    { label: "Pre-Bid Meeting Location & Requirements", paths: ["submissionRequirements.preBidLocation", "preBidMeetingLocationRequirements"] },
    { label: "FAQs or Historical Q&A", paths: ["submissionRequirements.faqs", "faqsOrHistoricalQA"] },
    { label: "Business Classification", paths: ["bidEligibility.businessClassification", "businessClassification"] },
    { label: "Experience or Past Performance Requirements", paths: ["bidEligibility.experienceRequirements", "experienceOrPastPerformanceRequirements"] },
    { label: "Financial Capability Requirements", paths: ["bidEligibility.financialRequirements", "financialCapabilityRequirements"] },
    { label: "Certification/Licensing Requirements", paths: ["bidEligibility.certificationRequirements", "certificationLicensingRequirements"] },
    { label: "Special Tools/Equipment Required", paths: ["bidEligibility.toolsRequired", "specialToolsEquipmentRequired"] },
    { label: "Additional Eligibility Requirements", paths: ["bidEligibility.additionalRequirements", "additionalEligibilityRequirements"] },
    { label: "Insurance Requirements", paths: ["termsAndConditions.insuranceRequirements", "insuranceRequirements"] },
    { label: "Bonding Requirements", paths: ["termsAndConditions.bondingRequirements", "bondingRequirements"] },
    { label: "Remote vs. In-Person Service Requirements", paths: ["termsAndConditions.serviceLocation", "remoteVsInPersonServiceRequirements"] },
    { label: "Pre-Purchase Requirements", paths: ["termsAndConditions.prePurchaseRequirements", "prePurchaseRequirements"] },
    { label: "Payment Schedule", paths: ["termsAndConditions.paymentSchedule", "paymentSchedule"] },
    { label: "Payment Terms", paths: ["termsAndConditions.paymentTerms", "paymentTerms"] },
    { label: "Deliverables Tied to Payment", paths: ["termsAndConditions.deliverablesPayment", "deliverablesTiedToPayment"] },
    { label: "Invoice Submission Process", paths: ["termsAndConditions.invoiceProcess", "invoiceSubmissionProcess"] },
    { label: "Termination Clauses", paths: ["termsAndConditions.terminationClauses", "terminationClauses"] },
    { label: "Cancellation Policy", paths: ["termsAndConditions.cancellationPolicy", "cancellationPolicy"] },
    { label: "Late Delivery Penalties", paths: ["termsAndConditions.lateDeliveryPenalties", "lateDeliveryPenalties"] },
    { label: "Incentives/Bonuses", paths: ["termsAndConditions.incentives", "incentivesBonuses"] },
    { label: "LPTA or Best Value Selection", paths: ["evaluationCriteria.selectionMethod", "lptaOrBestValueSelection"] },
    { label: "Contract Budget", paths: ["termsAndConditions.budget", "contractBudget"] },
    { label: "Buy American or Similar Provisions", paths: ["termsAndConditions.buyAmerican", "buyAmericanOrSimilarProvisions"] },
    { label: "Upfront Purchase & Reimbursement Rules", paths: ["termsAndConditions.upfrontPurchaseRules", "upfrontPurchaseReimbursementRules"] },
    { label: "Bidder Penalties", paths: ["termsAndConditions.bidderPenalties", "bidderPenalties"] },
    { label: "Dispute Resolution Procedures", paths: ["termsAndConditions.disputeResolution", "disputeResolutionProcedures"] },
    { label: "Bid Bond Amount", paths: ["termsAndConditions.bidBondAmount", "bidBondAmount"] },
    { label: "Performance Bond Requirements", paths: ["termsAndConditions.performanceBond", "performanceBondRequirements"] },
    { label: "Reimbursable Travel Expenses", paths: ["termsAndConditions.travelExpenses", "reimbursableTravelExpenses"] },
    { label: "Reimbursable Materials/Equipment", paths: ["termsAndConditions.materialsReimbursement", "reimbursableMaterialsEquipment"] },
    { label: "Administrative Allowances", paths: ["termsAndConditions.administrativeAllowances", "administrativeAllowances"] },
    { label: "Financial Reporting Requirements", paths: ["termsAndConditions.financialReporting", "financialReportingRequirements"] },
    { label: "Audit Terms", paths: ["termsAndConditions.auditTerms", "auditTerms"] },
    { label: "Accepted Submission Methods", paths: ["submissionRequirements.acceptedMethods", "acceptedSubmissionMethods"] },
    { label: "Accepted File Types", paths: ["submissionRequirements.fileTypes", "acceptedFileTypes"] },
    { label: "Number of Copies Required", paths: ["submissionRequirements.copiesRequired", "numberOfCopiesRequired"] },
    { label: "Page Limits & Formatting Rules", paths: ["submissionRequirements.formatRules", "pageLimitsFormattingRules"] },
    { label: "Multiple Proposals Required", paths: ["submissionRequirements.multipleProposals", "multipleProposalsRequired"] },
    { label: "Proposal Categories or Titles", paths: ["submissionRequirements.proposalCategories", "proposalCategoriesTitles"] },
    { label: "Final Vendor Questions Deadline", paths: ["submissionRequirements.finalQuestionsDeadline", "finalVendorQuestionsDeadline"] },
    { label: "Agency Response Deadline", paths: ["submissionRequirements.agencyResponseDeadline", "agencyResponseDeadline"] },
    { label: "Proposal Submission Deadline", paths: ["importantDates.submissionDeadline", "proposalSubmissionDeadline"] },
    { label: "Evaluation & Award Timeline", paths: ["postSubmission.awardTimeline", "evaluationAwardTimeline"] },
    { label: "Scope of Work", paths: ["scopeOfWork.details", "scopeOfWork"] },
    { label: "Key Objectives & Deliverables", paths: ["scopeOfWork.objectives", "keyObjectivesDeliverables"] },
    { label: "Required Proposal Sections", paths: ["submissionRequirements.proposalSections", "requiredProposalSections"] },
    { label: "Deliverables & Performance Standards", paths: ["scopeOfWork.performanceStandards", "deliverablesPerformanceStandards"] },
    { label: "Other Documentation Required", paths: ["submissionRequirements.otherDocumentation", "otherDocumentationRequired"] },
    { label: "Special Contract Clauses", paths: ["termsAndConditions.specialClauses", "specialContractClauses"] },
    { label: "Labor Requirements", paths: ["termsAndConditions.laborRequirements", "laborRequirements"] },
    { label: "Legal Obligations", paths: ["termsAndConditions.legalObligations", "legalObligations"] },
    { label: "Forms Required", paths: ["submissionRequirements.requiredForms", "formsRequired"] },
    { label: "Required Pages to Complete", paths: ["submissionRequirements.requiredPages", "requiredPagesToComplete"] },
    { label: "Required Pricing Format", paths: ["submissionRequirements.pricingFormat", "requiredPricingFormat"] },
    { label: "Pricing Range", paths: ["submissionRequirements.pricingRange", "pricingRange"] },
    { label: "Allowable vs. Unallowable Costs", paths: ["submissionRequirements.allowableCosts", "allowableVsUnallowableCosts"] },
    { label: "Required Compliance Forms", paths: ["submissionRequirements.complianceForms", "requiredComplianceForms"] },
    { label: "Page Numbers of Required Forms", paths: ["submissionRequirements.formPages", "pageNumbersOfRequiredForms"] },
    { label: "Instructions for Completing Forms", paths: ["submissionRequirements.formInstructions", "instructionsForCompletingForms"] },
    { label: "Certifications Required", paths: ["submissionRequirements.certifications", "certificationsRequired"] },
    { label: "Estimated Award Timeline", paths: ["postSubmission.awardTimeline", "estimatedAwardTimeline"] },
    { label: "Negotiation Process Details", paths: ["postSubmission.negotiationProcess", "negotiationProcessDetails"] },
    { label: "Debriefing Process", paths: ["postSubmission.debriefingProcess", "debriefingProcess"] },
    { label: "Protest Process", paths: ["postSubmission.protestProcess", "protestProcess"] },
    { label: "Protest Deadlines", paths: ["postSubmission.protestDeadlines", "protestDeadlines"] },
    { label: "Termination & Renewal Terms", paths: ["postSubmission.terminationRenewal", "terminationRenewalTerms"] },
    { label: "Invoicing Procedures", paths: ["postSubmission.invoicingProcedures", "invoicingProcedures"] },
    { label: "Confidentiality & Security Requirements", paths: ["postSubmission.confidentialityRequirements", "confidentialitySecurityRequirements"] },
    { label: "Additional Legal/Regulatory Obligations", paths: ["postSubmission.legalObligations", "additionalLegalRegulatoryObligations"] },
    { label: "Other Unique Provisions", paths: ["postSubmission.uniqueProvisions", "otherUniqueProvisions"] },
    { label: "Key Performance Indicators (KPIs)", paths: ["performance.kpis", "keyPerformanceIndicators"] },
    { label: "Expected Service Levels", paths: ["performance.serviceLevels", "expectedServiceLevels"] },
    { label: "Non-Compliance Penalties", paths: ["performance.penalties", "nonCompliancePenalties"] },
    { label: "Reporting Requirements", paths: ["performance.reportingRequirements", "reportingRequirements"] },
    { label: "Maintenance & Support Obligations", paths: ["performance.maintenanceSupport", "maintenanceSupportObligations"] },
    { label: "Incumbent Contractor(s)", paths: ["incumbents.contractors", "incumbentContractors"] },
    { label: "Previous Contract Value", paths: ["incumbents.contractValue", "previousContractValue"] },
    { label: "Past Contractor Performance Ratings", paths: ["incumbents.performanceRatings", "pastContractorPerformanceRatings"] },
    { label: "Reason for Recompete", paths: ["incumbents.recompeteReason", "reasonForRecompete"] },
    { label: "Reference Materials Provided", paths: ["references.materials", "referenceMaterialsProvided"] },
    { label: "Technical Documentation Included", paths: ["references.technicalDocs", "technicalDocumentationIncluded"] },
    { label: "List of Similar Projects", paths: ["references.similarProjects", "listOfSimilarProjects"] }
  ];

  // Get insight summary, key findings, and next steps with fallbacks
  const insightSummary = safeAccess(data, 'insightSummary', '') || 
                         safeAccess(data, 'insights.summary', '') || 
                         safeAccess(data, 'executiveSummary', '') || 
                         getInsightSummary(data) || 
                         '';
  
  const keyFindings = safeAccess<string[]>(data, 'keyFindings', []) || 
                     getKeyFindings(data) || 
                     [];
  
  const nextSteps = safeAccess<string[]>(data, 'nextSteps', []) || 
                   getNextSteps(data) || 
                   [];

  return (
    <div className="document-style-view space-y-6 text-sm md:text-base print:text-sm">
      {/* Content starts directly here - removed redundant header and executive summary heading */}
      <div className="mb-6">
        {insightSummary && (
          <p className="text-gray-700 whitespace-pre-line">{insightSummary}</p>
        )}
      </div>
      
      {/* Main Document Content - All Fields Flat List */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-[#004aad] border-b border-gray-200 pb-2 mb-4">Document Details</h2>
        <div className="ml-4 space-y-4">
          {allFields.map((field, fieldIdx) => {
            // Try to get the value using multiple possible paths
            const value = getFieldValue(field.paths);
            
            // Skip fields with no value
            if (value === 'Not specified') return null;
            
            return (
              <div key={fieldIdx} className="mb-2">
                <div className="font-medium text-gray-700">{field.label}:</div>
                <div className="text-gray-800 pl-4">
                  {value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Key Findings Section */}
      {keyFindings.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-[#004aad] border-b border-gray-200 pb-2 mb-4">Key Findings</h2>
          <div className="ml-4 space-y-2">
            <ul className="list-disc list-inside ml-2">
              {keyFindings.map((finding, idx) => (
                <li key={idx} className="text-gray-700 mb-2">{finding}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
      
      {/* Next Steps Section */}
      {nextSteps.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-[#004aad] border-b border-gray-200 pb-2 mb-4">Next Steps</h2>
          <div className="ml-4 space-y-2">
            <ol className="list-decimal list-inside ml-2">
              {nextSteps.map((step, idx) => (
                <li key={idx} className="text-gray-700 mb-2">{step}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
      
      {/* Print styles */}
      <style>
        {`
          @media print {
            .document-style-view {
              font-size: 11pt;
            }
            
            .document-style-view h1 {
              font-size: 18pt;
              margin-top: 0;
            }
            
            .document-style-view h2 {
              font-size: 14pt;
              margin-top: 14pt;
            }
            
            @page {
              margin: 0.5in;
            }
          }
        `}
      </style>
    </div>
  );
};

export default FallbackDocumentView;
