
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, FileText, Printer } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MergedDocument } from './types';

interface DocumentPreviewProps {
  document: MergedDocument;
  onBack: () => void;
  onExportWord: () => void;
  onExportPDF: () => void;
  isExporting: boolean;
  documentStyle: string;
}

const DocumentPreview: React.FC<DocumentPreviewProps> = ({
  document,
  onBack,
  onExportWord,
  onExportPDF,
  isExporting,
  documentStyle
}) => {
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
            Back to Response Wizard
          </Button>
          <div>
            <h2 className="text-xl font-bold text-[#004aad]">Document Preview</h2>
            <p className="text-gray-600 text-sm">Proposal Package</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <Button
            onClick={onExportWord}
            disabled={isExporting}
            className="bg-[#004aad] hover:bg-[#003b8e] text-white"
          >
            <FileText className="h-4 w-4 mr-2" />
            {isExporting ? 'Exporting...' : 'Export Word'}
          </Button>
          <Button
            onClick={onExportPDF}
            disabled={isExporting}
            variant="outline"
            className="border-[#004aad] text-[#004aad] hover:bg-[#004aad] hover:text-white"
          >
            <Printer className="h-4 w-4 mr-2" />
            {isExporting ? 'Generating...' : 'Print to PDF'}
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
                {document.sections.filter(s => s.type === 'cover').length}
              </div>
              <div className="text-sm text-gray-600">Cover Page</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-[#004aad]">
                {document.sections.filter(s => s.type === 'toc').length}
              </div>
              <div className="text-sm text-gray-600">Table of Contents</div>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-[#004aad]">
                {document.sections.filter(s => s.type === 'proposal').length}
              </div>
              <div className="text-sm text-gray-600">Content Sections</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-[#004aad]">
                {documentStyle.charAt(0).toUpperCase() + documentStyle.slice(1)}
              </div>
              <div className="text-sm text-gray-600">Document Style</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Document Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-[#004aad] flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Complete Proposal Preview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px] w-full rounded-md border p-4 bg-gray-100">
            <div 
              className="prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: document.content }}
            />
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};

export default DocumentPreview;
