
/**
 * Types for the Goal Action Plan feature
 */

// Add SolicitationDetails interface that was missing
export interface SolicitationDetails {
  title: string | null;
  agency: string | null;
  rfpNumber: string | null;
  solicitationType: string | null;
  contractType: string | null;
  closingDate: string | null;
  startDate: string | null;
  endDate: string | null;
  awardDate: string | null;
  contractLength: string | null;
  optionPeriods: string | null;
  location: string | null;
  exactLocation: string | null;
}

// Section Component Props interface
export interface SectionProps {
  sectionData: any;
  isLoading: boolean;
  canEdit: boolean;
  mainDocument?: any;
  onPopulateSection?: () => Promise<void>;
  onRefreshSection?: (sectionId: string) => Promise<void>;
}

// Gap Section Props interface
export interface GapSectionProps {
  sectionData: any;
  isLoading: boolean;
  canEdit: boolean;
  mainDocument?: any;
  onPopulateSection?: () => Promise<void>;
  onRefreshSection?: (sectionId: string) => Promise<void>;
}

// Structured data models
export interface AnalyzedRfpData {
  basicInfo: ProjectInfo;
  tocData: TocItem[];
  requirements: RequirementItem[];
  timeline: TimelineItem[];
  bidEligibility: BidEligibilityItem[];
  submissionFormat: SubmissionFormatItem[];
  evaluationCriteria: EvaluationCriteriaItem[];
  clarificationProcess: ClarificationProcessItem[];
  contactDetails: ContactDetailItem[];
  pricingInfo: PricingInfoItem[];
  requiredForms: RequiredFormItem[];
  postSubmission: PostSubmissionItem[];
  actionItems: ActionItem[];
  content?: string;
  documentName?: string;
  solicitationDetails?: SolicitationDetails;
  // Add the three missing fields
  insightSummary?: string;
  keyFindings?: string[];
  nextSteps?: string[];
}

// Navigation tabs for the GAP feature
export type GapTab = 'overview' | 'requirements' | 'timeline' | 'toc' | 'action-plan' | 'contact-submission' | 'post-submission';

// Additional types for components
export interface ProjectInfo {
  title: string;
  agency: string;
  rfpNumber: string;
  deadline: string;
  duration?: string;
  content?: string;
  type?: string;
  solicitationType?: string | null;
  contractType?: string | null;
  summary?: string;
  typeOfWork?: string;
}

export interface TocItem {
  id: number;
  section: string;
  title: string;
  page: string;
  level: number;
}

export interface RequirementItem {
  id: number;
  category: string;
  requirement: string;
  description?: string;
  details?: string;
  priority?: string;
  status?: string;
  deadline?: string;
  title?: string;
  type?: string;
}

export interface TimelineItem {
  id: number;
  event: string;
  date: string;
  description?: string;
  status?: string;
  importance?: 'high' | 'medium' | 'low';
}

export interface ActionItem {
  id: number;
  task: string;
  dueDate: string;
  assignedTo?: string;
  status: string;
  priority: 'high' | 'medium' | 'low';
  notes?: string;
  description?: string;
  title?: string;
  deadline?: string;
  responsible?: string;
  action?: string;
}

export interface BidEligibilityItem {
  id: number;
  category: string;
  requirement: string;
  details: string;
  status?: string;
  eligibility?: string;
}

export interface SubmissionFormatItem {
  id: number;
  category: string;
  requirement?: string;
  details: string;
  notes?: string;
  format?: string;
}

export interface EvaluationCriteriaItem {
  id: number;
  criterion: string;
  weight?: string;
  description: string;
  details?: string;
  criteria?: string;
}

export interface ClarificationProcessItem {
  id: number;
  process: string;
  details: string;
  deadline: string | null;
}

export interface ContactDetailItem {
  id: number;
  name: string;
  title: string;
  email: string;
  phone: string;
  department?: string;
  details?: string;
  contactType?: string;
}

export interface PricingInfoItem {
  id: number;
  category: string;
  description: string;
  requirement?: string;
  notes?: string;
  details?: string;
}

export interface RequiredFormItem {
  id: number;
  name: string;
  description: string;
  deadline?: string;
  url?: string;
  notes?: string;
  location?: string;
  purpose?: string;
}

export interface PostSubmissionItem {
  id: number;
  stage: string;
  description: string;
  timeline?: string;
  details?: string;
  phase?: string;
}
