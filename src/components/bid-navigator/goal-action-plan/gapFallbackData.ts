
import { 
  ProjectInfo, 
  TocItem, 
  RequirementItem, 
  TimelineItem, 
  ActionItem,
  BidEligibilityItem,
  SubmissionFormatItem,
  EvaluationCriteriaItem,
  ClarificationProcessItem, 
  ContactDetailItem,
  PricingInfoItem,
  RequiredFormItem,
  PostSubmissionItem
} from './types';

export const fallbackProjectInfo: ProjectInfo = {
  title: 'Cloud Infrastructure Services',
  agency: 'Department of Technology',
  rfpNumber: 'DOT-2023-CI-001',
  deadline: 'July 25, 2023 (2:00 PM EST)',
  duration: '3 years with 2 optional extensions'
};

export const fallbackTocData: TocItem[] = [
  { id: 1, section: "1.0", title: "Introduction", page: "3", level: 1 },
  { id: 2, section: "2.0", title: "Scope of Work", page: "7", level: 1 },
  { id: 3, section: "3.0", title: "Technical Requirements", page: "12", level: 1 },
  { id: 4, section: "4.0", title: "Submission Guidelines", page: "18", level: 2 },
  { id: 5, section: "5.0", title: "Evaluation Criteria", page: "24", level: 2 },
  { id: 6, section: "6.0", title: "Contract Terms", page: "29", level: 2 },
  { id: 7, section: "7.0", title: "Appendices", page: "35", level: 3 }
];

export const fallbackRequirements: RequirementItem[] = [
  { id: 1, title: "Technical Proposal", description: "Detailed solution addressing all requirements in Section 2.0", requirement: "Submit detailed technical proposal", priority: "high", category: "proposal", deadline: "July 15, 2023", type: "technical" },
  { id: 2, title: "Team Qualifications", description: "CVs and project experience for key personnel", requirement: "Provide team qualifications", priority: "medium", category: "qualifications", deadline: "July 15, 2023", type: "personnel" },
  { id: 3, title: "Financial Proposal", description: "Budget breakdown with labor rates", requirement: "Submit financial proposal", priority: "high", category: "pricing", deadline: "July 20, 2023", type: "financial" },
  { id: 4, title: "Past Performance", description: "3 references for similar projects completed in last 5 years", requirement: "Provide past performance", priority: "medium", category: "qualifications", deadline: "July 10, 2023", type: "experience" },
  { id: 5, title: "Certifications", description: "ISO 9001, Cybersecurity certification", requirement: "Submit required certifications", priority: "low", category: "qualifications", deadline: "July 5, 2023", type: "compliance" },
  { id: 6, title: "Compliance Documents", description: "Signed compliance forms from Appendix A", requirement: "Submit compliance documents", priority: "medium", category: "administrative", deadline: "July 18, 2023", type: "compliance" }
];

export const fallbackTimeline: TimelineItem[] = [
  { id: 1, event: "Pre-Proposal Conference", date: "June 15, 2023" },
  { id: 2, event: "Questions Due", date: "June 25, 2023" },
  { id: 3, event: "Answers Posted", date: "July 1, 2023" },
  { id: 4, event: "Proposal Submission Deadline", date: "July 25, 2023" },
  { id: 5, event: "Evaluation Period", date: "July 26-August 10, 2023" },
  { id: 6, event: "Vendor Interviews", date: "August 15-18, 2023" },
  { id: 7, event: "Award Announcement", date: "August 30, 2023" },
  { id: 8, event: "Contract Start", date: "September 15, 2023" }
];

export const fallbackBidEligibility: BidEligibilityItem[] = [
  { id: 1, requirement: "Small Business (NAICS 541512) or 8(a) certified", details: "Required", category: "Business Size/Type", eligibility: "Required" },
  { id: 2, requirement: "5+ years experience with federal cloud migrations", details: "Required", category: "Experience/Past Performance", eligibility: "Required" },
  { id: 3, requirement: "FedRAMP Authorized or In-Process required", details: "Required", category: "Certifications/Licensing", eligibility: "Required" },
  { id: 4, requirement: "ISO 27001 certification required", details: "Required", category: "Certifications/Licensing", eligibility: "Required" },
  { id: 5, requirement: "Minimum of 3 past performance references with similar scope", details: "Required", category: "Experience/Past Performance", eligibility: "Required" }
];

export const fallbackSubmissionFormat: SubmissionFormatItem[] = [
  { id: 1, requirement: "Electronic submission via SAM.gov only", details: "No other submission methods accepted", category: "Submission Method" },
  { id: 2, requirement: "PDF format, 12-point font, 1-inch margins", details: "No exceptions to formatting requirements", category: "Document Format" },
  { id: 3, requirement: "Technical proposal limited to 30 pages", details: "Excluding appendices and attachments", category: "Page Limits" },
  { id: 4, requirement: "Past performance limited to 10 pages", details: "Including all references and project descriptions", category: "Content Requirements" },
  { id: 5, requirement: "One original and 2 copies of all signed documents", details: "Original must have wet signatures", category: "Document Requirements" }
];

export const fallbackEvaluationCriteria: EvaluationCriteriaItem[] = [
  { id: 1, criterion: "Technical Approach", weight: "40%", description: "Cloud architecture, security, migration methodology" },
  { id: 2, criterion: "Past Performance", weight: "25%", description: "Similar projects, client satisfaction, outcomes" },
  { id: 3, criterion: "Key Personnel", weight: "15%", description: "Experience, certifications, availability" },
  { id: 4, criterion: "Price", weight: "20%", description: "Reasonableness, completeness, best value" }
];

export const fallbackClarificationProcess: ClarificationProcessItem[] = [
  { id: 1, process: "Pre-Bid Meeting", details: "Pre-Proposal Conference: June 15, 2023 (10:00 AM EST)", deadline: "June 15, 2023" },
  { id: 2, process: "Question Deadline", details: "Questions must be submitted by June 25, 2023", deadline: "June 25, 2023" },
  { id: 3, process: "Contact Person", details: "Direct questions to john.smith@tech.gov", deadline: null },
  { id: 4, process: "FAQ Information", details: "Responses will be posted by July 1, 2023", deadline: "July 1, 2023" }
];

export const fallbackContactDetails: ContactDetailItem[] = [
  { id: 1, name: "John Smith", title: "Contracting Officer", email: "john.smith@tech.gov", phone: "(202) 555-1234", contactType: "Primary Contact" },
  { id: 2, name: "Procurement Office", title: "Department", email: "procurement@tech.gov", phone: "(202) 555-5678", contactType: "Email" },
  { id: 3, name: "Contracts Division", title: "Department", email: "contracts@tech.gov", phone: "(202) 555-9012", contactType: "Phone" },
  { id: 4, name: "SAM.gov", title: "System", email: "support@sam.gov", phone: "(866) 606-8220", contactType: "Submission Method" }
];

export const fallbackPricingInfo: PricingInfoItem[] = [
  { id: 1, category: "Cost Structure", description: "Fixed-price contract", details: "Fixed-price with monthly payments" },
  { id: 2, category: "Pricing Format", description: "Include hourly rates for all proposed personnel", details: "Use provided rate card template" },
  { id: 3, category: "Allowable Costs", description: "Travel expenses must be listed separately", details: "Follow Federal Travel Regulations" },
  { id: 4, category: "Pricing Format", description: "Include optional year pricing", details: "Base period plus all option years" }
];

export const fallbackRequiredForms: RequiredFormItem[] = [
  { id: 1, name: "Bidder Information Form", description: "Complete and sign", location: "Page 35", purpose: "Required" },
  { id: 2, name: "Pricing Template", description: "Fill out all required fields", location: "Pages 36-38", purpose: "Required" },
  { id: 3, name: "Representations and Certifications", description: "Sign and date", location: "Pages 39-44", purpose: "Required" },
  { id: 4, name: "Past Performance Reference Form", description: "One form per reference", location: "Page 45", purpose: "Required" },
  { id: 5, name: "Draft Contract Terms", description: "Review and acknowledge", location: "Appendix 1", purpose: "Required" }
];

export const fallbackActionItems: ActionItem[] = [
  { 
    id: 1, 
    title: "Review RFP thoroughly",
    task: "Review all RFP requirements",
    dueDate: "Immediate",
    action: "Review requirements",
    description: "Complete detailed review of all RFP requirements",
    deadline: "Immediate", 
    assignedTo: "Proposal Team", 
    status: "completed", 
    priority: "high" 
  },
  { 
    id: 2, 
    title: "Assign team members to proposal sections",
    task: "Delegate proposal responsibilities",
    dueDate: "3 days after RFP release",
    action: "Delegate responsibilities",
    description: "Delegate responsibilities for each proposal section",
    deadline: "3 days after RFP release", 
    assignedTo: "Proposal Manager", 
    status: "completed", 
    priority: "high" 
  },
  { 
    id: 3, 
    title: "Gather required certifications",
    task: "Collect all certifications",
    dueDate: "1 week after RFP release",
    action: "Collect certifications",
    description: "Collect all necessary certifications and credentials",
    deadline: "1 week after RFP release", 
    assignedTo: "Compliance Team", 
    status: "in_progress", 
    priority: "medium" 
  },
  { 
    id: 4, 
    title: "Draft technical approach",
    task: "Develop technical solution",
    dueDate: "2 weeks before deadline",
    action: "Develop technical solution",
    description: "Develop comprehensive technical solution",
    deadline: "2 weeks before deadline", 
    assignedTo: "Technical Team", 
    status: "in_progress", 
    priority: "high" 
  },
  { 
    id: 5, 
    title: "Compile past performance data",
    task: "Gather past performance information",
    dueDate: "2 weeks before deadline",
    action: "Gather past performance",
    description: "Gather and format all relevant past performance information",
    deadline: "2 weeks before deadline", 
    assignedTo: "BD Team", 
    status: "in_progress", 
    priority: "medium" 
  },
  { 
    id: 6, 
    title: "Prepare budget and pricing",
    task: "Create cost proposal",
    dueDate: "10 days before deadline",
    action: "Create cost proposal",
    description: "Create detailed cost proposal",
    deadline: "10 days before deadline", 
    assignedTo: "Finance Team", 
    status: "not_started", 
    priority: "high" 
  },
  { 
    id: 7, 
    title: "Internal review of draft proposal",
    task: "Review full proposal",
    dueDate: "5 days before deadline",
    action: "Review proposal",
    description: "Complete quality review of all proposal components",
    deadline: "5 days before deadline", 
    assignedTo: "Review Team", 
    status: "not_started", 
    priority: "high" 
  },
  { 
    id: 8, 
    title: "Final proposal assembly",
    task: "Assemble complete proposal",
    dueDate: "2 days before deadline",
    action: "Assemble proposal",
    description: "Compile and format all proposal sections for submission",
    deadline: "2 days before deadline", 
    assignedTo: "Proposal Team", 
    status: "not_started", 
    priority: "high" 
  }
];

export const fallbackPostSubmission: PostSubmissionItem[] = [
  { id: 1, stage: "Contract Award", description: "Expected within 30 days of proposal submission" },
  { id: 2, stage: "Negotiation Process", description: "Top 3 bidders may be invited for in-person negotiations" },
  { id: 3, stage: "Debriefing Period", description: "Available upon written request within 3 days of award notification" },
  { id: 4, stage: "Contract Start", description: "Expected within 45 days of award" },
  { id: 5, stage: "Protest Procedures", description: "Must be filed within 5 days of award notification per FAR 33.103" }
];

export const fallbackDocumentContent = `
Title: Cloud Infrastructure Services
Agency: Department of Technology
RFP Number: DOT-2023-CI-001
Due Date: July 25, 2023 (2:00 PM EST)
Contract Duration: 3 years with 2 optional extensions

ELIGIBILITY REQUIREMENTS:
• Small Business (NAICS 541512) or 8(a) certified
• 5+ years experience with federal cloud migrations
• FedRAMP Authorized or In-Process required
• ISO 27001 certification required
• Minimum of 3 past performance references with similar scope

SUBMISSION FORMAT:
• Electronic submission via SAM.gov only
• PDF format, 12-point font, 1-inch margins
• Technical proposal limited to 30 pages
• Past performance limited to 10 pages
• Pricing proposal as separate file
• One original and 2 copies of all signed documents

REQUIREMENTS:
• Technical Proposal - Detailed solution addressing all requirements in Section 2.0
• Team Qualifications - CVs and project experience for key personnel
• Financial Proposal - Budget breakdown with labor rates
• Past Performance - 3 references for similar projects completed in last 5 years
• Certifications - ISO 9001, Cybersecurity certification
• Compliance Documents - Signed compliance forms from Appendix A

EVALUATION CRITERIA:
• Technical Approach (40%) - Cloud architecture, security, migration methodology
• Past Performance (25%) - Similar projects, client satisfaction, outcomes
• Key Personnel (15%) - Experience, certifications, availability
• Price (20%) - Reasonableness, completeness, best value

Timeline:
• Pre-Proposal Conference: June 15, 2023 (10:00 AM EST)
• Questions Due: June 25, 2023
• Answers Posted: July 1, 2023
• Proposal Submission Deadline: July 25, 2023
• Evaluation Period: July 26-August 10, 2023
• Vendor Interviews: August 15-18, 2023
• Award Announcement: August 30, 2023
• Contract Start: September 15, 2023

CONTACT INFORMATION:
• Primary Contact: John Smith, Contracting Officer
• Email: john.smith@tech.gov
• Phone: (202) 555-1234
• Submit questions via email with subject "DOT-2023-CI-001 Question"

PRICING REQUIREMENTS:
• Fixed-price contract
• Include hourly rates for all proposed personnel
• Travel expenses must be listed separately
• Include optional year pricing

REQUIRED FORMS:
• Attachment A - Bidder Information Form (page 35)
• Attachment B - Pricing Template (page 36-38)
• Attachment C - Representations and Certifications (page 39-44)
• Attachment D - Past Performance Reference Form (page 45)
• Appendix 1 - Draft Contract Terms and Conditions
`;
