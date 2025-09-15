
import React from 'react';
import { StructuredViewProps } from './index';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, FileSearch } from 'lucide-react';

export const StructuredView: React.FC<StructuredViewProps> = ({ sectionData, isLoading }) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="w-full h-24" />
        <Skeleton className="w-full h-24" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden border-l-4 border-l-[#ffd700]">
        <CardContent className="p-4">
          <h3 className="font-medium text-lg text-[#004aad] mb-2 flex items-center">
            <Search className="h-5 w-5 mr-2 text-[#007bff]" />
            Research Guidance
          </h3>
          <div className="whitespace-pre-line text-sm">
            {sectionData?.pastIncumbentsInfo || "No information available about past incumbents."}
          </div>
        </CardContent>
      </Card>
      
      <Card className="overflow-hidden border-l-4 border-l-[#007bff]">
        <CardContent className="p-4">
          <h3 className="font-medium text-lg text-[#004aad] mb-2 flex items-center">
            <FileSearch className="h-5 w-5 mr-2 text-[#007bff]" />
            Key Resource Links
          </h3>
          <ul className="list-disc list-inside text-sm space-y-2 pl-2">
            <li><a href="https://sam.gov" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">beta.SAM.gov - Contract Opportunities</a></li>
            <li><a href="https://usaspending.gov" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">USAspending.gov - Federal Award Data</a></li>
            <li><a href="https://foia.gov" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">FOIA.gov - Submit Information Requests</a></li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};
