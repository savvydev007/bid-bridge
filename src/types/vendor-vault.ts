
import { DateRange } from "react-day-picker";

export interface Document {
  id: string;
  name: string;
  type: string;
  description?: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  uploadedAt: string;
}

export interface DocumentSearchFilters {
  query: string;
  documentType: string;
  dateRange: DateRange | null;
}
