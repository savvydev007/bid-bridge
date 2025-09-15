
import React from 'react';
import { Question } from '../proposal-flows/questionDefinitions';
import EnhancedRichTextEditor from '../EnhancedRichTextEditor';
import FileUploader from '../FileUploader';

interface QuestionInputProps {
  question: Question;
  value: any;
  onChange: (value: any) => void;
  projectId: string;
  readOnly?: boolean;
}

const QuestionInput: React.FC<QuestionInputProps> = ({
  question,
  value,
  onChange,
  projectId,
  readOnly = false
}) => {
  const defaultPlaceholder = "Type your answer here... (Skip if this question doesn't apply to your business or this specific opportunity)";
  
  switch (question.type) {
    case 'richtext':
      return (
        <EnhancedRichTextEditor
          value={value}
          onChange={onChange}
          placeholder={question.placeholder || defaultPlaceholder}
          readOnly={readOnly}
        />
      );
    
    case 'file':
      return (
        <FileUploader
          projectId={projectId}
          questionId={question.id}
          value={value}
          onChange={onChange}
          acceptedFileTypes={question.acceptedFileTypes}
          multiple={question.multiple}
          readOnly={readOnly}
        />
      );
    
    default:
      return (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={question.placeholder || defaultPlaceholder}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#004aad] focus:border-transparent min-h-[120px]"
          style={{ textAlign: 'left' }}
          readOnly={readOnly}
        />
      );
  }
};

export default QuestionInput;
