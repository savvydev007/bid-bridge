
import React from 'react';
import { Editor } from '@tiptap/react';
import { Badge } from '@/components/ui/badge';
import { LanguageSuggestion } from '../services/languageAnalysisService';

interface EditorStatusProps {
  editor: Editor | null;
  isAnalyzing: boolean;
  suggestions: LanguageSuggestion[];
}

const EditorStatus: React.FC<EditorStatusProps> = ({
  editor,
  isAnalyzing,
  suggestions
}) => {
  return (
    <div className="flex items-center gap-2 text-xs text-gray-600">
      {isAnalyzing && (
        <Badge variant="outline" className="text-blue-600">
          Analyzing...
        </Badge>
      )}
      {suggestions.length > 0 && (
        <Badge variant="outline" className="text-orange-600">
          {suggestions.length} suggestion{suggestions.length !== 1 ? 's' : ''}
        </Badge>
      )}
      {editor?.storage.characterCount && (
        <span>{editor.storage.characterCount.characters()} characters</span>
      )}
    </div>
  );
};

export default EditorStatus;
