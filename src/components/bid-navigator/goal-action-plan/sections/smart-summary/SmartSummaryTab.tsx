
import React, { useState, useEffect } from 'react';
import { useSmartSummary } from '@/hooks/use-smart-summary';
import SmartSummaryView from './SmartSummaryView';
import SmartSummaryLoadingState from './components/SmartSummaryLoadingState';
import SmartSummaryEmptyState from './components/SmartSummaryEmptyState';
import SmartSummaryErrorState from './components/SmartSummaryErrorState';
import SmartSummaryNoDocument from './components/SmartSummaryNoDocument';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import { generateGapSectionPDF } from '../../utils/gapPdfGenerator';
import { toast } from 'sonner';

interface SmartSummaryTabProps {
  documentId: string | null;
  projectId?: string | null;
}

const SmartSummaryTab: React.FC<SmartSummaryTabProps> = ({ documentId, projectId }) => {
  const [documentDeleted, setDocumentDeleted] = useState<boolean>(false);
  
  const {
    isLoading,
    isGenerated,
    summaryData,
    error,
    progress,
    statusMessage,
    currentCategory,
    generateSummary,
    cancelGeneration,
    resetSmartSummaryState
  } = useSmartSummary({
    documentId,
    projectId
  });

  // Handle document deletion or invalid document ID
  useEffect(() => {
    if (!documentId || documentId.trim() === '') {
      resetSmartSummaryState();
      setDocumentDeleted(true);
    } else {
      setDocumentDeleted(false);
    }
  }, [documentId, resetSmartSummaryState]);

  // Auto-generate summary if document is available and no summary exists yet
  useEffect(() => {
    const shouldAutoGenerate = documentId && 
        typeof documentId === "string" && 
        documentId.trim() !== "" && 
        !isLoading && 
        !isGenerated && 
        !summaryData && 
        !error &&
        !documentDeleted;
    
    if (shouldAutoGenerate) {
      generateSummary();
    }
  }, [documentId, isLoading, isGenerated, summaryData, error, generateSummary, documentDeleted]);

  const handlePrintToPDF = () => {
    if (!summaryData) {
      toast.error('No summary data available to generate PDF');
      return;
    }

    try {
      const pdf = generateGapSectionPDF({
        sectionTitle: 'Smart Summary',
        data: summaryData
      });
      const fileName = `Smart_Summary_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
      toast.success('PDF generated successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate PDF. Please try again.');
    }
  };

  // Handle no document case
  if (!documentId || documentId.trim() === '') {
    return <SmartSummaryNoDocument documentDeleted={documentDeleted} />;
  }

  // Handle error state
  if (error) {
    return (
      <SmartSummaryErrorState 
        error={error} 
        onRetry={generateSummary} 
        isRetrying={isLoading} 
      />
    );
  }

  // Handle loading state
  if (isLoading) {
    return (
      <SmartSummaryLoadingState 
        progress={progress} 
        statusMessage={statusMessage} 
        currentCategory={currentCategory}
        onCancel={cancelGeneration}
      />
    );
  }

  // Handle empty state (no data)
  if (!summaryData || Object.keys(summaryData).length === 0) {
    return (
      <SmartSummaryEmptyState 
        onGenerateSummary={generateSummary}
        isGenerating={isLoading}
        isGenerated={isGenerated}
      />
    );
  }

  // Render the summary view when we have data
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handlePrintToPDF}
          className="flex items-center gap-2"
        >
          <FileText className="h-4 w-4" />
          Print to PDF
        </Button>
      </div>
      
      <SmartSummaryView
        isLoading={isLoading}
        error={null}
        summaryData={summaryData}
        progress={100}
        statusMessage="Analysis complete"
        currentCategory={null}
        mainDocument={null}
        onRefresh={generateSummary}
        onCancel={cancelGeneration}
      />
    </div>
  );
};

export default SmartSummaryTab;
