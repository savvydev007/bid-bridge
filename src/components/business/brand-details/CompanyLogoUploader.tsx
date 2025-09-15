
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Upload, X } from 'lucide-react';
import { useFileUpload } from '@/hooks/use-file-upload';
import { toast } from 'sonner';
import { FormValues } from '@/types/business-details';

interface CompanyLogoUploaderProps {
  form: UseFormReturn<FormValues>;
}

const CompanyLogoUploader: React.FC<CompanyLogoUploaderProps> = ({ form }) => {
  const { uploadFile, isUploading } = useFileUpload();

  const handleLogoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    // Validate file size (250KB)
    if (file.size > 256000) {
      toast.error(`Image must be smaller than 250KB. Current size: ${Math.round(file.size / 1024)}KB`);
      return;
    }

    try {
      const result = await uploadFile(file, 'profile-pictures', 'company-logos');
      form.setValue('company_logo', result.url);
      toast.success('Company logo uploaded successfully');
    } catch (error) {
      console.error('Logo upload error:', error);
      toast.error('Failed to upload company logo');
    }
  };

  const handleRemoveLogo = () => {
    form.setValue('company_logo', '');
    toast.success('Company logo removed');
  };

  const currentLogo = form.watch('company_logo');

  return (
    <FormField
      control={form.control}
      name="company_logo"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-base font-medium">Company Logo</FormLabel>
          <div className="space-y-2">
            <div className="text-xs text-gray-500 mb-2">
              Maximum: 600x600 pixels, 250KB
            </div>
            
            {currentLogo ? (
              <div className="space-y-2">
                <div className="relative border rounded-md overflow-hidden aspect-video w-full max-h-64">
                  <img
                    src={currentLogo}
                    alt="Company Logo"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      console.error('Logo failed to load:', currentLogo);
                      toast.error('Logo failed to load. Please upload a new one.');
                    }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Current logo</span>
                  <Button 
                    type="button"
                    variant="ghost" 
                    size="sm" 
                    className="h-8 text-red-500 hover:text-red-700 hover:bg-red-50 p-1"
                    onClick={handleRemoveLogo}
                  >
                    <X className="h-4 w-4 mr-1" />
                    Remove
                  </Button>
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed rounded-md p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50">
                <Upload className="h-10 w-10 text-gray-400" />
                <p className="mt-2 text-sm text-gray-500">Click to upload company logo</p>
                <p className="text-xs text-gray-400">Max 600x600px, 250KB</p>
              </div>
            )}
            
            <div className="flex items-center">
              <label htmlFor="logo-upload">
                <Button
                  type="button"
                  variant="outline"
                  className="cursor-pointer"
                  disabled={isUploading}
                  asChild
                >
                  <div>
                    <Upload className="mr-2 h-4 w-4" />
                    {isUploading ? 'Uploading...' : currentLogo ? 'Replace Logo' : 'Upload Logo'}
                  </div>
                </Button>
                <input
                  id="logo-upload"
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  disabled={isUploading}
                />
              </label>
            </div>
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default CompanyLogoUploader;
