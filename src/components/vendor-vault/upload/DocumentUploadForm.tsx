
import React from 'react';
import { LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DialogFooter } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DOCUMENT_TYPES } from '@/constants/vendor-vault';
import FileUploadZone from './FileUploadZone';
import FilePreview from './FilePreview';

interface DocumentUploadFormProps {
  file: File | null;
  documentName: string;
  documentType: string;
  description: string;
  isUploading: boolean;
  setDocumentName: (name: string) => void;
  setDocumentType: (type: string) => void;
  setDescription: (description: string) => void;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleRemoveFile: () => void;
  handleSubmit: () => Promise<void>;
  onCancel: () => void;
}

const DocumentUploadForm: React.FC<DocumentUploadFormProps> = ({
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
  handleSubmit,
  onCancel
}) => {
  return (
    <div className="space-y-4 py-4 bg-white">
      <div className="space-y-2">
        <Label htmlFor="document-name">Document Name</Label>
        <Input
          id="document-name"
          placeholder="Enter document name"
          value={documentName}
          onChange={(e) => setDocumentName(e.target.value)}
          className="border-[#007bff]/20"
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="document-type">Document Type</Label>
        <Select value={documentType || undefined} onValueChange={setDocumentType}>
          <SelectTrigger id="document-type" className="border-[#007bff]/20">
            <SelectValue placeholder="Select document type" />
          </SelectTrigger>
          <SelectContent className="bg-white">
            {DOCUMENT_TYPES.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="document-description">Description (Optional)</Label>
        <Input
          id="document-description"
          placeholder="Enter a brief description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border-[#007bff]/20"
        />
      </div>
      
      <div className="space-y-2">
        <Label>Upload File</Label>
        {file ? (
          <FilePreview file={file} onRemove={handleRemoveFile} />
        ) : (
          <FileUploadZone onFileChange={handleFileChange} />
        )}
      </div>
      
      <DialogFooter>
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button 
          disabled={isUploading || !file || !documentType} 
          onClick={handleSubmit}
          className="bg-[#007bff] hover:bg-[#0056b3]"
        >
          {isUploading ? (
            <><LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> Uploading...</>
          ) : (
            <>Upload Document</>
          )}
        </Button>
      </DialogFooter>
    </div>
  );
};

export default DocumentUploadForm;
