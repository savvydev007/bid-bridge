
import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { FileImage, Eye } from 'lucide-react';
import CoverPageForm from './CoverPageForm';
import CoverPagePreview from './CoverPagePreview';
import { CoverPageData } from './types';
import { useProposalToVendorVault } from '@/hooks/useProposalToVendorVault';
import { toast } from 'sonner';

interface CoverPageBuilderProps {
  projectId: string;
  documentStyle: 'elegant' | 'professional' | 'standard' | 'basic';
  onDataChange?: (data: CoverPageData) => void;
}

const CoverPageBuilder: React.FC<CoverPageBuilderProps> = ({
  projectId,
  documentStyle,
  onDataChange
}) => {
  const [coverPageData, setCoverPageData] = useState<CoverPageData>({
    companyName: '',
    companyAddress: '',
    solicitationNumber: '',
    bidderName: '',
    date: new Date().toISOString().split('T')[0],
    projectTitle: '',
    tagline: '',
    logoUrl: '',
    coverImageUrl: ''
  });
  const [showPreview, setShowPreview] = useState(false);
  const { saveProposalToVault, isSaving } = useProposalToVendorVault();

  // Generate a consistent storage key
  const getStorageKey = useCallback(() => {
    const key = projectId || 'default-project';
    return `cover-page-data-${key}`;
  }, [projectId]);

  // Load saved data for this project
  useEffect(() => {
    const storageKey = getStorageKey();
    // console.log('Loading cover page data from:', storageKey);
    
    try {
      const savedData = localStorage.getItem(storageKey);
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        // console.log('Loaded cover page data:', parsedData);
        setCoverPageData(parsedData);
        onDataChange?.(parsedData);
      }
    } catch (error) {
      console.error('Error loading cover page data:', error);
    }
  }, [projectId, getStorageKey]);

  // Save data to localStorage with debouncing
  useEffect(() => {
    const storageKey = getStorageKey();
    const timeoutId = setTimeout(() => {
      // console.log('Saving cover page data to:', storageKey, coverPageData);
      try {
        localStorage.setItem(storageKey, JSON.stringify(coverPageData));
        onDataChange?.(coverPageData);
      } catch (error) {
        console.error('Error saving cover page data:', error);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
  }, [coverPageData, getStorageKey, onDataChange]);

  const handleDataChange = useCallback((data: Partial<CoverPageData>) => {
    setCoverPageData(prev => {
      const newData = { ...prev, ...data };
      // console.log('Cover page data changed:', newData);
      return newData;
    });
  }, []);

  const isDataComplete = useCallback(() => {
    const required = ['companyName', 'companyAddress', 'solicitationNumber', 'bidderName', 'projectTitle'];
    return required.every(field => coverPageData[field as keyof CoverPageData]?.toString().trim() !== '');
  }, [coverPageData]);

  const handleSaveCoverPage = async () => {
    if (!isDataComplete()) {
      toast.error('Please complete all required fields before saving');
      return;
    }

    try {
      // Force save to localStorage immediately
      const storageKey = getStorageKey();
      localStorage.setItem(storageKey, JSON.stringify(coverPageData));
      // console.log('Force saved cover page data to:', storageKey);

      // Create a JSON blob with the cover page data
      const coverPageJson = JSON.stringify(coverPageData, null, 2);
      const blob = new Blob([coverPageJson], { type: 'application/json' });

      // Generate a filename with company name and solicitation number
      const fileName = `Cover Page - ${coverPageData.companyName} - ${coverPageData.solicitationNumber}`;

      const result = await saveProposalToVault({
        proposalType: 'Cover Page Template',
        solicitationNumber: coverPageData.solicitationNumber,
        agencyName: coverPageData.bidderName,
        projectTitle: coverPageData.projectTitle,
        documentBlob: blob,
        fileExtension: 'json'
      });

      if (result.success) {
        toast.success('Cover Page Saved Successfully');
        // console.log('Cover page saved to VendorVault successfully');
      }
    } catch (error) {
      console.error('Error saving cover page:', error);
      toast.error('Failed to save cover page');
    }
  };

  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileImage className="h-5 w-5 text-[#004aad]" />
            <CardTitle className="text-[#004aad] text-xl">Cover Page Builder</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Badge 
              variant={isDataComplete() ? "default" : "secondary"}
              className={isDataComplete() ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}
            >
              {isDataComplete() ? "Complete" : "Incomplete"}
            </Badge>
            <Dialog open={showPreview} onOpenChange={setShowPreview}>
              <DialogTrigger asChild>
                <button className="flex items-center gap-2 px-3 py-1 text-sm bg-[#004aad] text-white rounded-md hover:bg-[#007bff] transition-colors">
                  <Eye className="h-4 w-4" />
                  Preview Cover Page
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Cover Page Preview</DialogTitle>
                  <DialogDescription>
                    Preview of your cover page with the current document style and information.
                  </DialogDescription>
                </DialogHeader>
                <CoverPagePreview
                  data={coverPageData}
                  documentStyle={documentStyle}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <CoverPageForm
          data={coverPageData}
          onDataChange={handleDataChange}
          documentStyle={documentStyle}
          onSaveCoverPage={handleSaveCoverPage}
          isSaving={isSaving}
          isDataComplete={isDataComplete()}
        />
      </CardContent>
    </Card>
  );
};

export default CoverPageBuilder;
