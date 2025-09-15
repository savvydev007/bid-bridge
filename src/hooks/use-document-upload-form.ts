
import { useState } from 'react';
import { useVendorVaultUpload } from './use-vendor-vault-upload';

export const useDocumentUploadForm = (onUpload: (document: any) => Promise<void>) => {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [documentName, setDocumentName] = useState('');
  const [documentType, setDocumentType] = useState('');
  const [description, setDescription] = useState('');
  
  const { uploadDocument, isUploading } = useVendorVaultUpload();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      // Auto-populate document name from file name if not already set
      if (!documentName) {
        const fileName = selectedFile.name.split('.')[0];
        setDocumentName(fileName);
      }
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
  };

  const handleSubmit = async () => {
    if (!file || !documentType) {
      console.warn('Missing required fields:', { file: !!file, documentType });
      return;
    }

    // console.log('Submitting document upload:', { name: documentName, type: documentType });

    try {
      const result = await uploadDocument({
        file,
        name: documentName,
        type: documentType,
        description
      });

      if (result.success && result.document) {
        // Call the parent callback to refresh the documents list
        await onUpload(result.document);
        
        // Reset form and close dialog on success
        setFile(null);
        setDocumentName('');
        setDocumentType('');
        setDescription('');
        setOpen(false);
      }
    } catch (error) {
      console.error('Error in handleSubmit:', error);
    }
  };

  return {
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
  };
};
