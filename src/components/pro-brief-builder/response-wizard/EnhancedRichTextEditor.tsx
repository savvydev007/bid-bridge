
import React, { useEffect } from 'react';
import { EditorContent } from '@tiptap/react';
import { EnhancedRichTextEditorProps } from './editor/types';
import { useEditorSetup } from './editor/hooks/useEditorSetup';
import { useEditorActions } from './editor/hooks/useEditorActions';
import { useLanguageAnalysis } from './editor/hooks/useLanguageAnalysis';
import { LanguageSuggestion } from './editor/services/languageAnalysisService';
import EditorToolbar from './editor/EditorToolbar';
import EditorStatus from './editor/EditorStatus';
import SuggestionPopover from './editor/SuggestionPopover';
import EditorStyles from './editor/EditorStyles';

const EnhancedRichTextEditor: React.FC<EnhancedRichTextEditorProps> = ({
  value,
  onChange,
  placeholder,
  readOnly = false
}) => {
  const {
    suggestions,
    setSuggestions,
    isAnalyzing,
    activeSuggestion,
    setActiveSuggestion,
    analyzeText,
    applySuggestion,
    dismissSuggestion
  } = useLanguageAnalysis();

  const editor = useEditorSetup({
    value,
    onChange,
    placeholder,
    readOnly,
    onSuggestionClick: (suggestion: LanguageSuggestion) => setActiveSuggestion(suggestion),
    onTextAnalysis: analyzeText
  });

  const editorActions = useEditorActions(editor);

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  useEffect(() => {
    if (editor && !editor.isDestroyed) {
      editor.commands.updateSuggestions(suggestions);
    }
  }, [suggestions, editor]);

  const handleApplySuggestion = (suggestion: LanguageSuggestion) => {
    applySuggestion(suggestion, editor);
  };

  return (
    <div className="border border-gray-300 rounded-md overflow-hidden" style={{ textAlign: 'left', direction: 'ltr' }}>
      {!readOnly && (
        <EditorToolbar
          editor={editor}
          {...editorActions}
        />
      )}

      {!readOnly && (
        <div className="bg-gray-50 border-b border-gray-300 p-2 flex justify-end">
          <EditorStatus
            editor={editor}
            isAnalyzing={isAnalyzing}
            suggestions={suggestions}
          />
        </div>
      )}
      
      <div className="relative">
        <EditorContent
          editor={editor}
          className={`prose prose-sm max-w-none p-3 min-h-[150px] ${
            readOnly 
              ? 'bg-gray-50 cursor-default' 
              : 'focus-within:outline-none focus-within:ring-2 focus-within:ring-[#004aad] focus-within:ring-inset'
          }`}
        />

        {!readOnly && (
          <SuggestionPopover
            activeSuggestion={activeSuggestion}
            setActiveSuggestion={setActiveSuggestion}
            applySuggestion={handleApplySuggestion}
            dismissSuggestion={dismissSuggestion}
          />
        )}
      </div>

      <EditorStyles />
    </div>
  );
};

export default EnhancedRichTextEditor;
