
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { HardDrive, FileText, Briefcase } from 'lucide-react';
import { Document } from '@/types/vendor-vault';

interface TotalStorageCardProps {
  documents: Document[];
  isLoading: boolean;
}

const TotalStorageCard: React.FC<TotalStorageCardProps> = ({ documents, isLoading }) => {
  // Calculate storage statistics
  const storageStats = React.useMemo(() => {
    if (!documents || documents.length === 0) {
      return {
        totalBytes: 0,
        totalMB: 0,
        proposalBytes: 0,
        proposalMB: 0,
        otherBytes: 0,
        otherMB: 0,
        proposalCount: 0,
        otherCount: 0
      };
    }

    const proposalDocs = documents.filter(doc => 
      doc.type.toLowerCase().includes('proposal')
    );
    const otherDocs = documents.filter(doc => 
      !doc.type.toLowerCase().includes('proposal')
    );

    const proposalBytes = proposalDocs.reduce((sum, doc) => sum + doc.fileSize, 0);
    const otherBytes = otherDocs.reduce((sum, doc) => sum + doc.fileSize, 0);
    const totalBytes = proposalBytes + otherBytes;

    return {
      totalBytes,
      totalMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
      proposalBytes,
      proposalMB: Number((proposalBytes / (1024 * 1024)).toFixed(2)),
      otherBytes,
      otherMB: Number((otherBytes / (1024 * 1024)).toFixed(2)),
      proposalCount: proposalDocs.length,
      otherCount: otherDocs.length
    };
  }, [documents]);

  const formatSize = (mb: number) => {
    if (mb < 1) {
      return `${(mb * 1024).toFixed(1)} KB`;
    }
    return `${mb.toFixed(2)} MB`;
  };

  if (isLoading) {
    return (
      <Card className="border-[#007bff]/20 bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#007bff]"></div>
            <span className="ml-2 text-gray-500">Loading storage info...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      <Card className="border-[#007bff]/20 bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#007bff]/10 rounded-lg">
                <HardDrive className="h-5 w-5 text-[#004aad]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#004aad]">
                  Total Storage Used: {formatSize(storageStats.totalMB)}
                </h3>
                <p className="text-sm text-gray-600">
                  Across {documents.length} document{documents.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>

            {/* Storage Breakdown */}
            <div className="flex gap-6 text-sm">
              {storageStats.proposalCount > 0 && (
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-green-600" />
                  <div className="text-center">
                    <div className="font-medium text-gray-700">
                      {formatSize(storageStats.proposalMB)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {storageStats.proposalCount} Proposal{storageStats.proposalCount !== 1 ? 's' : ''}
                    </div>
                  </div>
                </div>
              )}
              
              {storageStats.otherCount > 0 && (
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <div className="text-center">
                    <div className="font-medium text-gray-700">
                      {formatSize(storageStats.otherMB)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {storageStats.otherCount} Other{storageStats.otherCount !== 1 ? 's' : ''}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Progress Bar (optional visual) */}
          {storageStats.totalMB > 0 && (
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-[#007bff] to-[#004aad] h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${Math.min((storageStats.totalMB / 100) * 100, 100)}%` // Adjust scale as needed
                  }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Used: {formatSize(storageStats.totalMB)}</span>
                <span className="text-gray-400">Storage growing with your business</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Storage Notice */}
      <div className="text-sm text-gray-600 bg-blue-50/50 p-3 rounded-lg border border-blue-100">
        <p>
          <strong>Storage Notice:</strong> The total storage available depends on your subscription plan. Check your plan details to see how many megabytes you're allowed.
        </p>
      </div>
    </div>
  );
};

export default TotalStorageCard;
