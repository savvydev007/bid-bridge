import { z } from 'zod';

// Project Sync schema
export const projectSyncSchema = z.object({
  project_name: z.string().min(1, { message: "Project name is required." }),
  solicitation_id: z.string().optional(),
  issuing_agency: z.string().optional(),
  bid_type: z.string().min(1, { message: "Bid type is required." }),
  location: z.string().optional(),
  submission_deadline: z.date().optional(),
  award_date: z.date().optional(),
  contract_start_date: z.date().optional(),
  contract_end_date: z.date().optional(),
  pre_bid_conference_date: z.date().optional(),
  estimated_value: z.string().optional(),
  awarded_amount: z.string().optional(),
  funding_source: z.string().optional(),
  client_contact_name: z.string().optional(),
  client_contact_email: z.string().email({ message: "Please enter a valid email address." }).optional().or(z.string().length(0)),
  client_contact_phone: z.string().optional(),
  submission_address_portal: z.string().optional(),
  bid_status: z.string().min(1, { message: "Bid status is required." }),
  tags: z.array(z.string()).optional(),
  notes: z.string().optional(),
  assigned_team_members: z.array(z.string()).optional(),
  project_lead: z.string().optional(),
  subcontractors: z.string().optional(),
  // New outcome tracking fields
  outcome: z.enum(['win', 'loss', 'in-review', 'cancelled', 'never-responded']).optional(),
  agency_feedback: z.string().optional(),
  self_evaluation: z.string().optional(),
  debriefing_notes: z.string().optional(),
  debriefing_documents: z.array(z.object({
    id: z.string().optional(),
    file_name: z.string(),
    file_url: z.string(),
    file_size: z.number(),
    file_type: z.string()
  })).optional(),
  documents: z.array(z.object({
    id: z.string().optional(),
    file_name: z.string(),
    file_url: z.string(),
    file_size: z.number(),
    file_type: z.string()
  })).optional()
});

export interface ProjectSync {
  id?: string;
  project_name: string;
  solicitation_id?: string;
  issuing_agency?: string;
  bid_type: string;
  location?: string;
  submission_deadline?: Date;
  award_date?: Date;
  contract_start_date?: Date;
  contract_end_date?: Date;
  pre_bid_conference_date?: Date;
  estimated_value?: string;
  awarded_amount?: string;
  funding_source?: string;
  client_contact_name?: string;
  client_contact_email?: string;
  client_contact_phone?: string;
  submission_address_portal?: string;
  bid_status: string;
  tags?: string[];
  notes?: string;
  user_id?: string;
  created_at?: string;
  updated_at?: string;
  assigned_team_members?: string[];
  project_lead?: string;
  subcontractors?: string;
  // New outcome tracking fields
  outcome?: 'win' | 'loss' | 'in-review' | 'cancelled' | 'never-responded';
  agency_feedback?: string;
  self_evaluation?: string;
  debriefing_notes?: string;
  debriefing_documents?: ProjectSyncDocument[];
  documents?: ProjectSyncDocument[];
}

export interface ProjectSyncDocument {
  id?: string;
  project_sync_id?: string;
  file_name?: string; // Made optional to match database schema
  file_url?: string; // Made optional to match database schema
  file_size?: number; // Made optional to match database schema
  file_type?: string; // Made optional to match database schema
  uploaded_at?: string;
}

export type ProjectSyncFormValues = z.infer<typeof projectSyncSchema>;

// Constants for dropdowns
export const BID_TYPES = [
  'RFP',
  'RFQ', 
  'RFI',
  'SBIR',
  'IDIQ',
  'GSA Schedule',
  'Other'
];

export const BID_STATUS_OPTIONS = [
  'In Progress',
  'Not Started',
  'Submitted'
];

export const FUNDING_SOURCES = [
  'Federal',
  'State',
  'Local',
  'SBIR',
  'Private',
  'Non-Profit',
  'Other'
];

export const PROJECT_TAGS = [
  'Aerospace',
  'Agriculture',
  'Construction',
  'Consulting',
  'Defense',
  'Education',
  'Energy',
  'Engineering',
  'Environmental',
  'Facilities Management',
  'Food Services',
  'Health',
  'IT',
  'Legal',
  'Logistics',
  'Manufacturing',
  'Marketing',
  'Other',
  'Printing',
  'Public Safety',
  'Publishing',
  'Real Estate',
  'Research',
  'Staffing',
  'Telecommunications',
  'Transportation',
  'Utilities'
];

export const OUTCOME_OPTIONS = [
  { value: 'win', label: 'Won', icon: 'Trophy' },
  { value: 'loss', label: 'Loss', icon: 'XCircle' },
  { value: 'in-review', label: 'In Review', icon: 'Clock' },
  { value: 'cancelled', label: 'Cancelled', icon: 'Ban' },
  { value: 'never-responded', label: 'Never Responded', icon: 'HelpCircle' }
];
