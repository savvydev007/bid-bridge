
import React, { useState } from 'react';
import { GapSectionBase } from '../GapSectionBase';
import { GapSectionProps } from '../types';
import { StructuredView } from './StructuredView';
import { TextView } from './TextView';
import { ViewToggleButtons } from './ViewToggleButtons';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import { generateGapSectionPDF } from '../../utils/gapPdfGenerator';
import { toast } from 'sonner';

export const Section2SolicitationOverview: React.FC<GapSectionProps> = ({ 
  sectionData,
  isLoading = false,
  canEdit = false,
  mainDocument,
  onPopulateSection
}) => {
  const [view, setView] = useState<'structured' | 'text'>('structured');
  
  // Extract overview data from sectionData or use defaults
  const overviewData = sectionData?.solicitationOverview || {};
  
  // Transform the data to match the expected structure for the view components
  const viewCompatibleOverview = {
    introduction: overviewData.introduction || null,
    description: overviewData.description || null,
    timeline: overviewData.timeline || null,
    location: overviewData.location || null,
    tocData: sectionData?.tocData || []
  };

  const handlePrintToPDF = () => {
    try {
      const pdf = generateGapSectionPDF({
        sectionTitle: 'Solicitation Summary',
        projectTitle: mainDocument?.file_name || 'Unknown Project',
        data: viewCompatibleOverview
      });
      const fileName = `Solicitation_Overview_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
      toast.success('PDF generated successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate PDF. Please try again.');
    }
  };
  
  return (
    <GapSectionBase
      title="Solicitation Summary"
      sectionNumber={2}
      customContent={
        <>
          <div className="flex justify-between items-center mb-4">
            <ViewToggleButtons 
              view={view} 
              setView={setView} 
            />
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
          
          {view === 'structured' ? (
            <StructuredView overview={viewCompatibleOverview} isLoading={isLoading} />
          ) : (
            <TextView overview={viewCompatibleOverview} isLoading={isLoading} />
          )}
        </>
      }
      isLoading={isLoading}
    />
  );
};
