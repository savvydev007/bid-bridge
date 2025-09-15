
import React from 'react';
import { ActivitySquare, AlertTriangle, FileBarChart, ClipboardCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { StructuredViewProps } from './index';

export const StructuredView: React.FC<StructuredViewProps> = ({ 
  sectionData,
  isLoading = false
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  // Filter requirements related to performance metrics
  const kpiReqs = sectionData?.requirements?.filter((req: any) => 
    req.title?.toLowerCase().includes('kpi') || 
    req.description?.toLowerCase().includes('kpi') ||
    req.title?.toLowerCase().includes('performance indicator') || 
    req.description?.toLowerCase().includes('performance indicator') ||
    req.title?.toLowerCase().includes('service level') || 
    req.description?.toLowerCase().includes('service level')
  ) || [];

  const reportingReqs = sectionData?.requirements?.filter((req: any) => 
    req.title?.toLowerCase().includes('report') || 
    req.description?.toLowerCase().includes('report') ||
    req.title?.toLowerCase().includes('documentation') || 
    req.description?.toLowerCase().includes('documentation')
  ) || [];

  const maintenanceReqs = sectionData?.requirements?.filter((req: any) => 
    req.title?.toLowerCase().includes('maintenance') || 
    req.description?.toLowerCase().includes('maintenance') ||
    req.title?.toLowerCase().includes('support') || 
    req.description?.toLowerCase().includes('support') ||
    req.title?.toLowerCase().includes('update') || 
    req.description?.toLowerCase().includes('update')
  ) || [];

  const complianceReqs = sectionData?.requirements?.filter((req: any) => 
    (req.title?.toLowerCase().includes('penalt') || 
    req.description?.toLowerCase().includes('penalt') ||
    req.title?.toLowerCase().includes('non-compliance') || 
    req.description?.toLowerCase().includes('non-compliance') ||
    req.title?.toLowerCase().includes('fine') || 
    req.description?.toLowerCase().includes('fine'))
  ) || [];

  return (
    <div className="space-y-6 mt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border border-blue-100 shadow-sm">
          <CardHeader className="bg-blue-50 p-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-[#004aad]">
              <ActivitySquare className="h-4 w-4" />
              <span>Key Performance Indicators (KPIs)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {kpiReqs.length > 0 ? (
              <div className="space-y-3 text-sm">
                {kpiReqs.map((req: any, index: number) => (
                  <div key={index}>
                    <p className="font-medium text-gray-700">{req.title}</p>
                    <p className="text-gray-600">{req.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3 text-sm">
                {sectionData?.evaluationCriteria && sectionData.evaluationCriteria.length > 0 ? (
                  sectionData.evaluationCriteria.map((criteria: any, index: number) => (
                    <div key={index}>
                      <p className="font-medium text-gray-700">{criteria.criteria}</p>
                      <p className="text-gray-600">{criteria.description}</p>
                      {criteria.weight && (
                        <p className="text-gray-500 text-xs mt-1">Weight: {criteria.weight}</p>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 italic">
                    No specific KPIs found in the document.
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border border-blue-100 shadow-sm">
          <CardHeader className="bg-blue-50 p-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-[#004aad]">
              <AlertTriangle className="h-4 w-4" />
              <span>Penalties for Non-Compliance</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {complianceReqs.length > 0 ? (
              <div className="space-y-3 text-sm">
                {complianceReqs.map((req: any, index: number) => (
                  <div key={index}>
                    <p className="font-medium text-gray-700">{req.title}</p>
                    <p className="text-gray-600">{req.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">
                No specific penalty or non-compliance information found in the document.
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="border border-blue-100 shadow-sm">
          <CardHeader className="bg-blue-50 p-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-[#004aad]">
              <FileBarChart className="h-4 w-4" />
              <span>Reporting & Documentation</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {reportingReqs.length > 0 ? (
              <div className="space-y-3 text-sm">
                {reportingReqs.map((req: any, index: number) => (
                  <div key={index}>
                    <p className="font-medium text-gray-700">{req.title}</p>
                    <p className="text-gray-600">{req.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">
                No specific reporting requirements found in the document.
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="border border-blue-100 shadow-sm">
          <CardHeader className="bg-blue-50 p-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-[#004aad]">
              <ClipboardCheck className="h-4 w-4" />
              <span>Maintenance & Support</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {maintenanceReqs.length > 0 ? (
              <div className="space-y-3 text-sm">
                {maintenanceReqs.map((req: any, index: number) => (
                  <div key={index}>
                    <p className="font-medium text-gray-700">{req.title}</p>
                    <p className="text-gray-600">{req.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">
                No specific maintenance or support requirements found in the document.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
