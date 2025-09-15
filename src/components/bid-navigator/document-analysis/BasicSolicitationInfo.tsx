
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface ExtractedField {
  value: string | null;
  source: string | null;
}

interface BasicSolicitationInfoProps {
  data: {
    agencyName: ExtractedField;
    solicitationNumber: ExtractedField;
    solicitationType: ExtractedField;
    contractType: ExtractedField;
    summary: ExtractedField;
    typeOfWork: ExtractedField;
    reasonForSolicitation: ExtractedField;
    reasonForRecompete: ExtractedField;
  } | null;
  isLoading: boolean;
}

const BasicSolicitationInfo: React.FC<BasicSolicitationInfoProps> = ({ data, isLoading }) => {
  const renderField = (label: string, field: ExtractedField | undefined) => {
    const value = field?.value || 'Not specified';
    
    return (
      <div className="mb-4">
        <div className="text-sm font-medium text-gray-500">{label}</div>
        <div className="mt-1">
          {isLoading ? (
            <div className="h-5 bg-gray-200 rounded animate-pulse w-3/4"></div>
          ) : (
            <div className="text-gray-900">{value}</div>
          )}
        </div>
        {field?.source && (
          <div className="mt-1 text-xs text-gray-500">
            Source: {field.source}
          </div>
        )}
      </div>
    );
  };

  return (
    <Card className="shadow-sm">
      <CardContent className="pt-6">
        <h3 className="text-lg font-medium text-[#004aad] mb-4">Basic Solicitation Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <div>
            {renderField('Agency Name', data?.agencyName)}
            {renderField('Solicitation Number/ID', data?.solicitationNumber)}
            {renderField('Solicitation Type', data?.solicitationType)}
            {renderField('Contract Type', data?.contractType)}
          </div>
          <div>
            {renderField('Summary/Purpose', data?.summary)}
            {renderField('Type of Contracted Work', data?.typeOfWork)}
            {renderField('Reason for Solicitation', data?.reasonForSolicitation)}
            {renderField('Reason for Recompete', data?.reasonForRecompete)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BasicSolicitationInfo;
