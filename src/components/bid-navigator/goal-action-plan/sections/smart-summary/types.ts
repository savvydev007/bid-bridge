
import { FullSmartSummaryDocument } from '@/types/smart-summary';

export interface SmartSummaryPanelProps {
  documentId?: string;
  onDataGenerated?: (summaryData: Record<string, any>) => void;
}

export interface FlatSummaryData {
  [key: string]: any;
}

export interface SmartSummaryData {
  summary?: string;
  keyPoints?: string[];
  basicInfo?: {
    title?: string;
    agency?: string;
    rfpNumber?: string;
    deadline?: string;
  };
}
