
import { AnalyzedRfpData } from '../types';

export const getFallbackData = (): AnalyzedRfpData => {
  return {
    solicitationDetails: {
      title: 'Cloud Infrastructure Services Modernization',
      agency: 'Department of Technology',
      rfpNumber: 'RFP-2023-DOT-0123',
      solicitationType: null,
      contractType: null,
      closingDate: 'August 15, 2023 (2:00 PM EST)',
      startDate: null,
      endDate: null,
      awardDate: null,
      contractLength: '3 years with 2 optional extension years',
      optionPeriods: null,
      location: null,
      exactLocation: null
    },
    basicInfo: {
      title: 'Cloud Infrastructure Services Modernization',
      agency: 'Department of Technology',
      rfpNumber: 'RFP-2023-DOT-0123',
      deadline: 'August 15, 2023 (2:00 PM EST)',
      duration: '3 years with 2 optional extension years'
    },
    tocData: [
      { id: 1, section: '1.0', title: 'Introduction', page: '1', level: 1 },
      { id: 2, section: '2.0', title: 'Background', page: '3', level: 1 },
      { id: 3, section: '3.0', title: 'Scope of Work', page: '8', level: 1 },
      { id: 4, section: '4.0', title: 'Requirements', page: '15', level: 2 },
      { id: 5, section: '5.0', title: 'Submission Guidelines', page: '22', level: 2 },
      { id: 6, section: '6.0', title: 'Evaluation Criteria', page: '28', level: 2 },
      { id: 7, section: '7.0', title: 'Contract Terms', page: '35', level: 2 },
      { id: 8, section: '8.0', title: 'Appendices', page: '42', level: 3 }
    ],
    requirements: [
      { id: 1, title: 'Cloud Infrastructure', description: 'Implement AWS/Azure/GCP solutions with auto-scaling capability', category: 'infrastructure', priority: 'high', type: 'technical', deadline: 'With proposal', requirement: 'Implement cloud solutions with auto-scaling' },
      { id: 2, title: 'Security Compliance', description: 'FISMA, FedRAMP, and NIST 800-53 compliance required', category: 'security', priority: 'high', type: 'compliance', deadline: 'With proposal', requirement: 'Meet FISMA, FedRAMP, NIST compliance' },
      { id: 3, title: 'Disaster Recovery', description: 'RPO < 4 hours, RTO < 8 hours', category: 'infrastructure', priority: 'medium', type: 'technical', deadline: 'With proposal', requirement: 'Provide disaster recovery with specified RPO/RTO' },
      { id: 4, title: 'Performance SLA', description: '99.99% uptime SLA required', category: 'performance', priority: 'medium', type: 'operational', deadline: 'With proposal', requirement: 'Meet 99.99% uptime SLA' }
    ],
    timeline: [
      { id: 1, event: 'RFP Released', date: 'June 1, 2023' },
      { id: 2, event: 'Questions Due', date: 'June 15, 2023' },
      { id: 3, event: 'Answers Posted', date: 'June 22, 2023' },
      { id: 4, event: 'Proposals Due', date: 'July 15, 2023' },
      { id: 5, event: 'Evaluation Period', date: 'July 16-30, 2023' },
      { id: 6, event: 'Vendor Interviews', date: 'August 1-5, 2023' },
      { id: 7, event: 'Award Announcement', date: 'August 15, 2023' },
      { id: 8, event: 'Contract Start', date: 'September 1, 2023' }
    ],
    bidEligibility: [
      { id: 1, requirement: 'Business Size set-aside', details: 'Small Business', category: 'Business Size', eligibility: 'Required' },
      { id: 2, requirement: 'Minimum of 3 federal cloud migration projects', details: 'Required', category: 'Experience', eligibility: 'Required' },
      { id: 3, requirement: 'Company must demonstrate financial stability', details: 'Required', category: 'Financial Requirements', eligibility: 'Required' },
      { id: 4, requirement: 'ISO 9001, ISO 27001 required', details: 'Required', category: 'Certifications', eligibility: 'Required' }
    ],
    submissionFormat: [
      { id: 1, requirement: 'Electronic submission via secure portal required', details: 'Use provided portal link', category: 'Submission Method' },
      { id: 2, requirement: 'PDF files only, 12pt font, 1-inch margins', details: 'No exceptions', category: 'Document Format' },
      { id: 3, requirement: 'Technical and cost proposals must be separate files', details: 'Label clearly', category: 'File Organization' },
      { id: 4, requirement: 'Technical (50 pages), Cost (no limit)', details: 'Page numbers required', category: 'Page Limits' }
    ],
    evaluationCriteria: [
      { id: 1, criterion: 'Technical Approach', weight: '40%', description: 'Methodology and feasibility' },
      { id: 2, criterion: 'Past Performance', weight: '25%', description: 'Relevant experience' },
      { id: 3, criterion: 'Team Qualifications', weight: '20%', description: 'Qualifications of personnel' },
      { id: 4, criterion: 'Cost', weight: '15%', description: 'Overall value' }
    ],
    clarificationProcess: [
      { id: 1, process: 'Questions Deadline', details: 'All questions must be submitted by June 15, 2023', deadline: 'June 15, 2023' },
      { id: 2, process: 'Submission Method', details: 'Questions must be submitted via email to questions@agency.gov', deadline: null },
      { id: 3, process: 'Response Method', details: 'All questions and answers will be posted publicly', deadline: null },
      { id: 4, process: 'Pre-proposal Conference', details: 'June 8, 2023 at 10:00 AM EST', deadline: 'June 8, 2023' }
    ],
    contactDetails: [
      { id: 1, name: 'John Smith', title: 'Contracting Officer', email: 'john.smith@agency.gov', phone: '(202) 555-1234', contactType: 'Primary Contact' },
      { id: 2, name: 'Procurement Office', title: 'Department', email: 'procurement@agency.gov', phone: '(202) 555-5678', contactType: 'Email' },
      { id: 3, name: 'Contracts Division', title: 'Department', email: 'contracts@agency.gov', phone: '(202) 555-9012', contactType: 'Phone' },
      { id: 4, name: 'Procurement Portal', title: 'System', email: 'support@portal.gov', phone: '(800) 555-1212', contactType: 'Submission Portal', details: 'https://procurement.agency.gov/portal' }
    ],
    pricingInfo: [
      { id: 1, category: 'Cost Structure', description: 'Firm Fixed Price', details: 'Fixed price contract structure required' },
      { id: 2, category: 'Labor Categories', description: 'Use provided labor category descriptions', details: 'Follow labor categories in Appendix C' },
      { id: 3, category: 'Indirect Rates', description: 'Must be clearly identified and supported', details: 'Provide full rate breakdowns' },
      { id: 4, category: 'Travel', description: 'Separate line item, not to exceed $50,000', details: 'Include as separate CLIN' }
    ],
    requiredForms: [
      { id: 1, name: 'SF 33', description: 'Solicitation, Offer and Award', location: 'Appendix A', purpose: 'Required form' },
      { id: 2, name: 'Past Performance Reference Form', description: 'At least 3 references required', location: 'Appendix B', purpose: 'Evaluation' },
      { id: 3, name: 'Cost Worksheet Template', description: 'All costs must be broken down as specified', location: 'Appendix C', purpose: 'Pricing' },
      { id: 4, name: 'Security Compliance Checklist', description: 'All items must be addressed', location: 'Appendix D', purpose: 'Compliance' }
    ],
    postSubmission: [
      { id: 1, stage: 'Award Timeline', description: '45 days from submission deadline' },
      { id: 2, stage: 'Debriefings', description: 'Available upon request after award' },
      { id: 3, stage: 'Protest Procedures', description: 'Follow FAR 33.103 guidelines' },
      { id: 4, stage: 'Contract Negotiation', description: 'Expected within 10 days of award notification' }
    ],
    actionItems: [
      { id: 1, task: 'Review RFP requirements', dueDate: 'Immediate', action: 'Complete initial review', description: 'Complete initial review of all requirements', deadline: 'Immediate', assignedTo: 'Proposal Team', status: 'completed', priority: 'high', title: 'Initial Review' },
      { id: 2, task: 'Submit clarification questions', dueDate: 'June 15, 2023', action: 'Submit questions', description: 'Compile and submit all questions about the RFP', deadline: 'June 15, 2023', assignedTo: 'Proposal Manager', status: 'not_started', priority: 'high', title: 'Questions' },
      { id: 3, task: 'Prepare technical approach', dueDate: 'June 30, 2023', action: 'Develop technical solution', description: 'Develop detailed technical solution', deadline: 'June 30, 2023', assignedTo: 'Technical Lead', status: 'not_started', priority: 'medium', title: 'Technical Approach' },
      { id: 4, task: 'Develop cost proposal', dueDate: 'July 8, 2023', action: 'Create pricing model', description: 'Create detailed pricing model', deadline: 'July 8, 2023', assignedTo: 'Finance Team', status: 'not_started', priority: 'medium', title: 'Cost Proposal' },
      { id: 5, task: 'Final review and submission', dueDate: 'July 14, 2023', action: 'Review and submit', description: 'Complete final review and submit proposal', deadline: 'July 14, 2023', assignedTo: 'Proposal Team', status: 'not_started', priority: 'high', title: 'Final Submission' }
    ],
    insightSummary: "This solicitation is for cloud infrastructure services modernization with emphasis on security compliance and high availability.",
    keyFindings: [
      "FedRAMP compliance is a critical requirement",
      "Technical approach is weighted highest in evaluation criteria",
      "Small business set-aside with specific experience requirements"
    ],
    nextSteps: [
      "Identify technical team and begin solution development",
      "Gather past performance references that match requirements",
      "Prepare questions for clarification by the deadline"
    ]
  };
};
