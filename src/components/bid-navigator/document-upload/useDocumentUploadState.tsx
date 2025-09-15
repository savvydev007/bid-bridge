
import { useState, useEffect } from 'react';
import { useBidNavigator } from '@/contexts/bid-navigator';

export const useDocumentUploadState = () => {
  const [networkError, setNetworkError] = useState(false);
  const [uploadingMainDocument, setUploadingMainDocument] = useState(false);
  const [showStorageNotice, setShowStorageNotice] = useState(false);
  
  const {
    uploadedDocuments,
    selectedRfpDocument
  } = useBidNavigator();
  
  // Reset network error state when component mounts
  useEffect(() => {
    setNetworkError(false);
  }, []);
  
  // Show saved documents notification if documents were loaded from storage
  useEffect(() => {
    // If we have documents loaded from localStorage, show a notification
    if (uploadedDocuments.length > 0) {
      setShowStorageNotice(true);

      // Hide the notice after a few seconds
      const timer = setTimeout(() => {
        setShowStorageNotice(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [uploadedDocuments.length]);

  return {
    networkError,
    uploadingMainDocument,
    showStorageNotice,
    setNetworkError,
    setUploadingMainDocument,
    bidNavigatorContext: {
      uploadedDocuments,
      selectedRfpDocument
    }
  };
};
