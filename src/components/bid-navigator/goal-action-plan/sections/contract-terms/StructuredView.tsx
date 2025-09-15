
import React from 'react';
import { FileText, DollarSign, ShieldAlert, MessageSquare } from 'lucide-react';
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
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  // Filter requirements related to contract terms
  const paymentTermsReqs = sectionData?.requirements?.filter((req: any) => 
    req.title?.toLowerCase().includes('payment') || 
    req.description?.toLowerCase().includes('payment') ||
    req.title?.toLowerCase().includes('invoice') || 
    req.description?.toLowerCase().includes('invoice')
  ) || [];

  const securityReqs = sectionData?.requirements?.filter((req: any) => 
    req.title?.toLowerCase().includes('security') || 
    req.description?.toLowerCase().includes('security') ||
    req.title?.toLowerCase().includes('confidential') || 
    req.description?.toLowerCase().includes('confidential')
  ) || [];

  const terminationReqs = sectionData?.requirements?.filter((req: any) => 
    req.title?.toLowerCase().includes('termination') || 
    req.description?.toLowerCase().includes('termination') ||
    req.title?.toLowerCase().includes('renewal') || 
    req.description?.toLowerCase().includes('renewal')
  ) || [];

  const otherTermsReqs = sectionData?.requirements?.filter((req: any) => 
    (req.title?.toLowerCase().includes('contract') || 
    req.description?.toLowerCase().includes('contract')) &&
    !paymentTermsReqs.includes(req) &&
    !securityReqs.includes(req) &&
    !terminationReqs.includes(req)
  ) || [];

  return (
    <div className="space-y-6 mt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border border-blue-100 shadow-sm">
          <CardHeader className="bg-blue-50 p-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-[#004aad]">
              <FileText className="h-4 w-4" />
              <span>Standard Contract Clauses</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium text-gray-700">Contract Type:</p>
                <p className="text-gray-600">
                  {sectionData?.solicitationDetails?.contractType || "Not specified"}
                </p>
              </div>
              <div>
                <p className="font-medium text-gray-700">Contract Length:</p>
                <p className="text-gray-600">
                  {sectionData?.solicitationDetails?.contractLength || "Not specified"}
                </p>
              </div>
              <div>
                <p className="font-medium text-gray-700">Option Periods:</p>
                <p className="text-gray-600">
                  {sectionData?.solicitationDetails?.optionPeriods || "Not specified"}
                </p>
              </div>
              {terminationReqs.length > 0 && (
                <div>
                  <p className="font-medium text-gray-700">Termination & Renewal:</p>
                  <ul className="list-disc pl-5 text-gray-600">
                    {terminationReqs.map((req: any, index: number) => (
                      <li key={index}>{req.title}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-blue-100 shadow-sm">
          <CardHeader className="bg-blue-50 p-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-[#004aad]">
              <DollarSign className="h-4 w-4" />
              <span>Payment Terms & Invoicing</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {paymentTermsReqs.length > 0 ? (
              <div className="space-y-3 text-sm">
                {paymentTermsReqs.map((req: any, index: number) => (
                  <div key={index}>
                    <p className="font-medium text-gray-700">{req.title}</p>
                    <p className="text-gray-600">{req.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">
                No specific payment terms information found in the document.
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="border border-blue-100 shadow-sm">
          <CardHeader className="bg-blue-50 p-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-[#004aad]">
              <ShieldAlert className="h-4 w-4" />
              <span>Compliance & Security Requirements</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {securityReqs.length > 0 ? (
              <div className="space-y-3 text-sm">
                {securityReqs.map((req: any, index: number) => (
                  <div key={index}>
                    <p className="font-medium text-gray-700">{req.title}</p>
                    <p className="text-gray-600">{req.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">
                No specific security requirements found in the document.
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="border border-blue-100 shadow-sm">
          <CardHeader className="bg-blue-50 p-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-[#004aad]">
              <MessageSquare className="h-4 w-4" />
              <span>Other Important Provisions</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {otherTermsReqs.length > 0 ? (
              <div className="space-y-3 text-sm">
                {otherTermsReqs.map((req: any, index: number) => (
                  <div key={index}>
                    <p className="font-medium text-gray-700">{req.title}</p>
                    <p className="text-gray-600">{req.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">
                No additional contract provisions found in the document.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
