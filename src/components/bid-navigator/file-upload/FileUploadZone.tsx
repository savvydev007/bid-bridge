
import React, { useRef, useState } from 'react';
import { Upload, File, FileUp, AlertCircle, LoaderCircle } from 'lucide-react';
import { MAX_FILE_SIZE, ALLOWED_FILE_TYPES } from './file-validation';
import { formatFileSize } from '@/lib/utils';

interface FileUploadZoneProps {
  onFileChange: (files: FileList | null) => void;
  onDragOver: (event: React.DragEvent) => void;
  onDrop: (event: React.DragEvent) => void;
  isForMainDocument?: boolean;
  isUploading?: boolean;
}

const FileUploadZone: React.FC<FileUploadZoneProps> = ({
  onFileChange,
  onDragOver,
  onDrop,
  isForMainDocument = false,
  isUploading = false
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  
  // Handle clicking on the upload zone
  const handleClick = () => {
    if (isUploading) return;
    // Make sure we explicitly focus and click the input
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  const handleDragOver = (e: React.DragEvent) => {
    if (isUploading) return;
    e.preventDefault(); // Prevent refresh
    setIsDragOver(true);
    onDragOver(e);
  };
  
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault(); // Prevent refresh
    setIsDragOver(false);
  };
  
  const handleDrop = (e: React.DragEvent) => {
    if (isUploading) return;
    e.preventDefault(); // Prevent refresh
    setIsDragOver(false);
    onDrop(e);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFileChange(e.target.files);
    // Reset the input value to allow selecting the same file again
    e.target.value = '';
  };
  
  return (
    <div 
      className={`border-2 border-dashed rounded-lg p-4 md:p-6 flex flex-col items-center justify-center transition-all 
        ${isUploading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}
        ${isDragOver 
          ? 'border-[#007bff] bg-[#f0f7ff]' 
          : isForMainDocument 
            ? 'border-[#ffd700]/70 hover:border-[#ffd700] bg-[#fffbeb]' 
            : 'border-[#007bff]/30 hover:border-[#007bff]/50 bg-[#f8f9fa]'
        }`}
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      aria-label={isForMainDocument ? "Upload main solicitation document" : "Upload supporting documents"}
      role="button" 
      tabIndex={0}
    >
      {isUploading ? (
        <div className="flex flex-col items-center">
          <LoaderCircle className="h-6 w-6 md:h-8 md:w-8 text-[#007bff] animate-spin mb-2 md:mb-4" />
          <p className="text-xs md:text-sm text-gray-500">Processing document...</p>
        </div>
      ) : (
        <>
          <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full ${isForMainDocument ? 'bg-[#fffbeb]' : 'bg-[#f1f7ff]'} flex items-center justify-center mb-3 md:mb-4`}>
            {isDragOver 
              ? <FileUp className={`h-6 w-6 md:h-8 md:w-8 ${isForMainDocument ? 'text-[#eab308]' : 'text-[#007bff]'}`} /> 
              : <Upload className={`h-6 w-6 md:h-8 md:w-8 ${isForMainDocument ? 'text-[#eab308]' : 'text-[#007bff]'}`} />
            }
          </div>
          
          <h3 className="text-base md:text-lg font-medium text-gray-700 mb-1">
            {isForMainDocument ? 'Upload Main Document' : 'Upload Supporting Documents'}
          </h3>
          <p className="text-xs md:text-sm text-gray-500 text-center mb-2">
            {isDragOver ? 'Drop files to upload!' : 'Drop your files here, or tap to browse'}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-1 md:gap-2 mb-3 md:mb-4">
            <div className="flex items-center">
              <File className="h-3 w-3 md:h-4 md:w-4 text-[#007bff] mr-1" />
              <span className="text-xs text-gray-600">Accepts: {ALLOWED_FILE_TYPES.join(', ')}</span>
            </div>
            <span className="hidden sm:inline text-gray-400">•</span>
            <span className="text-xs text-gray-600">Max: {formatFileSize(MAX_FILE_SIZE)}</span>
          </div>
          
          <div className={`${isForMainDocument ? 'bg-amber-50 border-amber-200' : 'bg-blue-50 border-blue-200'} border p-2 rounded-md flex items-start gap-2 mt-1 md:mt-2 max-w-xs md:max-w-md text-xs md:text-sm`}>
            <AlertCircle className={`h-3 w-3 md:h-4 md:w-4 ${isForMainDocument ? 'text-amber-500' : 'text-blue-500'} mt-0.5 flex-shrink-0`} />
            <p className={`${isForMainDocument ? 'text-amber-700' : 'text-blue-700'}`}>
              {isForMainDocument 
                ? 'Upload the main solicitation document only. This is required for analysis.' 
                : 'Upload any supporting documents for this project.'}
            </p>
          </div>
        </>
      )}
      
      <input 
        ref={fileInputRef} 
        type="file" 
        className="hidden" 
        onChange={handleFileInputChange} 
        accept={ALLOWED_FILE_TYPES.map(type => `.${type}`).join(',')} 
        multiple={!isForMainDocument}
        aria-label={isForMainDocument ? "Upload main solicitation document" : "Upload supporting documents"}
        disabled={isUploading}
      />
    </div>
  );
};

export default FileUploadZone;
