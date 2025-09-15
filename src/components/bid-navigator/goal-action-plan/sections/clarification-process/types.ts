
export interface ClarificationProcessItem {
  id: number;
  process: string;
  details: string;
  deadline: string | null;
}

export interface ViewToggleButtonsProps {
  view?: string;
  setView?: (view: string) => void;
}

export interface TextViewProps {
  clarificationProcess: ClarificationProcessItem[];
}

export interface StructuredViewProps {
  clarificationProcess: ClarificationProcessItem[];
  isLoading?: boolean;
  canEdit?: boolean;
}
