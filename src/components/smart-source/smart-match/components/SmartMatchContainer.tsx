
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/contexts/auth-context';
import SMARTMatchHeader from '../SMARTMatchHeader';
import AnalysisSection from './AnalysisSection';
import AnalysisResults from './AnalysisResults';
import AuthenticationRequired from './AuthenticationRequired';
import { useSmartMatchPageState } from '../hooks/useSmartMatchPageState';

const SmartMatchContainer: React.FC = () => {
  const { user } = useAuth();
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
    return (
      <div className="container mx-auto px-4 py-6">
        <SMARTMatchHeader />
        <AuthenticationRequired />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <SMARTMatchHeader />
      <div className="my-6">
        {/* Analysis Section */}
        <AnalysisSection
          profile={profile}
          formData={formData}
          isLoadingProfile={isLoadingProfile}
          isSavingProfile={isSavingProfile}
          saveProfile={handleProfileSave}
          handleFormChange={handleFormDataChange}
          document={selectedDocument}
          isLoadingDoc={isLoadingDoc}
          handleFileUpload={handleDocumentUpload}
          isUploading={isUploading}
          uploadError={uploadError}
          isAnalyzing={isAnalyzing}
          onRunAnalysis={handleRunAnalysis}
        />
        
        {/* Results Section */}
        {result && (
          <AnalysisResults 
            result={result} 
            onStartOver={handleStartOver} 
          />
        )}
      </div>
    </div>
  );
};

export default SmartMatchContainer;
