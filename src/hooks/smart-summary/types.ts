
import { SmartSummaryData } from '@/types/smart-summary';

export interface SmartSummaryResponse {
  success: boolean;
  jobId?: string;
  status?: 'pending' | 'processing' | 'completed' | 'failed';
  progress?: number;
  error?: string;
  message?: string;
  data?: SmartSummaryData;
  currentCategory?: string;
}

export type FlatSummaryData = Record<string, string>;

