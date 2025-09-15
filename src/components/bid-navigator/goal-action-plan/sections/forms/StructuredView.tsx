
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface FormItem {
  name: string;
  required: boolean;
  description?: string;
}

interface StructuredViewProps {
  requiredForms?: FormItem[];
  isLoading?: boolean;
}

export const StructuredView: React.FC<StructuredViewProps> = ({ 
  requiredForms = [],
  isLoading = false
}) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-20 w-full rounded-md" />
        <Skeleton className="h-20 w-full rounded-md" />
        <Skeleton className="h-20 w-full rounded-md" />
      </div>
    );
  }

  if (!requiredForms || requiredForms.length === 0) {
    return (
      <div className="p-4 border border-yellow-200 bg-yellow-50 rounded-md text-yellow-800">
        <div className="flex items-start">
          <AlertCircle className="h-5 w-5 mr-2 text-yellow-600 mt-0.5" />
          <div>
            <p className="font-medium">No required forms found</p>
            <p className="text-sm mt-1">The document doesn't appear to contain information about required forms.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {requiredForms.map((form, index) => (
        <div key={index} className="p-4 border border-gray-200 rounded-md shadow-sm bg-white">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center">
              <Badge 
                variant={form.required ? 'default' : 'outline'}
                className={
                  form.required
                    ? 'bg-[#004aad] text-white hover:bg-[#003a8d]' 
                    : 'border-blue-200 text-[#004aad]'
                }
              >
                {form.required ? 'Required' : 'Optional'}
              </Badge>
            </div>
            
            <div className="flex items-center text-xs text-gray-500">
              <CheckCircle2 className="h-4 w-4 mr-1 text-gray-400" />
              <span>Not Started</span>
            </div>
          </div>
          <h4 className="font-medium text-gray-800 mb-1">{form.name}</h4>
          {form.description && <p className="text-sm text-gray-600">{form.description}</p>}
        </div>
      ))}
    </div>
  );
};
