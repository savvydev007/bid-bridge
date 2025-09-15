
import { z } from 'zod';

// Basic team member schema
export const teamMemberSchema = z.object({
  full_name: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  profile_picture_url: z.string().optional(),
  role: z.string().min(1, { message: "Role is required." }),
  company_name: z.string().optional(),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone_number: z.string().optional(),
  linkedin_profile: z.string().url({ message: "Please enter a valid LinkedIn URL." }).optional().or(z.string().length(0)),
  bio: z.string().optional(),
  years_experience: z.string().optional(),
  security_clearance: z.string().optional(),
  assigned_projects: z.array(z.string()).optional(),
  // New fields
  expertise_area: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  performance_rating: z.string().optional(),
  performance_notes: z.string().optional(),
  contractual_eligibility: z.string().optional(),
  travel_willingness: z.string().optional(),
  certifications_licenses: z.string().optional(),
});

// Skills schema
export const skillSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, { message: "Skill name is required." }),
  years_experience: z.string()
});

// Enhanced Certification schema with additional fields
export const certificationSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, { message: "Certification name is required." }),
  type: z.string().optional(),
  certification_id: z.string().optional(),
  issue_date: z.date().optional(),
  expiration_date: z.date().optional(),
  file_url: z.string().optional()
});

// Security clearance schema
export const clearanceSchema = z.object({
  id: z.string().optional(),
  clearance_level: z.string().min(1, { message: "Clearance level is required." }),
  issue_date: z.date().optional(),
  expiration_date: z.date().optional()
});

// Document schema
export const documentSchema = z.object({
  id: z.string().optional(),
  document_type: z.string().min(1, { message: "Document type is required." }),
  document_name: z.string().min(1, { message: "Document name is required." }),
  file_url: z.string().min(1, { message: "File is required." })
});

// Availability schema
export const availabilitySchema = z.object({
  id: z.string().optional(),
  start_date: z.date(),
  end_date: z.date(),
  all_day: z.boolean().default(false)
});

// Full team member form schema
export const teamMemberFormSchema = teamMemberSchema.extend({
  skills: z.array(skillSchema).optional(),
  certifications: z.array(certificationSchema).optional(),
  clearances: z.array(clearanceSchema).optional(),
  documents: z.array(documentSchema).optional(),
  availabilities: z.array(availabilitySchema).optional()
});

// Define the TeamMember type with the required id property and added years_experience
export interface TeamMember {
  id: string;
  full_name: string;
  profile_picture_url?: string;
  role: string;
  company_name?: string;
  email: string;
  phone_number?: string;
  linkedin_profile?: string;
  bio?: string;
  years_experience?: string;
  security_clearance?: string;
  created_at?: string;
  updated_at?: string;
  user_id: string;
  assigned_projects?: string[];
  // New fields
  expertise_area?: string;
  city?: string;
  state?: string;
  performance_rating?: string;
  performance_notes?: string;
  contractual_eligibility?: string;
  travel_willingness?: string;
  certifications_licenses?: string;
}

export type Skill = z.infer<typeof skillSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type Clearance = z.infer<typeof clearanceSchema>;
export type Document = z.infer<typeof documentSchema>;
export type Availability = z.infer<typeof availabilitySchema>;
export type TeamMemberFormValues = z.infer<typeof teamMemberFormSchema>;

// Project and task related types - updated to match database schema
export interface Project {
  id?: string;
  name: string;
  description?: string;
  start_date?: Date;
  end_date?: Date;
  status: 'Not Started' | 'In Progress' | 'Completed' | 'On Hold';
  location?: string;
  title?: string;
  roles?: string;
  duties?: string;
  notes?: string;
  team_members?: TeamMember[];
  user_id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Task {
  id?: string;
  project_id: string;
  name: string;
  description?: string;
  status: 'Not Started' | 'In Progress' | 'Completed' | 'On Hold';
  priority: 'Low' | 'Medium' | 'High';
  due_date?: Date;
  assignees?: TeamMember[];
}

export interface TaskComment {
  id?: string;
  task_id: string;
  user_id: string;
  comment: string;
  created_at?: string;
}

// Constants for dropdowns
export const ROLE_OPTIONS = [
  'Prime',
  'Subcontractor',
  'Consultant',
  'Project Manager',
  'Business Development',
  'Subject Matter Expert',
  'Technical Writer',
  'Administrative Staff',
  'Other'
];

export const CLEARANCE_OPTIONS = [
  'None',
  'Public Trust',
  'Confidential',
  'Secret',
  'Top Secret',
  'TS/SCI'
];

export const EXPERIENCE_OPTIONS = [
  '1-3 years',
  '4-6 years',
  '7-10 years',
  '10+ years'
];

export const DOCUMENT_TYPES = [
  'Resume',
  'Portfolio',
  'Certification',
  'License',
  'Compliance Document',
  'Past Performance',
  'Other'
];

export const TASK_STATUS_OPTIONS = [
  'Not Started',
  'In Progress',
  'Completed',
  'On Hold'
];

export const TASK_PRIORITY_OPTIONS = [
  'Low',
  'Medium',
  'High'
];

// New dropdown options for additional fields
export const PERFORMANCE_RATING_OPTIONS = [
  'Excellent',
  'Good',
  'Fair',
  'Do Not Rehire'
];

export const CONTRACTUAL_ELIGIBILITY_OPTIONS = [
  'W-2',
  '1099',
  'Subcontractor',
  'Other'
];

export const TRAVEL_WILLINGNESS_OPTIONS = [
  'Yes',
  'No',
  'Case-by-case'
];
