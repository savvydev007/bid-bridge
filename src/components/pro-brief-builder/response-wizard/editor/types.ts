
import { LanguageSuggestion } from './services/languageAnalysisService';

export interface EnhancedRichTextEditorProps {
  value: string;
  onChange: (content: string) => void;
  placeholder?: string;
  readOnly?: boolean;
}

export type { LanguageSuggestion };
