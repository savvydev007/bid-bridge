
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';

interface PageFormattingCardProps {
  documentStyle: string;
  companyName: string;
  projectTitle: string;
  currentDate: string;
}

const PageFormattingCard: React.FC<PageFormattingCardProps> = ({
  documentStyle,
  companyName,
  projectTitle,
  currentDate
}) => {
  return (
    <Card className="border border-blue-200 bg-gradient-to-r from-blue-50 to-white">
      <CardHeader>
        <CardTitle className="text-[#004aad] flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Document Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Company:</span>
            <div className="font-medium">{companyName}</div>
          </div>
          <div>
            <span className="text-gray-600">Project:</span>
            <div className="font-medium">{projectTitle}</div>
          </div>
          <div>
            <span className="text-gray-600">Document Type:</span>
            <div className="font-medium">{projectTitle}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PageFormattingCard;
