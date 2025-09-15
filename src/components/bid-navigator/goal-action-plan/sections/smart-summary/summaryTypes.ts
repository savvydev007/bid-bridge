
export interface FlatSummaryField {
  [key: string]: string;
}

export interface FlatSummaryCategory {
  summary: string;
  keywords: string[];
  fields?: FlatSummaryField;
}

export interface FlatSummaryData {
  [category: string]: FlatSummaryCategory;
}

export interface SmartSummaryResponse {
  success: boolean;
  data?: FlatSummaryData | null;
  error?: string;
}

// No re-export needed since we're already exporting these types directly
