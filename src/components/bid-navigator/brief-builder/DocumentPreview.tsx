
import React, { useMemo } from 'react';
import { DocumentPreviewProps } from './types';
import DocumentPreviewSection from './DocumentPreviewSection';
import BIDGuardianPreview from './BIDGuardianPreview';

const DocumentPreview: React.FC<DocumentPreviewProps> = ({ activeDocType }) => {
  const documentDisplayName = useMemo(() => {
    switch (activeDocType) {
      case 'proposal': return 'Technical Proposal';
      case 'capability': return 'Capability Statement';
      case 'financial': return 'Financial Overview';
      case 'resume': return 'Team Resumes';
      default: return 'Document';
    }
  }, [activeDocType]);

  return (
    <BIDGuardianPreview documentType={documentDisplayName} />
  );
};

export default DocumentPreview;
