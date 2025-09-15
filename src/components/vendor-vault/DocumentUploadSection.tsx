
import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useDocumentUploadForm } from '@/hooks/use-document-upload-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import DocumentUploadForm from './upload/DocumentUploadForm';

interface DocumentUploadSectionProps {
  onUpload: (document: any) => Promise<void>;
}

const DocumentUploadSection: React.FC<DocumentUploadSectionProps> = ({ onUpload }) => {
  const {
    open,
    setOpen,
    file,
    documentName,
    documentType,
    description,
    isUploading,
    setDocumentName,
    setDocumentType,
    setDescription,
    handleFileChange,
    handleRemoveFile,
    handleSubmit
  } = useDocumentUploadForm(onUpload);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-[#007bff] hover:bg-[#ffd700] text-white hover:text-black transition-colors duration-200 gap-2">
          <Plus className="h-4 w-4" /> Upload Document
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Upload Document</DialogTitle>
        </DialogHeader>
        <DocumentUploadForm
          file={file}
          documentName={documentName}
          documentType={documentType}
          description={description}
          isUploading={isUploading}
          setDocumentName={setDocumentName}
          setDocumentType={setDocumentType}
          setDescription={setDescription}
          handleFileChange={handleFileChange}
          handleRemoveFile={handleRemoveFile}
          handleSubmit={handleSubmit}
          onCancel={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default DocumentUploadSection;
