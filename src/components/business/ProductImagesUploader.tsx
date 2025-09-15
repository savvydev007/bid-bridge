import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Upload, X, Plus, Pencil } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

// Define ProductImage interface locally since it's specific to this component
interface ProductImage {
  url: string;
  description?: string;
  price?: string;
}

interface ProductImagesUploaderProps {
  images: ProductImage[];
  onImagesChange: (images: ProductImage[]) => void;
  maxImages?: number;
}

const ProductImagesUploader: React.FC<ProductImagesUploaderProps> = ({
  images = [],
  onImagesChange,
  maxImages = 10
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [currentImage, setCurrentImage] = useState<ProductImage | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  
  const validateImage = (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      // Check file size (250KB = 256000 bytes)
      if (file.size > 256000) {
        toast({
          title: "Error",
          description: `Image must be smaller than 250KB. Current size: ${Math.round(file.size / 1024)}KB`,
          variant: "destructive",
        });
        resolve(false);
        return;
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Error",
          description: 'Please select a valid image file',
          variant: "destructive",
        });
        resolve(false);
        return;
      }
      
      // Check dimensions
      const img = new Image();
      img.onload = () => {
        if (img.width > 600 || img.height > 600) {
          toast({
            title: "Error",
            description: `Image dimensions must be 600x600 pixels or smaller. Current: ${img.width}x${img.height}`,
            variant: "destructive",
          });
          resolve(false);
        } else {
          resolve(true);
        }
      };
      img.onerror = () => {
        toast({
          title: "Error",
          description: 'Invalid image file',
          variant: "destructive",
        });
        resolve(false);
      };
      img.src = URL.createObjectURL(file);
    });
  };
  
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setIsValidating(true);
      
      const isValid = await validateImage(file);
      setIsValidating(false);
      
      if (isValid) {
        const fileUrl = URL.createObjectURL(file);
        
        // Add new image to the collection
        const newImage: ProductImage = {
          url: fileUrl,
          description: '',
          price: ''
        };
        
        onImagesChange([...images, newImage]);
        toast({
          title: "Success",
          description: 'Product image uploaded successfully',
        });
      }
    }
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  const handleAddClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  const handleRemoveImage = (index: number) => {
    const updatedImages = [...images];
    updatedImages.splice(index, 1);
    onImagesChange(updatedImages);
  };
  
  const handleEditImage = (index: number) => {
    setEditingIndex(index);
    setCurrentImage({...images[index]});
  };
  
  const handleSaveEdit = () => {
    if (editingIndex !== null && currentImage) {
      const updatedImages = [...images];
      updatedImages[editingIndex] = currentImage;
      onImagesChange(updatedImages);
      setEditingIndex(null);
      setCurrentImage(null);
    }
  };
  
  const handleCancelEdit = () => {
    setEditingIndex(null);
    setCurrentImage(null);
  };
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">Product Images</label>
        <div className="text-xs text-gray-500">{images.length}/{maxImages} images</div>
      </div>
      
      <div className="text-xs text-gray-500">
        Maximum per image: 600x600 pixels, 250KB
      </div>
      
      {editingIndex !== null && currentImage ? (
        <div className="border rounded-md p-4 space-y-4">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-medium">Edit Product Image</h4>
            <Button 
              variant="ghost"
              size="sm"
              className="h-8 text-red-500 hover:text-red-700 hover:bg-red-50 p-1"
              onClick={handleCancelEdit}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="md:w-1/3">
              <img
                src={currentImage.url}
                alt="Product"
                className="rounded-md w-full max-h-40 object-contain border"
              />
            </div>
            
            <div className="md:w-2/3 space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <Textarea
                  value={currentImage.description || ''}
                  onChange={(e) => setCurrentImage({
                    ...currentImage, 
                    description: e.target.value
                  })}
                  placeholder="Enter product description"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price (optional)
                </label>
                <Input
                  value={currentImage.price || ''}
                  onChange={(e) => setCurrentImage({
                    ...currentImage, 
                    price: e.target.value
                  })}
                  placeholder="$0.00"
                />
              </div>
              
              <Button 
                onClick={handleSaveEdit}
                className="bg-[#007bff] hover:bg-[#0056b3] text-white"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div key={index} className="group relative border rounded-md overflow-hidden aspect-square">
                <img
                  src={image.url}
                  alt={image.description || `Product ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex space-x-1">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 text-white hover:text-white hover:bg-blue-600"
                      onClick={() => handleEditImage(index)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 text-white hover:text-white hover:bg-red-600"
                      onClick={() => handleRemoveImage(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {image.description && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-xs p-1 truncate">
                    {image.description}
                  </div>
                )}
              </div>
            ))}
            
            {images.length < maxImages && (
              <div
                className="border-2 border-dashed rounded-md aspect-square flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50"
                onClick={handleAddClick}
              >
                <Plus className="h-8 w-8 text-gray-400" />
                <span className="mt-1 text-sm text-gray-500">Add Image</span>
                <span className="text-xs text-gray-400">Max 600x600px</span>
              </div>
            )}
          </div>
          
          {isValidating && (
            <div className="text-sm text-blue-600">Validating image...</div>
          )}
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
};

export default ProductImagesUploader;
