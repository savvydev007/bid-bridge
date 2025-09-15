
import React from 'react';
import { Button } from '@/components/ui/button';
import { Trash2, File, FileText } from 'lucide-react';
import { formatFileSize } from '@/lib/utils';
import { UploadedDocument } from '@/contexts/bid-navigator';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface FileItemProps {
  document: UploadedDocument;
  onRemove: (id: string) => void;
  onSelect: (id: string) => void;
  onTypeChange: (id: string, type: string) => void;
  isSelected: boolean;
  index: number;
  isSimplified?: boolean;
}

const documentTypes = [
  { value: 'RFP', label: 'RFP' },
  { value: 'RFQ', label: 'RFQ' },
  { value: 'SOW', label: 'SOW' },
  { value: 'PWS', label: 'PWS' },
  { value: 'supporting', label: 'Supporting Document' },
  { value: 'other', label: 'Other' },
];

const FileItem: React.FC<FileItemProps> = ({
  document,
  onRemove,
  onSelect,
  onTypeChange,
  isSelected,
  index,
  isSimplified = false,
}) => {
  const handleTypeChange = (value: string) => {
    onTypeChange(document.id, value);
  };

  return (
    <div
      className={`border rounded-lg p-3 transition-colors ${
        isSelected
          ? 'border-[#007bff] bg-blue-50'
          : 'border-gray-200 hover:border-gray-300'
      } ${isSimplified ? 'cursor-pointer' : ''}`}
      onClick={() => isSimplified && onSelect(document.id)}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 overflow-hidden">
          <div
            className={`p-2 rounded-full ${
              document.isMainDocument
                ? 'bg-amber-100 text-amber-600'
                : 'bg-blue-100 text-blue-600'
            }`}
          >
            {document.isMainDocument ? (
              <FileText className="h-4 w-4" />
            ) : (
              <File className="h-4 w-4" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-sm text-gray-800 truncate">
              {document.name}
            </h4>
            <div className="flex items-center text-xs text-gray-500 mt-1">
              <span className="truncate">{formatFileSize(document.size)}</span>
              <span className="mx-1">•</span>
              <span>
                {document.isMainDocument ? 'Main Document' : 'Supporting Doc'}
              </span>
            </div>
          </div>
        </div>

        {!isSimplified && (
          <div className="flex items-center">
            <div className="pr-2">
              <Select
                onValueChange={handleTypeChange}
                defaultValue={document.type || 'other'}
              >
                <SelectTrigger className="h-8 px-2 w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {documentTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="text-gray-400 hover:text-red-500"
              onClick={(e) => {
                e.stopPropagation();
                onRemove(document.id);
              }}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      {/* Removed the "Selected" button section that was here */}
    </div>
  );
};

export default FileItem;
