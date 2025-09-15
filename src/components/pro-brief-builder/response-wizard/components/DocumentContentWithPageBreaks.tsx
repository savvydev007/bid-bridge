
import React from 'react';
import { FileText } from 'lucide-react';
import { getQuestionsForProposalType } from '../proposal-flows/questionDefinitions';
import { sanitizeHtml } from '@/hooks/smart-match/utils/content-sanitizer';

interface DocumentContentWithPageBreaksProps {
  responses: Record<string, any>;
  proposalType: string;
  documentStyle: string;
  includeCoverPage?: boolean;
  includeTOC?: boolean;
}

const DocumentContentWithPageBreaks: React.FC<DocumentContentWithPageBreaksProps> = ({
  responses,
  proposalType,
  documentStyle,
  includeCoverPage = false,
  includeTOC = false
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
          container: 'bg-white font-light',
          documentContainer: 'max-w-[8.5in] mx-auto bg-white relative',
          content: 'p-[1in] min-h-[11in]',
          title: 'font-bold text-2xl mb-8 text-[#004aad] border-b-2 border-[#ffd700] pb-4 tracking-wide text-left uppercase',
          sectionHeader: 'font-bold text-xl mb-6 text-[#004aad] border-b border-[#ffd700] pb-3 text-left mt-8 first:mt-0',
          sectionContent: 'text-base text-gray-700 leading-relaxed text-left mb-6',
          pageNumber: 'absolute bottom-4 right-[1in] text-sm text-gray-500'
        };
      case 'professional':
        return {
          container: 'bg-white',
          documentContainer: 'max-w-[8.5in] mx-auto bg-white relative',
          content: 'p-[1in] min-h-[11in]',
          title: 'font-bold text-xl mb-8 text-[#004aad] border-l-4 border-[#004aad] pl-4 text-left uppercase',
          sectionHeader: 'font-bold text-lg mb-6 text-[#004aad] border-l-4 border-[#004aad] pl-4 text-left mt-8 first:mt-0',
          sectionContent: 'text-base text-gray-800 leading-relaxed text-left mb-6',
          pageNumber: 'absolute bottom-4 right-[1in] text-sm text-gray-500'
        };
      case 'standard':
        return {
          container: 'bg-white',
          documentContainer: 'max-w-[8.5in] mx-auto bg-white relative',
          content: 'p-[1in] min-h-[11in]',
          title: 'font-bold text-xl mb-8 text-black border-b border-gray-300 pb-4 text-left uppercase',
          sectionHeader: 'font-bold text-lg mb-6 text-black border-b border-gray-300 pb-3 text-left mt-8 first:mt-0',
          sectionContent: 'text-base text-black leading-normal text-left mb-6',
          pageNumber: 'absolute bottom-4 right-[1in] text-sm text-gray-500'
        };
      case 'basic':
        return {
          container: 'bg-white font-mono',
          documentContainer: 'max-w-[8.5in] mx-auto bg-white relative',
          content: 'p-[1in] min-h-[11in]',
          title: 'font-bold text-lg mb-6 text-black uppercase text-left',
          sectionHeader: 'font-bold text-base mb-4 text-black uppercase text-left mt-6 first:mt-0',
          sectionContent: 'text-sm text-black leading-relaxed text-left mb-4',
          pageNumber: 'absolute bottom-4 right-[1in] text-xs text-gray-500'
        };
      default:
        return {
          container: 'bg-white',
          documentContainer: 'max-w-[8.5in] mx-auto bg-white relative',
          content: 'p-[1in] min-h-[11in]',
          title: 'font-bold text-xl mb-8 text-[#004aad] border-l-4 border-[#004aad] pl-4 text-left uppercase',
          sectionHeader: 'font-bold text-lg mb-6 text-[#004aad] border-l-4 border-[#004aad] pl-4 text-left mt-8 first:mt-0',
          sectionContent: 'text-base text-gray-800 leading-relaxed text-left mb-6',
          pageNumber: 'absolute bottom-4 right-[1in] text-sm text-gray-500'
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

    const questionsWithContent = questions.filter(question => {
      const response = responses[question.id];
      return response && typeof response === 'string' && response.trim() !== '';
    });

    // Calculate starting page number
    let currentPageNumber = 1;
    if (includeCoverPage) currentPageNumber++;
    if (includeTOC) currentPageNumber++;

    return (
      <div className={`${styleClasses.container} print-document`}>
        <div className={styleClasses.documentContainer}>
          <div className={styleClasses.content}>
            {/* Document Title */}
            <h1 className={styleClasses.title}>
              {formatProposalType(proposalType)}
            </h1>
            
            {/* Continuous content sections */}
            {questionsWithContent.map((question, index) => {
              const response = responses[question.id];
              
              return (
                <div key={question.id} className="section-content">
                  <h2 className={styleClasses.sectionHeader}>
                    {question.title}
                  </h2>
                  
                  {typeof response === 'string' ? (
                    <div 
                      className={`${styleClasses.sectionContent} rich-text-content`}
                      dangerouslySetInnerHTML={{ 
                        __html: sanitizeHtml(response) 
                      }}
                    />
                  ) : Array.isArray(response) ? (
                    <div className={`${styleClasses.sectionContent} space-y-2`}>
                      <ul className="list-disc list-inside">
                        {response.map((item, idx) => (
                          <li key={idx} className="text-left">
                            {typeof item === 'string' ? item : item.name || 'Attached file'}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div 
                      className={`${styleClasses.sectionContent} rich-text-content`}
                      dangerouslySetInnerHTML={{ 
                        __html: sanitizeHtml(String(response)) 
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Page number footer - will be handled by CSS for print */}
          <div className={styleClasses.pageNumber} id="page-number">
            Page {currentPageNumber}
          </div>
        </div>

        {/* Enhanced styles for continuous document and print */}
        <style>{`
          .rich-text-content {
            line-height: 1.6;
          }
          
          .rich-text-content p {
            margin-bottom: 1rem;
            text-align: left;
          }
          
          .rich-text-content h1, 
          .rich-text-content h2, 
          .rich-text-content h3, 
          .rich-text-content h4, 
          .rich-text-content h5, 
          .rich-text-content h6 {
            font-weight: bold;
            margin-bottom: 0.75rem;
            margin-top: 1.5rem;
            text-align: left;
          }
          
          .rich-text-content h1 { font-size: 1.25rem; }
          .rich-text-content h2 { font-size: 1.125rem; }
          .rich-text-content h3 { font-size: 1rem; }
          
          .rich-text-content strong {
            font-weight: bold;
          }
          
          .rich-text-content em {
            font-style: italic;
          }
          
          .rich-text-content ul, 
          .rich-text-content ol {
            margin-bottom: 1rem;
            padding-left: 1.5rem;
            text-align: left;
          }
          
          .rich-text-content ul {
            list-style-type: disc;
          }
          
          .rich-text-content ol {
            list-style-type: decimal;
          }
          
          .rich-text-content li {
            margin-bottom: 0.25rem;
            text-align: left;
          }
          
          .rich-text-content blockquote {
            border-left: 4px solid #e5e7eb;
            padding-left: 1rem;
            margin: 1rem 0;
            font-style: italic;
            color: #6b7280;
            text-align: left;
          }
          
          .rich-text-content table {
            border-collapse: collapse;
            width: 100%;
            margin: 1rem 0;
            border: 1px solid #e5e7eb;
          }
          
          .rich-text-content td, 
          .rich-text-content th {
            border: 1px solid #e5e7eb;
            padding: 8px 12px;
            text-align: left;
          }
          
          .rich-text-content th {
            background-color: #f9fafb;
            font-weight: bold;
          }
          
          .rich-text-content a {
            color: #2563eb;
            text-decoration: underline;
          }
          
          .rich-text-content img {
            max-width: 100%;
            height: auto;
            margin: 1rem 0;
          }

          /* Print styles with proper page numbering */
          @media print {
            @page {
              margin: 1in;
              size: letter;
              @bottom-right {
                content: "Page " counter(page);
                font-size: 10pt;
                color: #666;
              }
            }
            
            .print-document {
              max-width: none;
              width: 100%;
              margin: 0;
              padding: 0;
            }
            
            .rich-text-content {
              orphans: 3;
              widows: 3;
            }
            
            .rich-text-content h1,
            .rich-text-content h2,
            .rich-text-content h3 {
              page-break-after: avoid;
            }
            
            .section-content {
              page-break-inside: avoid;
            }
            
            #page-number {
              display: none; /* Let CSS handle page numbers in print */
            }
          }
          
          /* Screen view enhancements */
          @media screen {
            .print-document {
              box-shadow: 0 0 10px rgba(0,0,0,0.1);
              margin: 20px auto;
            }
          }
        `}</style>
      </div>
    );
  };

  return renderContent();
};

export default DocumentContentWithPageBreaks;
