
import React, { useState } from 'react';
import { useTeamDocuments } from '@/hooks/use-team-documents';
import { useFileUpload } from '@/hooks/use-file-upload';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import DocumentUploadForm from './documents/DocumentUploadForm';
import DocumentsList from './documents/DocumentsList';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FileText, Upload } from 'lucide-react';

interface DocumentsSectionProps {
  teamMemberId: string | null;
}

const DocumentsSection: React.FC<DocumentsSectionProps> = ({ teamMemberId }) => {
  const { uploadFile, isUploading } = useFileUpload();
  const {
    documents,
    isLoading,
    documentName,
    setDocumentName,
    documentType, 
    setDocumentType,
    addDocument,
    updateDocumentName,
    deleteDocument
  } = useTeamDocuments(teamMemberId);
  
  const handleUpload = async (file: File) => {
    if (!teamMemberId) return;
    await addDocument.mutateAsync(file);
  };

  if (!teamMemberId) {
    return (
      <Card className="border-[#007bff]/30">
        <CardHeader>
          <CardTitle className="text-[#004aad] flex items-center gap-2">
            <FileText className="h-5 w-5" /> Documents & Resume Management
          </CardTitle>
          <CardDescription>
            Manage your team's important documents in one place
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert className="bg-yellow-50 border-yellow-200">
            <FileText className="h-4 w-4 text-yellow-600" />
            <AlertTitle className="text-yellow-700">Action Required</AlertTitle>
            <AlertDescription className="text-yellow-600">
              Please save the basic information first to add documents.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-[#007bff]/30">
      <CardHeader>
        <CardTitle className="text-[#004aad] flex items-center gap-2">
          <FileText className="h-5 w-5" /> Documents & Resume Management
        </CardTitle>
        <CardDescription>
          Upload resumes, portfolios, and compliance documents for your team
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-blue-50/40 rounded-lg border border-[#007bff]/20">
          <DocumentUploadForm 
            onUpload={handleUpload}
            isUploading={isUploading}
            isPending={addDocument.isPending}
          />
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-medium mb-3 text-[#004aad] flex items-center gap-2">
            <Upload className="h-4 w-4" /> Uploaded Documents
          </h3>
          <DocumentsList
            documents={documents}
            isLoading={isLoading}
            onRename={(id, name) => updateDocumentName.mutate({ id, name })}
            onDelete={(id) => deleteDocument.mutate(id)}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default DocumentsSection;
