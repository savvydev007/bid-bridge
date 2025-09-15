
export interface Question {
  id: string;
  title: string;
  description?: string;
  type: 'text' | 'richtext' | 'file';
  required: boolean;
  placeholder?: string;
  acceptedFileTypes?: string[];
  multiple?: boolean;
}
