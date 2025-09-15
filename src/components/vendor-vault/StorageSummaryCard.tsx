
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { HardDrive, FileText } from 'lucide-react';
import { formatFileSize } from '@/lib/utils';

interface StorageSummaryCardProps {
  totalDocuments: number;
  totalBytes: number;
}

const StorageSummaryCard: React.FC<StorageSummaryCardProps> = ({
  totalDocuments,
  totalBytes
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <FileText className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Documents</p>
              <p className="text-2xl font-bold text-gray-900">{totalDocuments}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <HardDrive className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Storage Used</p>
              <p className="text-2xl font-bold text-gray-900">{formatFileSize(totalBytes)}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StorageSummaryCard;
