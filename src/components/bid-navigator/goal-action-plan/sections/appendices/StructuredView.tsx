
import React from 'react';
import { FileText, FileArchive, LayoutTemplate, FileImage } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { StructuredViewProps } from './index';

export const StructuredView: React.FC<StructuredViewProps> = ({ 
  sectionData,
  isLoading = false
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 mt-4">
        <Skeleton className="h-60 w-full" />
      </div>
    );
  }

  // Extract appendix items from TOC
  const appendixItems = sectionData?.tocData?.filter((item: any) => 
    item.title?.toLowerCase().includes('appendix') || 
    item.title?.toLowerCase().includes('attachment') ||
    item.title?.toLowerCase().includes('exhibit') ||
    item.section?.toLowerCase().includes('appendix') ||
    item.section?.toLowerCase().includes('attach')
  ) || [];

  // Group items by type
  const appendices = appendixItems.filter((item: any) => 
    item.title?.toLowerCase().includes('appendix') || 
    item.section?.toLowerCase().includes('appendix')
  );
  
  const attachments = appendixItems.filter((item: any) => 
    item.title?.toLowerCase().includes('attachment') || 
    item.section?.toLowerCase().includes('attach')
  );
  
  const exhibits = appendixItems.filter((item: any) => 
    item.title?.toLowerCase().includes('exhibit')
  );
  
  const other = appendixItems.filter((item: any) => 
    !item.title?.toLowerCase().includes('appendix') && 
    !item.section?.toLowerCase().includes('appendix') &&
    !item.title?.toLowerCase().includes('attachment') && 
    !item.section?.toLowerCase().includes('attach') &&
    !item.title?.toLowerCase().includes('exhibit')
  );

  if (appendixItems.length === 0) {
    return (
      <div className="flex items-start gap-2 mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <FileText className="text-yellow-600 h-5 w-5 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="font-medium text-yellow-800">No Reference Materials Identified</h4>
          <p className="text-sm text-yellow-700 mt-1">
            No specific appendices or reference materials could be extracted from the document table of contents.
            Please review the original RFP for any supplementary materials.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 mt-4">
      {appendices.length > 0 && (
        <Card className="border border-blue-100 shadow-sm">
          <CardHeader className="bg-blue-50 p-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-[#004aad]">
              <FileText className="h-4 w-4" />
              <span>Appendices</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <ul className="space-y-2">
              {appendices.map((item: any, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <FileText className="h-4 w-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      {item.section ? `${item.section}: ` : ''}{item.title}
                    </p>
                    {item.page && (
                      <p className="text-xs text-gray-500">Page: {item.page}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {attachments.length > 0 && (
        <Card className="border border-blue-100 shadow-sm">
          <CardHeader className="bg-blue-50 p-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-[#004aad]">
              <FileArchive className="h-4 w-4" />
              <span>Attachments</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <ul className="space-y-2">
              {attachments.map((item: any, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <FileArchive className="h-4 w-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      {item.section ? `${item.section}: ` : ''}{item.title}
                    </p>
                    {item.page && (
                      <p className="text-xs text-gray-500">Page: {item.page}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {exhibits.length > 0 && (
        <Card className="border border-blue-100 shadow-sm">
          <CardHeader className="bg-blue-50 p-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-[#004aad]">
              <FileImage className="h-4 w-4" />
              <span>Exhibits</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <ul className="space-y-2">
              {exhibits.map((item: any, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <FileImage className="h-4 w-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      {item.section ? `${item.section}: ` : ''}{item.title}
                    </p>
                    {item.page && (
                      <p className="text-xs text-gray-500">Page: {item.page}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {other.length > 0 && (
        <Card className="border border-blue-100 shadow-sm">
          <CardHeader className="bg-blue-50 p-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-[#004aad]">
              <LayoutTemplate className="h-4 w-4" />
              <span>Other Reference Materials</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <ul className="space-y-2">
              {other.map((item: any, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <LayoutTemplate className="h-4 w-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      {item.section ? `${item.section}: ` : ''}{item.title}
                    </p>
                    {item.page && (
                      <p className="text-xs text-gray-500">Page: {item.page}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
