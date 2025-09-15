
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Upload, X } from 'lucide-react';
import { useFileUpload } from '@/hooks/use-file-upload';
import { toast } from 'sonner';

interface ImageUploaderProps {
  label: string;
  currentUrl: string;
  onImageChange: (url: string) => void;
  maxSize: number;
  required?: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
  label,
  currentUrl,
  onImageChange,
  maxSize,
  required = false
}) => {
  const { uploadFile, isUploading } = useFileUpload();

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Upload failed. File must be in PNG or JPG format.');
      return;
    }

    // Check for specific image formats
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];
    if (!allowedTypes.includes(file.type.toLowerCase())) {
      toast.error('Upload failed. File must be in PNG or JPG format.');
      return;
    }

    try {
      const result = await uploadFile(file, 'documents', 'cover-page-images', maxSize);
      onImageChange(result.url);
      toast.success(`${label} uploaded successfully`);
    } catch (error) {
      console.error('Image upload error:', error);
      toast.error(`Upload failed. Please try again or check your file format and size.`);
    }
  };

  const handleRemoveImage = () => {
    onImageChange('');
    toast.success(`${label} removed`);
  };

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </Label>
      
      {currentUrl ? (
        <div className="space-y-2">
          <div className="relative border rounded-lg p-2 bg-gray-50">
            <img
              src={currentUrl}
              alt={label}
              className="h-20 w-auto object-contain mx-auto"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRemoveImage}
              className="absolute top-1 right-1 h-6 w-6 p-0 bg-red-100 hover:bg-red-200"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Input
            type="file"
            accept="image/png,image/jpeg,image/jpg"
            onChange={handleImageUpload}
            disabled={isUploading}
            className="hidden"
            id={`${label}-upload`}
          />
          <Label
            htmlFor={`${label}-upload`}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 transition-colors"
          >
            <Upload className="h-4 w-4" />
            {isUploading ? 'Uploading...' : `Upload ${label}`}
          </Label>
        </div>
      )}
      
      <p className="text-xs text-gray-500">
        Maximum size: {maxSize / (1024 * 1024)}MB, Formats: PNG, JPG
      </p>
    </div>
  );
};

export default ImageUploader;
