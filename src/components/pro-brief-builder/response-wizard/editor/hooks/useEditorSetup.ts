
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import CharacterCount from '@tiptap/extension-character-count';
import Highlight from '@tiptap/extension-highlight';
import Link from '@tiptap/extension-link';
import TextAlign from '@tiptap/extension-text-align';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableHeader from '@tiptap/extension-table-header';
import TableCell from '@tiptap/extension-table-cell';
import Image from '@tiptap/extension-image';
import { SuggestionExtension } from '../tiptap/SuggestionExtension';
import { LanguageSuggestion } from '../types';

interface UseEditorSetupProps {
  value: string;
  onChange: (content: string) => void;
  placeholder?: string;
  readOnly: boolean;
  onSuggestionClick: (suggestion: LanguageSuggestion) => void;
  onTextAnalysis: (text: string) => void;
}

export const useEditorSetup = ({
  value,
  onChange,
  placeholder,
  readOnly,
  onSuggestionClick,
  onTextAnalysis
}: UseEditorSetupProps) => {
  return useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: placeholder || 'Start typing...',
      }),
      CharacterCount,
      Highlight.configure({
        multicolor: true,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 underline cursor-pointer',
        },
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      Image,
      SuggestionExtension.configure({
        suggestions: [],
        onSuggestionClick,
      }),
    ],
    content: value,
    editable: !readOnly,
    onUpdate: ({ editor }) => {
      if (readOnly) return;
      
      const content = editor.getHTML();
      onChange(content);
      onTextAnalysis(editor.getText());
    },
  });
};
