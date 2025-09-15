import React from 'react';
import { useSmartMatchPageState } from './hooks/useSmartMatchPageState';
import { useAuth } from '@/contexts/auth-context';
import SMARTMatchHeader from './SMARTMatchHeader';
import AnalysisSection from './components/AnalysisSection';
import AnalysisResults from './components/AnalysisResults';
import InfoCards from './components/InfoCards';
import AuthenticationRequired from './components/AuthenticationRequired';
import { Card, CardContent } from '@/components/ui/card';
import { InfoIcon } from 'lucide-react';
const SMARTMatchPage: React.FC = () => {
  const {
    user
  } = useAuth();
  const {
    profile,
    formData,
    selectedDocument,
    uploadError,
    result,
    isLoadingProfile,
    isSavingProfile,
    isLoadingDoc,
    isUploading,
    isAnalyzing,
    handleDocumentUpload,
    handleFormDataChange,
    handleRunAnalysis,
    handleStartOver,
    handleProfileSave
  } = useSmartMatchPageState();

  // Show authentication required if user is not signed in
  if (!user) {
    return <div className="container mx-auto px-4 py-6">
        <SMARTMatchHeader />
        <AuthenticationRequired />
      </div>;
  }
  return <div className="container mx-auto px-4 py-6">
      <SMARTMatchHeader />
      
      {/* Best Practices Tip Box with larger font */}
      <Card className="mb-6 border-l-4 border-l-[#007bff] bg-blue-50">
        <CardContent className="p-4">
          <div className="flex items-start">
            <InfoIcon className="h-6 w-6 text-[#004aad] mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-medium text-[#004aad] mb-1 text-lg">Tip for Better Results:</h3>
              <p className="text-base text-zinc-950">
                The more specific you are, the smarter your match. To get the most accurate analysis, provide as much detail as possible in your company profile — especially in your Services Offered, Certifications, Work Type, and Preferred Locations. The SMARTMatch engine uses this information to semantically compare your capabilities with each opportunity. Clear, detailed inputs lead to better-aligned matches and stronger bid insights.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="mt-6">
        <AnalysisSection profile={profile} formData={formData} isLoadingProfile={isLoadingProfile} isSavingProfile={isSavingProfile} saveProfile={handleProfileSave} handleFormChange={handleFormDataChange} document={selectedDocument} isLoadingDoc={isLoadingDoc} handleFileUpload={handleDocumentUpload} isUploading={isUploading} uploadError={uploadError} isAnalyzing={isAnalyzing} onRunAnalysis={handleRunAnalysis} />
        
        {/* Show analysis results when available */}
        {result && <AnalysisResults result={result} onStartOver={handleStartOver} />}
        
        {/* Only show info cards if there's no result showing */}
        {!result && <InfoCards />}
      </div>
    </div>;
};
export default SMARTMatchPage;