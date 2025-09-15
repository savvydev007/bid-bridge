
export interface WizardStep {
  id: string;
  title: string;
  description: string;
  questions?: Question[];
  completed: boolean;
  type?: 'tone-settings' | 'questions';
}

export interface Question {
  id: string;
  label: string;
  placeholder?: string;
  type: 'text' | 'textarea' | 'select' | 'richtext' | 'file';
  options?: { value: string; label: string }[];
  acceptedFileTypes?: string[];
  multiple?: boolean;
}

export interface DocumentData {
  title?: string;
  agency?: string;
  requirements?: string[];
  deadline?: string;
  contactPerson?: string;
  scope?: string;
  evaluationCriteria?: string[];
  sections?: string[]; // Add the missing sections property
}

export type FormResponsesType = Record<string, string>;
