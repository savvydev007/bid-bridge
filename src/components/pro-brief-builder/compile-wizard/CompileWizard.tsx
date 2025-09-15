import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, FileText, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import CompilePreview from './CompilePreview';
import { assembleCompleteDocument } from './utils/documentAssembler';
import { exportToWordDocument } from '../response-wizard/utils/documentExporter';
import { CompileData, CompiledDocument } from './types';

interface CompileWizardProps {
  data: CompileData;
  onBack: () => void;
  onComplete?: () => void;
}

const CompileWizard: React.FC<CompileWizardProps> = ({
  data,
  onBack,
  onComplete
}) => {
  const [compiledDocument, setCompiledDocument] = useState<CompiledDocument | null>(null);
  const [isCompiling, setIsCompiling] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const hasCompiledRef = useRef(false);
  const lastDataRef = useRef<string>('');

  useEffect(() => {
    const compileDocument = async () => {
      // Create a unique identifier for the current data to prevent recompilation
      const dataIdentifier = JSON.stringify(data);
      
      // Only compile if data has changed and we haven't already compiled this data
      if (hasCompiledRef.current && lastDataRef.current === dataIdentifier) {
        return;
      }

      try {
        setIsCompiling(true);
        hasCompiledRef.current = true;
        lastDataRef.current = dataIdentifier;
        
        const compiled = await assembleCompleteDocument(data);
        setCompiledDocument(compiled);
        toast.success('Document compiled successfully!');
      } catch (error) {
        console.error('Error compiling document:', error);
        toast.error('Failed to compile document. Please try again.');
        hasCompiledRef.current = false; // Reset on error to allow retry
      } finally {
        setIsCompiling(false);
      }
    };

    compileDocument();
  }, [data]);

  const handleExportWord = async () => {
    if (!compiledDocument) return;

    try {
      setIsExporting(true);
      
      // Create combined responses for export
      const combinedResponses: Record<string, any> = {};
      data.completedSections.forEach(section => {
        Object.entries(section.responses).forEach(([key, value]) => {
          combinedResponses[`${section.proposalType}_${key}`] = value;
        });
      });

      const success = await exportToWordDocument({
        responses: combinedResponses,
        proposalType: 'complete_proposal',
        documentStyle: data.documentStyle,
        projectTitle: data.projectTitle,
        companyName: data.companyName,
        coverPageData: data.coverPageData,
        includeCoverPage: !!data.coverPageData
      });

      if (success) {
        toast.success('Word document exported successfully!');
        if (onComplete) onComplete();
      }
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export Word document');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPDF = async () => {
    if (!compiledDocument) return;

    try {
      setIsExporting(true);
      
      // Create print-friendly HTML and trigger browser print
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>${compiledDocument.title}</title>
              <style>
                @page { 
                  margin: 1in; 
                  size: letter;
                  @bottom-right {
                    content: "Page " counter(page);
                    font-size: 10pt;
                    color: #666;
                  }
                }
                body { 
                  margin: 0; 
                  padding: 0; 
                  font-family: 'Calibri', sans-serif;
                  font-size: 11pt;
                  line-height: 1.6;
                }
                .page-break { page-break-before: always; }
                .no-page-break { page-break-inside: avoid; }
              </style>
            </head>
            <body>${compiledDocument.htmlContent}</body>
          </html>
        `);
        printWindow.document.close();
        
        setTimeout(() => {
          printWindow.print();
          printWindow.close();
        }, 500);
        
        toast.success('PDF export initiated - use your browser\'s print dialog');
      }
    } catch (error) {
      console.error('PDF export error:', error);
      toast.error('Failed to export PDF');
    } finally {
      setIsExporting(false);
    }
  };

  if (isCompiling) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#004aad] mx-auto mb-4" />
          <h3 className="text-lg font-medium text-[#004aad] mb-2">
            Compiling Your Complete Proposal
          </h3>
          <p className="text-gray-600">
            Assembling cover page, table of contents, and all completed sections...
          </p>
        </div>
      </div>
    );
  }

  if (!compiledDocument) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-red-600 mb-2">
          Failed to Compile Document
        </h3>
        <p className="text-gray-600 mb-4">
          There was an error compiling your document. Please try again.
        </p>
        <Button onClick={onBack} variant="outline">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Wizard
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            onClick={onBack}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Wizard
          </Button>
          <div>
            <h2 className="text-xl font-bold text-[#004aad]">Complete Proposal Preview</h2>
            <p className="text-gray-600 text-sm">{compiledDocument.title}</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <Button
            onClick={handleExportWord}
            disabled={isExporting}
            className="bg-[#004aad] hover:bg-[#003b8e] text-white"
          >
            <FileText className="h-4 w-4 mr-2" />
            {isExporting ? 'Exporting...' : 'Export Word'}
          </Button>
          <Button
            onClick={handleExportPDF}
            disabled={isExporting}
            variant="outline"
            className="border-[#004aad] text-[#004aad] hover:bg-[#004aad] hover:text-white"
          >
            <Download className="h-4 w-4 mr-2" />
            {isExporting ? 'Exporting...' : 'Export PDF'}
          </Button>
        </div>
      </div>

      {/* Document Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Document Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-[#004aad]">
                {compiledDocument.hasCoverPage ? '✓' : '—'}
              </div>
              <div className="text-sm text-gray-600">Cover Page</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-[#004aad]">
                {compiledDocument.hasTOC ? '✓' : '—'}
              </div>
              <div className="text-sm text-gray-600">Table of Contents</div>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-[#004aad]">
                {compiledDocument.sections.length}
              </div>
              <div className="text-sm text-gray-600">Content Sections</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-[#004aad]">
                {compiledDocument.totalPages}
              </div>
              <div className="text-sm text-gray-600">Total Pages</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Document Preview */}
      <CompilePreview document={compiledDocument} />
    </div>
  );
};

export default CompileWizard;
