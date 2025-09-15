
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';
import SmartSummaryPanel from './smart-summary/SmartSummaryPanel';

interface SolicitationDetailsPanelProps {
  documentId?: string;
  bidProjectId?: string;
}

const SolicitationDetailsPanel: React.FC<SolicitationDetailsPanelProps> = ({ 
  documentId,
  bidProjectId
}) => {
  const [smartData, setSmartData] = useState<Record<string, any>>({});
  
  // Handler for when smart summary data is generated
  const handleSmartDataGenerated = (data: Record<string, any>) => {
    setSmartData(data);
  };

  return (
    <Card className="border-[#007bff]/20">
      <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent pb-4">
        <CardTitle className="text-[#004aad] flex items-center text-lg">
          <Briefcase className="h-5 w-5 mr-2" />
          Solicitation Details
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {documentId ? (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="flex flex-col gap-6">
                <SmartSummaryPanel 
                  documentId={documentId}
                  onDataGenerated={handleSmartDataGenerated}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No solicitation document has been uploaded or selected.</p>
            <p className="text-gray-500 text-sm mt-1">Upload a document to view solicitation details.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SolicitationDetailsPanel;
