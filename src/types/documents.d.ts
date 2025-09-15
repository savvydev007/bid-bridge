
// Document data interface extension
export interface DocumentData {
  id: string;
  name: string;
  type: string;
  size: number;
  lastModified: number;
  sections?: DocumentSection[];
  content?: string;
}

export interface DocumentSection {
  id: string;
  title: string;
  content: string;
}
