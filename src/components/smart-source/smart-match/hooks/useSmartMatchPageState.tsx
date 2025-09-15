
import React, { useState, useCallback } from 'react';
import { FormDataFields } from '@/hooks/smart-match/analysis/validation';
import { SmartMatchDocument } from '@/hooks/smart-match';
import { useSmartMatchProfile } from '@/hooks/use-smart-match-profile';
import { useSmartMatchAnalysis } from '@/hooks/smart-match/analysis';
import { useSmartMatchDocuments } from '@/hooks/smart-match/documents';

export const useSmartMatchPageState = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormDataFields>({
    companyDescription: '',
    servicesOffered: '',
    workType: '',
    preferredLocations: [],
    certifications: []
  });

  const { 
    profile, 
    isLoading: isLoadingProfile, 
    saveProfile, 
    isSaving: isSavingProfile 
  } = useSmartMatchProfile();

  const { 
    documents, 
    selectedDocument, 
    isLoading: isLoadingDoc, 
    uploadDocument, 
    deleteDocument,
    isUploading, 
    uploadError 
  } = useSmartMatchDocuments();

  const { 
    runAnalysis, 
    result, 
    isAnalyzing, 
    error: analysisError 
  } = useSmartMatchAnalysis();

  // Update form data when profile loads
  const updateFormDataFromProfile = useCallback(() => {
    if (profile) {
      setFormData({
        companyDescription: profile.companyDescription || '',
        servicesOffered: profile.servicesOffered || '',
        workType: profile.workType || '',
        preferredLocations: profile.preferredLocations || [],
        certifications: profile.certifications || []
      });
    }
  }, [profile]);

  // Handle form data changes
  const handleFormDataChange = useCallback((updatedFields: Partial<FormDataFields>) => {
    setFormData(prevData => ({
      ...prevData,
      ...updatedFields
    }));
  }, []);

  // Handle profile save
  const handleProfileSave = useCallback(async (data: Partial<FormDataFields>) => {
    const success = await saveProfile(data);
    if (success) {
      updateFormDataFromProfile();
    }
    return success;
  }, [saveProfile, updateFormDataFromProfile]);

  // Handle document upload
  const handleDocumentUpload = useCallback(async (file: File) => {
    await uploadDocument(file);
  }, [uploadDocument]);

  // Handle document deletion
  const handleDocumentDelete = useCallback(async () => {
    if (selectedDocument) {
      await deleteDocument(selectedDocument.id);
    }
  }, [selectedDocument, deleteDocument]);

  // Navigate to next step
  const goToNextStep = useCallback(() => {
    setCurrentStep(prev => Math.min(prev + 1, 3));
  }, []);

  // Navigate to previous step
  const goToPreviousStep = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  }, []);

  // Handle analysis execution
  const handleRunAnalysis = useCallback(async () => {
    if (!selectedDocument) return;
    
    // Use the latest form data for analysis
    await runAnalysis(formData, selectedDocument);
  }, [formData, selectedDocument, runAnalysis]);

  // Start over - reset to step 1
  const handleStartOver = useCallback(() => {
    setCurrentStep(1);
    // Don't reset form data, just navigation
  }, []);

  // Initialize form data from profile when profile loads
  React.useEffect(() => {
    updateFormDataFromProfile();
  }, [updateFormDataFromProfile]);

  return {
    // State
    currentStep,
    formData,
    
    // Profile data
    profile,
    isLoadingProfile,
    isSavingProfile,
    
    // Document data
    documents,
    selectedDocument,
    isLoadingDoc,
    isUploading,
    uploadError,
    
    // Analysis data
    result,
    isAnalyzing,
    analysisError,
    
    // Actions
    setCurrentStep,
    handleFormDataChange,
    handleProfileSave,
    handleDocumentUpload,
    handleDocumentDelete,
    goToNextStep,
    goToPreviousStep,
    handleRunAnalysis,
    handleStartOver
  };
};
