
import React from 'react';
import { Editor } from '@tiptap/react';
import { ImageIcon, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { useFileUpload } from '@/hooks/use-file-upload';
import { toast } from 'sonner';

interface ImageUploadSectionProps {
  editor: Editor | null;
  showImageDialog: boolean;
  setShowImageDialog: (show: boolean) => void;
  imageUrl: string;
  setImageUrl: (url: string) => void;
  handleAddImage: () => void;
}

const validateImageDimensions = (file: File): Promise<boolean> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const isValid = img.width <= 1200 && img.height <= 1200;
      if (!isValid) {
        toast.error('Image dimensions must be 1200x1200 pixels or smaller');
      }
      resolve(isValid);
    };
    img.onerror = () => {
      toast.error('Invalid image file');
      resolve(false);
    };
    img.src = URL.createObjectURL(file);
  });
};

const ImageUploadSection: React.FC<ImageUploadSectionProps> = ({
  editor,
  showImageDialog,
  setShowImageDialog,
  imageUrl,
  setImageUrl,
  handleAddImage
}) => {
  const { uploadFile, isUploading } = useFileUpload();

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !editor) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size must be less than 5MB');
      return;
    }

    // Validate image dimensions
    const isValidDimensions = await validateImageDimensions(file);
    if (!isValidDimensions) {
      return;
    }

    try {
      const result = await uploadFile(file, 'documents', 'images');
      editor.chain().focus().setImage({ src: result.url }).run();
      setShowImageDialog(false);
      toast.success('Image uploaded successfully');
    } catch (error) {
      console.error('Image upload error:', error);
      toast.error('Failed to upload image');
    }
  };

  return (
    <Popover open={showImageDialog} onOpenChange={setShowImageDialog}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
        >
          <ImageIcon className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-4">
          <h4 className="font-medium">Add Image</h4>
          
          {/* File Upload */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Upload Image</label>
            <div className="flex items-center gap-2">
              <Input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={isUploading}
                className="flex-1"
              />
              <Button
                size="sm"
                variant="outline"
                disabled={isUploading}
                onClick={() => {
                  const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
                  fileInput?.click();
                }}
              >
                <Upload className="h-4 w-4" />
              </Button>
            </div>
            {isUploading && (
              <p className="text-xs text-gray-500">Uploading...</p>
            )}
            <p className="text-xs text-gray-500">
              Maximum size: 1200x1200 pixels, 5MB
            </p>
          </div>
          
          {/* URL Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Or enter image URL</label>
            <Input
              placeholder="Enter image URL"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleAddImage();
                }
              }}
            />
          </div>
          
          <div className="flex gap-2">
            <Button size="sm" onClick={handleAddImage} disabled={!imageUrl}>Add from URL</Button>
            <Button size="sm" variant="outline" onClick={() => setShowImageDialog(false)}>Cancel</Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ImageUploadSection;
