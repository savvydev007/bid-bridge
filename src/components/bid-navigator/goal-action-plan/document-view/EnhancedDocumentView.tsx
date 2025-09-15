
import React from 'react';
import { ExtractedData } from '../../document-upload/types';
import { safeAccess } from '../utils/safeAccess';

interface EnhancedDocumentViewProps {
  data: ExtractedData;
}

const EnhancedDocumentView: React.FC<EnhancedDocumentViewProps> = ({ data }) => {
  // Handler for displaying data with proper formatting
  const renderValue = (value: any): React.ReactNode => {
    if (value === null || value === undefined) {
      return <span className="text-gray-400 italic">Not specified</span>;
    }
    
    if (Array.isArray(value)) {
      return (
        <ul className="list-disc list-inside ml-2 mt-1">
          {value.map((item, index) => (
            <li key={index} className="my-1">
              {typeof item === 'object' ? JSON.stringify(item) : item}
            </li>
          ))}
        </ul>
      );
    }
    
    if (typeof value === 'object') {
      return JSON.stringify(value);
    }
    
    return value;
  };
  
  // Main section renderer
  const renderSection = (title: string, fields: {label: string, key: string}[]) => {
    const hasData = fields.some(field => {
      const value = safeAccess(data, field.key, null);
      return value !== null && value !== undefined;
    });
    
    if (!hasData) return null;
    
    return (
      <div className="mb-8">
        <h2 className="text-xl font-bold text-[#004aad] border-b border-gray-200 pb-2 mb-3">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map(field => {
            const value = safeAccess(data, field.key, null);
            if (value === null || value === undefined) return null;
            
            return (
              <div key={field.key} className="mb-2">
                <h4 className="font-semibold text-gray-700">{field.label}</h4>
                <div className="text-gray-600 mt-1">{renderValue(value)}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Define all the sections and their fields
  const basicInfoFields = [
    { label: "Agency Name", key: "basicInformation.agency" },
    { label: "Solicitation Number/ID", key: "basicInformation.solicitationNumber" },
    { label: "Solicitation Type", key: "basicInformation.type" },
    { label: "Contract Type", key: "basicInformation.contractType" },
    { label: "Solicitation Title", key: "basicInformation.title" },
    { label: "Solicitation Closing Date", key: "importantDates.submissionDeadline" },
    { label: "Contract Start Date", key: "basicInformation.startDate" },
    { label: "Contract End Date", key: "basicInformation.endDate" },
    { label: "Award Decision Date", key: "basicInformation.awardDate" },
    { label: "Initial Contract Length", key: "basicInformation.contractDuration" },
    { label: "Option Periods", key: "basicInformation.optionPeriods" },
    { label: "Delivery/Service Location", key: "basicInformation.location" },
    { label: "Exact Service Address or Region", key: "basicInformation.exactLocation" }
  ];
  
  const overviewFields = [
    { label: "Solicitation Summary", key: "scopeOfWork.summary" },
    { label: "Type of Contracted Work", key: "scopeOfWork.workType" },
    { label: "Reason for Solicitation", key: "scopeOfWork.reason" },
    { label: "Contract Timeline", key: "importantDates.timeline" },
    { label: "Service Location Details", key: "basicInformation.locationDetails" }
  ];

  const contactFields = [
    { label: "Official Contact Name", key: "contactInformation.primaryContact" },
    { label: "Contact Title & Role", key: "contactInformation.contactTitle" },
    { label: "Contact Email", key: "contactInformation.contactEmail" },
    { label: "Contact Phone", key: "contactInformation.contactPhone" },
    { label: "Vendor Question Submission Process", key: "submissionRequirements.questionProcess" },
    { label: "Vendor Question Deadline", key: "submissionRequirements.questionDeadline" },
    { label: "Agency Response Date to Questions", key: "submissionRequirements.responseTimeline" }
  ];

  const submissionFields = [
    { label: "Submission Method", key: "submissionRequirements.method" },
    { label: "Submission Address or Portal Link", key: "submissionRequirements.location" },
    { label: "Electronic Version/Access Link", key: "submissionRequirements.electronicLink" },
    { label: "Pre-Bid Meeting Required", key: "submissionRequirements.preBidRequired" },
    { label: "Pre-Bid Meeting Date", key: "submissionRequirements.preBidDate" },
    { label: "Pre-Bid Meeting Location", key: "submissionRequirements.preBidLocation" },
    { label: "FAQs or Historical Q&A", key: "submissionRequirements.faqs" },
    { label: "Accepted Submission Methods", key: "submissionRequirements.acceptedMethods" },
    { label: "Accepted File Types", key: "submissionRequirements.fileTypes" },
    { label: "Number of Copies Required", key: "submissionRequirements.copiesRequired" },
    { label: "Page Limits & Formatting Rules", key: "submissionRequirements.formatRules" },
    { label: "Proposal Submission Deadline", key: "importantDates.submissionDeadline" }
  ];

  const eligibilityFields = [
    { label: "Business Classification", key: "bidEligibility.businessClassification" },
    { label: "Experience or Past Performance Requirements", key: "bidEligibility.experienceRequirements" },
    { label: "Financial Capability Requirements", key: "bidEligibility.financialRequirements" },
    { label: "Certification/Licensing Requirements", key: "bidEligibility.certificationRequirements" },
    { label: "Special Tools/Equipment Required", key: "bidEligibility.toolsRequired" },
    { label: "Additional Eligibility Requirements", key: "bidEligibility.additionalRequirements" }
  ];

  const financialFields = [
    { label: "Insurance Requirements", key: "termsAndConditions.insuranceRequirements" },
    { label: "Bonding Requirements", key: "termsAndConditions.bondingRequirements" },
    { label: "Remote vs. In-Person Service Requirements", key: "termsAndConditions.serviceLocation" },
    { label: "Pre-Purchase Requirements", key: "termsAndConditions.prePurchaseRequirements" },
    { label: "Payment Schedule", key: "termsAndConditions.paymentSchedule" },
    { label: "Payment Terms", key: "termsAndConditions.paymentTerms" },
    { label: "Deliverables Tied to Payment", key: "termsAndConditions.deliverablesPayment" },
    { label: "Invoice Submission Process", key: "termsAndConditions.invoiceProcess" },
    { label: "Contract Budget", key: "termsAndConditions.budget" },
    { label: "Bid Bond Amount", key: "termsAndConditions.bidBondAmount" },
    { label: "Performance Bond Requirements", key: "termsAndConditions.performanceBond" },
    { label: "Reimbursable Travel Expenses", key: "termsAndConditions.travelExpenses" },
    { label: "Reimbursable Materials/Equipment", key: "termsAndConditions.materialsReimbursement" }
  ];

  const contractFields = [
    { label: "Termination Clauses", key: "termsAndConditions.terminationClauses" },
    { label: "Cancellation Policy", key: "termsAndConditions.cancellationPolicy" },
    { label: "Late Delivery Penalties", key: "termsAndConditions.lateDeliveryPenalties" },
    { label: "Incentives/Bonuses", key: "termsAndConditions.incentives" },
    { label: "LPTA or Best Value Selection", key: "evaluationCriteria.selectionMethod" },
    { label: "Buy American or Similar Provisions", key: "termsAndConditions.buyAmerican" },
    { label: "Dispute Resolution Procedures", key: "termsAndConditions.disputeResolution" },
    { label: "Special Contract Clauses", key: "termsAndConditions.specialClauses" },
    { label: "Labor Requirements", key: "termsAndConditions.laborRequirements" },
    { label: "Legal Obligations", key: "termsAndConditions.legalObligations" }
  ];

  const deliverableFields = [
    { label: "Scope of Work", key: "scopeOfWork.details" },
    { label: "Key Objectives & Deliverables", key: "scopeOfWork.objectives" },
    { label: "Required Proposal Sections", key: "submissionRequirements.proposalSections" },
    { label: "Deliverables & Performance Standards", key: "scopeOfWork.performanceStandards" },
    { label: "Other Documentation Required", key: "submissionRequirements.otherDocumentation" }
  ];

  const formsFields = [
    { label: "Forms Required", key: "submissionRequirements.requiredForms" },
    { label: "Required Pages to Complete", key: "submissionRequirements.requiredPages" },
    { label: "Required Pricing Format", key: "submissionRequirements.pricingFormat" },
    { label: "Pricing Range", key: "submissionRequirements.pricingRange" },
    { label: "Allowable vs. Unallowable Costs", key: "submissionRequirements.allowableCosts" },
    { label: "Required Compliance Forms", key: "submissionRequirements.complianceForms" },
    { label: "Page Numbers of Required Forms", key: "submissionRequirements.formPages" },
    { label: "Instructions for Completing Forms", key: "submissionRequirements.formInstructions" },
    { label: "Certifications Required", key: "submissionRequirements.certifications" }
  ];

  const postSubmissionFields = [
    { label: "Estimated Award Timeline", key: "postSubmission.awardTimeline" },
    { label: "Negotiation Process Details", key: "postSubmission.negotiationProcess" },
    { label: "Debriefing Process", key: "postSubmission.debriefingProcess" },
    { label: "Protest Process", key: "postSubmission.protestProcess" },
    { label: "Protest Deadlines", key: "postSubmission.protestDeadlines" },
    { label: "Termination & Renewal Terms", key: "postSubmission.terminationRenewal" },
    { label: "Invoicing Procedures", key: "postSubmission.invoicingProcedures" },
    { label: "Confidentiality & Security Requirements", key: "postSubmission.confidentialityRequirements" },
    { label: "Additional Legal/Regulatory Obligations", key: "postSubmission.legalObligations" },
    { label: "Other Unique Provisions", key: "postSubmission.uniqueProvisions" }
  ];

  const performanceFields = [
    { label: "Key Performance Indicators (KPIs)", key: "performance.kpis" },
    { label: "Expected Service Levels", key: "performance.serviceLevels" },
    { label: "Non-Compliance Penalties", key: "performance.penalties" },
    { label: "Reporting Requirements", key: "performance.reportingRequirements" },
    { label: "Maintenance & Support Obligations", key: "performance.maintenanceSupport" }
  ];

  const pastPerformanceFields = [
    { label: "Incumbent Contractor(s)", key: "incumbents.contractors" },
    { label: "Previous Contract Value", key: "incumbents.contractValue" },
    { label: "Past Contractor Performance Ratings", key: "incumbents.performanceRatings" },
    { label: "Reason for Recompete", key: "incumbents.recompeteReason" }
  ];

  const referencesFields = [
    { label: "Reference Materials Provided", key: "references.materials" },
    { label: "Technical Documentation Included", key: "references.technicalDocs" },
    { label: "List of Similar Projects", key: "references.similarProjects" }
  ];
  
  // Extract key findings and next steps
  const keyFindings = safeAccess<string[]>(data, 'keyFindings', []);
  const nextSteps = safeAccess<string[]>(data, 'nextSteps', []);
  
  // Handle when document structure exists but in a different format
  const documentStructure = data.documentStructure;
  if (documentStructure && typeof documentStructure === 'object' && !Array.isArray(documentStructure)) {
    // This is when we have a document structure from the edge function
    return (
      <div className="solicitation-document">
        {/* Basic information section */}
        {renderSection("1. Solicitation Information", basicInfoFields)}
        
        {/* Overview section */}
        {renderSection("2. Solicitation Overview", overviewFields)}
        
        {/* Contact information */}
        {renderSection("3. Contact Details", contactFields)}
        
        {/* Submission requirements */}
        {renderSection("4. Submission Requirements", submissionFields)}
        
        {/* Eligibility requirements */}
        {renderSection("5. Eligibility Requirements", eligibilityFields)}
        
        {/* Financial information */}
        {renderSection("6. Financial Information", financialFields)}
        
        {/* Contract terms */}
        {renderSection("7. Contract Terms", contractFields)}
        
        {/* Deliverables */}
        {renderSection("8. Deliverables & Requirements", deliverableFields)}
        
        {/* Forms */}
        {renderSection("9. Required Forms & Documentation", formsFields)}
        
        {/* Post-submission process */}
        {renderSection("10. Post-Submission Process", postSubmissionFields)}
        
        {/* Performance metrics */}
        {renderSection("11. Performance Metrics", performanceFields)}
        
        {/* Past performance */}
        {renderSection("12. Past Performance Information", pastPerformanceFields)}
        
        {/* Reference materials */}
        {renderSection("13. Reference Materials", referencesFields)}
        
        {/* Key Findings */}
        {keyFindings.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-[#004aad] border-b border-gray-200 pb-2 mb-3">14. Key Findings</h2>
            <ul className="list-disc list-inside ml-2 space-y-2">
              {keyFindings.map((finding, index) => (
                <li key={index} className="text-gray-700">{finding}</li>
              ))}
            </ul>
          </div>
        )}
        
        {/* Next Steps */}
        {nextSteps.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-[#004aad] border-b border-gray-200 pb-2 mb-3">15. Recommended Next Steps</h2>
            <ol className="list-decimal list-inside ml-2 space-y-2">
              {nextSteps.map((step, index) => (
                <li key={index} className="text-gray-700">{step}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    );
  }
  
  return (
    <div className="document-style-view">
      <p className="text-gray-500 italic mb-4">Document structure not available in expected format. Using fallback view.</p>
      <pre className="text-xs text-gray-600 p-4 bg-gray-50 rounded-md border border-gray-200 overflow-auto">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
};

export default EnhancedDocumentView;
