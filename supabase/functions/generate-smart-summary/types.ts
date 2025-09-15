
export interface SmartSummaryCategory {
  summary: string;
  keywords: string[];
  fields?: Record<string, string>;
}

export type SmartSummaryData = Record<string, SmartSummaryCategory>;

export interface OpenAIResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
}

// Retry configuration
export interface RetryConfig {
  maxAttempts: number;
  initialDelay: number;
  maxDelay: number;
}

// Configuration for category fields to extract
export const categoryConfig = {
  "Timeline & Key Dates": [
    "Proposal Submission Deadline", 
    "Vendor Question Deadline", 
    "Award Decision Date",
    "Contract Start Date",
    "Contract End Date", 
    "Initial Contract Length",
    "Contract Timeline",
    "Pre-Bid Meeting Date",
    "Agency Response Date",
    "Final Questions Deadline",
    "Agency Response Deadline",
    "Evaluation Timeline",
    "Estimated Award Timeline",
    "Closing Date"
  ],
  "Proposal Submission Instructions": [
    "Submission Method",
    "Accepted Submission Methods",
    "Accepted File Types",
    "Required Proposal Sections",
    "Number of Copies Required",
    "Page Limits & Formatting Rules",
    "Multiple Proposals Required",
    "Proposal Categories or Titles",
    "Required Pages to Complete",
    "Required Pricing Format",
    "Page Numbers of Required Forms",
    "Instructions for Completing Forms",
    "Certifications Required",
    "Required Compliance Forms"
  ],
  "Contact & Communication": [
    "Official Contact Name",
    "Contact Title & Role",
    "Vendor Question Submission Process",
    "Submission Address or Portal Link",
    "Electronic Version/Access Link",
    "FAQs or Historical Q&A",
    "Where to Send Vendor Questions",
    "Notices for the Bidder/Responder"
  ],
  "Scope, Performance & Deliverables": [
    "Scope of Work",
    "Key Objectives & Deliverables",
    "Deliverables & Performance Standards",
    "Key Performance Indicators (KPIs)",
    "Expected Service Levels",
    "Non-Compliance Penalties",
    "Maintenance & Support Obligations",
    "Proposal Types"
  ],
  "Eligibility & Qualification Requirements": [
    "Business Classification",
    "Experience Requirements",
    "Certifications Required",
    "Financial Capability Requirements",
    "Special Tools/Equipment Required",
    "Additional Eligibility Requirements",
    "Insurance Requirements",
    "Bonding Requirements"
  ],
  "Financial & Pricing Information": [
    "Contract Budget",
    "Payment Schedule",
    "Payment Terms",
    "Deliverables Tied to Payment",
    "Invoice Submission Process",
    "Invoicing Procedures",
    "Reimbursable Travel Expenses",
    "Reimbursable Materials/Equipment",
    "Administrative Allowances",
    "Pricing Range",
    "Allowable vs. Unallowable Costs",
    "Upfront Purchase & Reimbursement Rules"
  ],
  "Evaluation & Award Criteria": [
    "LPTA or Best Value Selection",
    "Negotiation Process Details",
    "Debriefing Process",
    "Key Factors for Awarding",
    "Estimated Award Timeline",
    "How to Protest",
    "Protest Deadlines",
    "Protest Expectations"
  ],
  "Pre-Bid Activities": [
    "Pre-Bid Meeting Required",
    "Pre-Bid Meeting Location & Requirements",
    "Meeting Date & Location",
    "Pre-Bid Details"
  ],
  "Location & Service Area": [
    "Delivery/Service Location",
    "Exact Service Address or Region",
    "Service Location Details",
    "Remote vs. In-Person Service Requirements"
  ],
  "Contract Terms & Legal Clauses": [
    "Termination Clauses",
    "Cancellation Policy",
    "Termination & Renewal Terms",
    "Dispute Resolution Procedures",
    "Special Contract Clauses",
    "Legal Obligations",
    "Confidentiality & Security Requirements",
    "Additional Legal/Regulatory Obligations",
    "Other Unique Provisions"
  ],
  "Bonding & Risk Management": [
    "Bid Bond Amount",
    "Performance Bond Requirements",
    "Bidder Penalties",
    "Late Delivery Penalties",
    "Incentives/Bonuses"
  ],
  "Compliance & Reporting": [
    "Financial Reporting Requirements",
    "Audit Terms",
    "Reporting Requirements"
  ],
  "Disputes": [
    "How to Protest",
    "Protest Deadlines",
    "Protest Expectations"
  ],
  "Reference & Historical Context": [
    "Incumbent Contractor",
    "Previous Contract Value",
    "Past Contractor Performance Ratings",
    "Reference Materials Provided",
    "Technical Documentation Included",
    "List of Similar Projects"
  ],
  "Other Information": [
    "Additional Important Details",
    "Additional Submission Requirements",
    "Other Solicitation Details",
    "Required Business Forms",
    "Forms from Solicitation That Must Be Completed"
  ]
} as const;

export interface APIError extends Error {
  status?: number;
  code?: string;
}
