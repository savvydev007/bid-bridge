
export interface SubmissionFormatItem {
  id: number;
  category: string;
  requirement?: string;
  details: string;
  notes?: string;
  format?: string;
}

export interface StructuredViewProps {
  submissionFormat: SubmissionFormatItem[];
  isLoading?: boolean;
  canEdit?: boolean;
}

export interface TextViewProps {
  submissionFormat: SubmissionFormatItem[];
  isLoading?: boolean;
}

export interface ViewToggleButtonsProps {
  viewMode: 'structured' | 'text';
  setViewMode: (mode: 'structured' | 'text') => void;
}
