
export interface SmartSummaryCategory {
  summary: string;
  keywords: string[];
  fields?: Record<string, string>; // Fields are now optional
}

export type SmartSummaryData = Record<string, SmartSummaryCategory>;

export interface SmartSummaryJobStatus {
  id: string;
  document_id: string;
  project_id?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  categories?: Record<string, 'pending' | 'processing' | 'completed' | 'failed'>;
  started_at: string;
  updated_at: string;
  error?: string;
  result?: SmartSummaryData;
}

export interface SmartSummaryProps {
  documentId?: string;
  mainDocument?: any;
  data?: Record<string, string>;
  onRefresh?: () => void;
}

// Define a combined document type that includes all required fields
export type FullSmartSummaryDocument = {
  id: string;
  user_id: string;
  bid_project_id: string | null;
  file_name: string;
  file_type: string;
  file_size: number;
  file_url: string;
  document_type: string; // Made required to match KnowledgeBankDocument
  document_label?: string | null;
  is_main_document?: boolean;
  created_at: string;
  updated_at: string;
  // Fields from UploadedDocument
  file?: File;
  name?: string;
  type?: string;
  size?: number;
  userId?: string;
  projectId?: string;
  url?: string;
  keywords?: string[] | null;
};

export interface SmartSectionProps {
  sectionData?: SmartSummaryCategory;
  data?: Record<string, any>;
  mainDocument?: FullSmartSummaryDocument | null;
  isLoading?: boolean;
  onRefreshCategory?: (category: string) => void;
}
