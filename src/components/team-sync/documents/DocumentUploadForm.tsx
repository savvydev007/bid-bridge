
import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { UploadCloud } from 'lucide-react';

interface DocumentUploadFormProps {
  onUpload: (file: File) => void;
  isUploading: boolean;
  isPending: boolean;
}

const DocumentUploadForm: React.FC<DocumentUploadFormProps> = ({
  onUpload,
  isUploading,
  isPending
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };
  
  const handleUpload = () => {
    if (selectedFile) {
      onUpload(selectedFile);
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };
  
  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  return (
    <div className="p-6">
      <div className="flex items-center justify-center w-full">
        <div className="flex flex-col items-center justify-center w-full rounded-lg border-2 border-dashed border-gray-300 bg-white p-6 text-center">
          <UploadCloud className="h-10 w-10 text-gray-400 mb-2" />
          <p className="text-sm text-gray-500">
            Upload resumes, certifications, or other relevant documents
          </p>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.txt,.rtf,.jpg,.jpeg,.png"
          />
          <div className="mt-4 flex flex-col sm:flex-row gap-2">
            <Button 
              type="button"
              onClick={handleButtonClick}
              variant="outline"
              className="border-[#007bff] text-[#007bff]"
            >
              Browse Files
            </Button>
            {selectedFile && (
              <Button
                type="button"
                onClick={handleUpload}
                className="bg-[#007bff] hover:bg-[#0056b3] text-white"
                disabled={isUploading || isPending}
              >
                {isUploading || isPending ? "Uploading..." : "Upload Document"}
              </Button>
            )}
          </div>
          {selectedFile && (
            <p className="mt-2 text-sm text-gray-600">
              Selected: {selectedFile.name}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentUploadForm;
