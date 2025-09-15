
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Eye } from 'lucide-react';
import { CompiledDocument } from './types';

interface CompilePreviewProps {
  document: CompiledDocument;
}

const CompilePreview: React.FC<CompilePreviewProps> = ({ document }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Eye className="h-5 w-5" />
          Document Preview
        </CardTitle>
        <p className="text-sm text-gray-600">
          Complete proposal ready for export. This preview shows your document with proper formatting, margins, and page numbers.
        </p>
      </CardHeader>
      <CardContent>
        <div className="document-preview-container bg-gray-100 p-6 rounded-lg">
          <div className="document-preview bg-white shadow-lg border border-gray-200 mx-auto max-w-[8.5in] overflow-auto max-h-[800px]">
            <div 
              className="document-content"
              dangerouslySetInnerHTML={{ __html: document.htmlContent }}
            />
          </div>
        </div>
        
        {/* Document Statistics */}
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-[#004aad]">{document.totalPages}</div>
              <div className="text-sm text-gray-600">Total Pages</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-[#004aad]">{document.sections.length}</div>
              <div className="text-sm text-gray-600">Sections</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-[#004aad]">{document.wordCount.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Words</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-[#004aad]">
                {document.hasCoverPage && document.hasTOC ? 'Complete' : 'Partial'}
              </div>
              <div className="text-sm text-gray-600">Document</div>
            </div>
          </div>
        </div>

        {/* Print and Export Styles */}
        <style>{`
          .document-preview {
            font-family: 'Calibri', sans-serif;
            font-size: 11pt;
            line-height: 1.6;
            color: #333;
          }
          
          .document-content {
            overflow: visible;
          }
          
          .document-page {
            box-sizing: border-box;
            background: white;
            margin-bottom: 1rem;
            border-bottom: 2px solid #e5e7eb;
            position: relative;
          }
          
          .document-page:last-child {
            border-bottom: none;
            margin-bottom: 0;
          }
          
          /* Print styles for export */
          @media print {
            .document-preview-container {
              background: none !important;
              padding: 0 !important;
            }
            
            .document-preview {
              box-shadow: none !important;
              border: none !important;
              max-width: none !important;
              max-height: none !important;
              overflow: visible !important;
            }
            
            .document-page {
              border-bottom: none !important;
              margin-bottom: 0 !important;
              page-break-after: always;
            }
            
            .document-page:last-child {
              page-break-after: auto;
            }
            
            @page {
              margin: 1in;
              size: letter;
            }
          }
          
          /* Mobile responsive */
          @media (max-width: 768px) {
            .document-preview {
              max-width: 100% !important;
            }
            
            .document-page {
              padding: 0.5in !important;
              min-height: auto !important;
            }
          }
        `}</style>
      </CardContent>
    </Card>
  );
};

export default CompilePreview;
