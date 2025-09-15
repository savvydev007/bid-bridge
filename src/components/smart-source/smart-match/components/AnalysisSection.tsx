
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { SmartMatchDocument } from '@/hooks/smart-match';
import { SmartMatchProfile } from '@/hooks/use-smart-match-profile';
import { FormDataFields } from '@/hooks/smart-match/analysis/validation';
import ProfileStep from '../steps/ProfileStep';
import UploadStep from '../steps/UploadStep';
import ErrorAlert from './ErrorAlert';
import AnalysisButton from './AnalysisButton';

interface AnalysisSectionProps {
  profile: SmartMatchProfile | null;
  formData: FormDataFields;
  isLoadingProfile: boolean;
  isSavingProfile: boolean;
  saveProfile: (profile: Partial<FormDataFields>) => Promise<boolean>;
  document: SmartMatchDocument | null;
  isLoadingDoc: boolean;
  handleFileUpload: (file: File) => Promise<void>;
  handleFormChange?: (updatedFields: Partial<FormDataFields>) => void;
  isUploading: boolean;
  uploadError: string | null;
  isAnalyzing: boolean;
  onRunAnalysis: () => Promise<void>;
}

const AnalysisSection: React.FC<AnalysisSectionProps> = ({
  profile,
  formData,
  isLoadingProfile,
  isSavingProfile,
  saveProfile,
  document,
  isLoadingDoc,
  handleFileUpload,
  handleFormChange,
  isUploading,
  uploadError,
  isAnalyzing,
  onRunAnalysis
}) => {
  return (
    <Card className="mb-6 shadow-sm">
      <CardContent className="p-6">
        <div>
          {/* Profile Section */}
          <ProfileStep
            profile={profile}
            formData={formData}
            isLoading={isLoadingProfile}
            isSaving={isSavingProfile}
            onSave={saveProfile}
            onChange={handleFormChange}
            hideSubmitButton={false}
            buttonClassName="bg-[#004aad] hover:bg-[#003a8d] text-white"
          />

          {/* Upload Section */}
          <UploadStep
            documentData={document}
            isLoadingDoc={isLoadingDoc}
            handleUpload={handleFileUpload}
            isUploading={isUploading}
            uploadError={uploadError}
          />

          {/* Run SMARTMatch Button with error display and progress bar */}
          <AnalysisButton 
            isLoading={isAnalyzing} 
            onClick={onRunAnalysis}
            error={uploadError}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default AnalysisSection;
