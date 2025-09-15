
export interface SmartSummaryCategory {
  summary: string;
  keywords: string[];
  fields?: Record<string, string>;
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

export interface ProcessCategoryRequest {
  jobId: string;
  projectId: string;
  documentId: string;
  category: string;
  content?: string;
  fieldsToExtract: string[];
}

export interface ProcessCategoryResponse {
  category: string;
  data: SmartSummaryCategory;
  success: boolean;
  error?: string;
}

export interface OpenAIResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  error?: {
    message?: string;
    type?: string;
    code?: string;
  };
}

// Retry configuration
export interface RetryConfig {
  maxAttempts: number;
  initialDelay: number;
  maxDelay: number;
  jitter?: boolean;
}
