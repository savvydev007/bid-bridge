
import React from 'react';
import { FileText, ArrowRight } from 'lucide-react';
import { getQuestionsForProposalType } from '../proposal-flows/questionDefinitions';
import { sanitizeHtml } from '@/hooks/smart-match/utils/content-sanitizer';

interface DocumentContentProps {
  responses: Record<string, any>;
  proposalType: string;
  documentStyle: string;
}

const DocumentContent: React.FC<DocumentContentProps> = ({
  responses,
  proposalType,
  documentStyle
}) => {
  const formatProposalType = (type: string) => {
    return type
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  };

  const getStyleClasses = (style: string) => {
    switch (style) {
      case 'elegant':
        return {
          container: 'bg-gradient-to-br from-white to-gray-50 border border-gray-200 shadow-lg p-8 rounded-lg font-light',
          title: 'font-bold text-xl mb-6 text-[#004aad] border-b-2 border-[#ffd700] pb-3 tracking-wide',
          subtitle: 'font-medium italic text-lg mb-4 text-gray-700 tracking-wide',
          content: 'text-sm text-gray-700 leading-loose font-light rich-text-content',
          section: 'mb-8 border-l-2 border-gray-200 pl-6'
        };
      case 'professional':
        return {
          container: 'bg-white border border-gray-200 shadow-sm p-6',
          title: 'font-semibold text-lg mb-4 text-[#004aad] border-l-4 border-[#004aad] pl-3',
          subtitle: 'font-medium text-base mb-3 text-gray-800',
          content: 'text-sm text-gray-800 leading-relaxed rich-text-content',
          section: 'mb-6'
        };
      case 'standard':
        return {
          container: 'bg-white border-2 border-gray-400 p-6',
          title: 'font-bold text-lg mb-4 text-black border-b border-gray-300 pb-2',
          subtitle: 'font-semibold text-base mb-3 text-black',
          content: 'text-sm text-black leading-normal rich-text-content',
          section: 'mb-5'
        };
      case 'basic':
        return {
          container: 'bg-white border border-gray-300 p-4 font-mono',
          title: 'font-bold text-base mb-3 text-black uppercase',
          subtitle: 'font-bold text-sm mb-2 text-black',
          content: 'text-sm text-black leading-relaxed rich-text-content',
          section: 'mb-4'
        };
      default:
        return {
          container: 'bg-white border border-gray-200 shadow-sm p-6',
          title: 'font-semibold text-lg mb-4 text-[#004aad] border-l-4 border-[#004aad] pl-3',
          subtitle: 'font-medium text-base mb-3 text-gray-800',
          content: 'text-sm text-gray-800 leading-relaxed rich-text-content',
          section: 'mb-6'
        };
    }
  };

  const renderContent = () => {
    const questions = getQuestionsForProposalType(proposalType);
    const styleClasses = getStyleClasses(documentStyle);

    // Check if we have any responses
    const hasContent = Object.values(responses).some(value => 
      value && typeof value === 'string' && value.trim() !== ''
    );

    if (!hasContent) {
      return (
        <div className="text-center py-12 text-gray-500">
          <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
          <p className="text-lg mb-2">No content to preview</p>
          <p className="text-sm">Start answering questions to see your document preview here.</p>
        </div>
      );
    }

    return (
      <div className={styleClasses.container}>
        <div className={styleClasses.section}>
          <h1 className={styleClasses.title}>
            {formatProposalType(proposalType)}
          </h1>
          
          {questions.map((question) => {
            const response = responses[question.id];
            
            // Skip if no response
            if (!response || (typeof response === 'string' && response.trim() === '')) {
              return null;
            }

            return (
              <div key={question.id} className={styleClasses.section}>
                <h2 className={styleClasses.subtitle}>{question.title}</h2>
                
                {typeof response === 'string' ? (
                  // Handle rich text HTML responses
                  <div 
                    className={styleClasses.content}
                    dangerouslySetInnerHTML={{ 
                      __html: sanitizeHtml(response) 
                    }}
                  />
                ) : Array.isArray(response) ? (
                  // Handle file responses or arrays
                  <div className="space-y-2 mb-4">
                    {response.map((item, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm text-gray-800">
                        {documentStyle === 'elegant' ? (
                          <>
                            <ArrowRight className="h-3 w-3 text-[#004aad] mt-1 flex-shrink-0" />
                            <span>{typeof item === 'string' ? item : item.name || 'Attached file'}</span>
                          </>
                        ) : (
                          <>
                            <span className="text-[#004aad] font-bold flex-shrink-0">•</span>
                            <span>{typeof item === 'string' ? item : item.name || 'Attached file'}</span>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  // Handle other response types
                  <div 
                    className={styleClasses.content}
                    dangerouslySetInnerHTML={{ 
                      __html: sanitizeHtml(String(response)) 
                    }}
                  />
                )}
              </div>
            );
          })}

          {documentStyle === 'elegant' && hasContent && (
            <div className="italic text-base text-gray-600 border-l-4 border-blue-300 pl-4 my-6 bg-blue-50 py-3">
              "We are committed to delivering exceptional results that exceed expectations and provide outstanding value."
            </div>
          )}
        </div>
      </div>
    );
  };

  return renderContent();
};

export default DocumentContent;
