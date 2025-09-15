
import React from 'react';
import FileUploadZone from '../file-upload/FileUploadZone';

interface UploadSectionsProps {
  handleMainDocumentUpload: (files: FileList | null) => Promise<void>;
  handleDragOver: (e: React.DragEvent) => void;
  handleDrop: (e: React.DragEvent) => void;
  handleFileUpload: (files: FileList | null) => Promise<void>;
  uploadingMainDocument: boolean;
  isUploading: boolean;
}

const UploadSections: React.FC<UploadSectionsProps> = ({
  handleMainDocumentUpload,
  handleDragOver,
  handleDrop,
  handleFileUpload,
  uploadingMainDocument,
  isUploading
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
        <h3 className="font-medium text-[#004aad] mb-2 text-base md:text-lg">Upload Main Solicitation Document</h3>
        <FileUploadZone 
          onFileChange={handleMainDocumentUpload} 
          onDragOver={handleDragOver} 
          onDrop={e => {
            e.preventDefault();
            handleMainDocumentUpload(e.dataTransfer.files);
          }} 
          isForMainDocument={true}
          isUploading={uploadingMainDocument}
        />
      </div>
    </div>
  );
};

export default UploadSections;
