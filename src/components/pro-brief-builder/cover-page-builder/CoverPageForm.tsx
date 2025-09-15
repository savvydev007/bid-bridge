
import React, { useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, FileText, Calendar, User, Save, Loader2 } from 'lucide-react';
import ImageUploader from './ImageUploader';
import { CoverPageData } from './types';

interface CoverPageFormProps {
  data: CoverPageData;
  onDataChange: (data: Partial<CoverPageData>) => void;
  documentStyle: 'elegant' | 'professional' | 'standard' | 'basic';
  onSaveCoverPage: () => void;
  isSaving: boolean;
  isDataComplete: boolean;
}

const CoverPageForm: React.FC<CoverPageFormProps> = ({
  data,
  onDataChange,
  documentStyle,
  onSaveCoverPage,
  isSaving,
  isDataComplete
}) => {
  const handleInputChange = useCallback((field: keyof CoverPageData, value: string) => {
    // console.log(`Cover page field changed: ${field} = ${value}`);
    onDataChange({ [field]: value });
  }, [onDataChange]);

  const handleSave = useCallback(() => {
    // console.log('Save button clicked, data:', data);
    onSaveCoverPage();
  }, [onSaveCoverPage, data]);

  return (
    <div className="space-y-6">
      {/* Company Information */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Building className="h-4 w-4" />
            Company Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="companyName" className="text-sm font-medium">Company Name *</Label>
            <Input
              id="companyName"
              value={data.companyName}
              onChange={(e) => handleInputChange('companyName', e.target.value)}
              placeholder="Enter your company name"
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="companyAddress" className="text-sm font-medium">Company Address *</Label>
            <Textarea
              id="companyAddress"
              value={data.companyAddress}
              onChange={(e) => handleInputChange('companyAddress', e.target.value)}
              placeholder="Enter your company address"
              rows={3}
              className="mt-1"
            />
          </div>
        </CardContent>
      </Card>

      {/* Project Information */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Project Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="bidderName" className="text-sm font-medium">Agency *</Label>
            <Input
              id="bidderName"
              value={data.bidderName}
              onChange={(e) => handleInputChange('bidderName', e.target.value)}
              placeholder="Enter the agency name"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="solicitationNumber" className="text-sm font-medium">Solicitation Number *</Label>
            <Input
              id="solicitationNumber"
              value={data.solicitationNumber}
              onChange={(e) => handleInputChange('solicitationNumber', e.target.value)}
              placeholder="Enter solicitation number"
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="projectTitle" className="text-sm font-medium">Project Title *</Label>
            <Input
              id="projectTitle"
              value={data.projectTitle}
              onChange={(e) => handleInputChange('projectTitle', e.target.value)}
              placeholder="Enter project title"
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="tagline" className="text-sm font-medium">Tagline / Proposal Subtitle (Optional)</Label>
            <Input
              id="tagline"
              value={data.tagline}
              onChange={(e) => handleInputChange('tagline', e.target.value)}
              placeholder="Enter a tagline or subtitle"
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="date" className="text-sm font-medium">Date *</Label>
            <Input
              id="date"
              type="date"
              value={data.date}
              onChange={(e) => handleInputChange('date', e.target.value)}
              className="mt-1"
            />
          </div>
        </CardContent>
      </Card>

      {/* Images */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Images
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ImageUploader
            label="Company Logo"
            currentUrl={data.logoUrl}
            onImageChange={(url) => handleInputChange('logoUrl', url)}
            maxSize={2 * 1024 * 1024} // 2MB
            required
          />
          
          <ImageUploader
            label="Cover Image (Optional)"
            currentUrl={data.coverImageUrl}
            onImageChange={(url) => handleInputChange('coverImageUrl', url)}
            maxSize={2 * 1024 * 1024} // 2MB
            required={false}
          />
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-center pt-4">
        <Button
          onClick={handleSave}
          disabled={!isDataComplete || isSaving}
          className="bg-[#004aad] hover:bg-[#003a8d] text-white px-8 py-2 text-base"
        >
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Save Cover Page
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default CoverPageForm;
