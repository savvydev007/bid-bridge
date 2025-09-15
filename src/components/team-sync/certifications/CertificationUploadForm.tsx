
import React from 'react';
import { Plus } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface CertificationUploadFormProps {
  certName: string;
  setCertName: (value: string) => void;
  expirationDate: Date | undefined;
  setExpirationDate: (value: Date | undefined) => void;
  isUploading: boolean;
  isPending: boolean;
  onUpload: (file: File) => Promise<void>;
}

const CertificationUploadForm: React.FC<CertificationUploadFormProps> = ({ 
  certName, 
  setCertName, 
  expirationDate, 
  setExpirationDate, 
  isUploading, 
  isPending, 
  onUpload 
}) => {
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !certName) return;
    
    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      toast.error('Invalid file type', {
        description: 'Please upload PDF or DOCX file only'
      });
      return;
    }
    
    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB in bytes
    if (file.size > maxSize) {
      toast.error('File too large', {
        description: 'Maximum file size is 10MB'
      });
      return;
    }
    
    try {
      await onUpload(file);
    } catch (error) {
      console.error('Error in certification upload flow:', error);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-2">
          <label className="block text-sm font-medium mb-1" htmlFor="cert-name">
            Certification Name *
          </label>
          <Input
            id="cert-name"
            placeholder="Enter certification name"
            value={certName}
            onChange={(e) => setCertName(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Expiration Date
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !expirationDate && "text-muted-foreground"
                )}
              >
                <Calendar className="mr-2 h-4 w-4" />
                {expirationDate ? format(expirationDate, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={expirationDate}
                onSelect={setExpirationDate}
                initialFocus
                className={cn("p-3 pointer-events-auto")}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium mb-1">
          Upload File (PDF, DOCX, max 10MB) *
        </label>
        <div className="flex items-center">
          <label htmlFor="cert-upload">
            <Button
              variant="outline"
              className="cursor-pointer"
              disabled={!certName || isUploading || isPending}
              asChild
            >
              <div>
                <Plus className="mr-2 h-4 w-4" />
                {isUploading || isPending ? 'Uploading...' : 'Upload File'}
              </div>
            </Button>
            <input
              id="cert-upload"
              type="file"
              className="hidden"
              accept=".pdf,.docx"
              onChange={handleUpload}
              disabled={!certName || isUploading || isPending}
            />
          </label>
        </div>
      </div>
    </>
  );
};

export default CertificationUploadForm;
