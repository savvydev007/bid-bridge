import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, FileText, Loader2, Printer } from 'lucide-react';
import { toast } from 'sonner';
import DocumentPreview from './DocumentPreview';
import { mergeDocuments } from './utils/documentMerger';
import { DocuMergeData, MergedDocument, CompletedSection } from './types';
import { exportToWordDocument } from '../response-wizard/utils/documentExporter';
import { generateGapSectionPDF } from '@/components/bid-navigator/goal-action-plan/utils/gapPdfGenerator';

interface DocuMergeProps {
  data: DocuMergeData;
  onBack: () => void;
  onComplete?: () => void;
}

const DocuMerge: React.FC<DocuMergeProps> = ({
  data,
  onBack,
  onComplete
}) => {
  const [mergedDocument, setMergedDocument] = useState<MergedDocument | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const lastProcessedDataRef = useRef<string>('');

  console.log("*****************************************************");
  console.log("data:", data);
  console.log("*****************************************************");

  useEffect(() => {
    const processDocuments = async () => {
      try {
        setIsProcessing(true);
        // Create a comprehensive hash that includes document style
        const dataHash = JSON.stringify({
          projectId: data.projectId,
          documentStyle: data.documentStyle,
          sectionsCount: data.completedSections.length,
          sectionTypes: data.completedSections.map(s => s.proposalType).sort(),
          tocEnabled: data.tocEnabled,
          coverPageDataExists: !!data.coverPageData,
          coverPageData: data.coverPageData,
          rptdrData: data.rptdrData
        });

        // Always re-process when data changes to ensure style updates are reflected
        if (lastProcessedDataRef.current === dataHash && mergedDocument) {
          // console.log('Data unchanged, skipping re-processing');
          setIsProcessing(false);
          return;
        }
        
        console.log('Processing documents with updated data...', data);
        const merged = await mergeDocuments(data);
        setMergedDocument(merged);
        lastProcessedDataRef.current = dataHash;
        
        toast.success('Documents merged successfully!');
      } catch (error) {
        console.error('Error merging documents:', error);
        toast.error('Failed to merge documents. Please try again.');
        setMergedDocument(null);
      } finally {
        setIsProcessing(false);
      }
    };

    processDocuments();
  }, [
    data.projectId, 
    data.documentStyle, 
    data.completedSections.length, 
    data.tocEnabled, 
    JSON.stringify(data.coverPageData),
    JSON.stringify(data.rptdrData)
  ]);

  const handleExportWord = async () => {
    if (!mergedDocument) return;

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

  const handlePrintToPDF = async () => {
    if (!mergedDocument) return;

    try {
      setIsExporting(true);
      
      // Create combined proposal data for PDF generation
      const proposalData = {
        title: data.projectTitle || 'Complete Proposal Package',
        projectTitle: data.projectTitle,
        companyName: data.companyName,
        sections: data.completedSections,
        coverPageData: data.coverPageData,
        rptdrData: data.rptdrData,
        documentStyle: data.documentStyle,
        tocEnabled: data.tocEnabled,
        content: mergedDocument.content
      };

      // Generate PDF using the existing GAP PDF generator
      const pdf = generateGapSectionPDF({
        sectionTitle: 'Complete Proposal Package',
        projectTitle: data.projectTitle,
        data: proposalData
      });

      // Create filename based on project title
      const safeProjectTitle = (data.projectTitle || 'Proposal_Package').replace(/[^a-zA-Z0-9]/g, '_');
      const filename = `${safeProjectTitle}_Complete_Package.pdf`;
      
      pdf.save(filename);
      toast.success('PDF generated successfully!');
      
      if (onComplete) onComplete();
    } catch (error) {
      console.error('PDF generation error:', error);
      toast.error('Failed to generate PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  if (isProcessing) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#004aad] mx-auto mb-4" />
          <h3 className="text-lg font-medium text-[#004aad] mb-2">
            Merging Your Complete Proposal
          </h3>
          <p className="text-gray-600">
            Assembling cover page, table of contents, and all completed sections...
          </p>
        </div>
      </div>
    );
  }

  if (!mergedDocument) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-red-600 mb-2">
          Failed to Merge Documents
        </h3>
        <p className="text-gray-600 mb-4">
          There was an error merging your documents. Please try again.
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
      <DocumentPreview
        document={mergedDocument}
        onBack={onBack}
        onExportWord={handleExportWord}
        onExportPDF={handlePrintToPDF}
        isExporting={isExporting}
        documentStyle={data.documentStyle}
      />
    </div>
  );
};

export default DocuMerge;
