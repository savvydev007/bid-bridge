
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { SolicitationDetailsData } from '@/services/solicitation-analyzer';
import { Building, FileText, FileCode, Info, Book, BriefcaseBusiness, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BasicInfoPanelProps {
  data: SolicitationDetailsData | null;
  isLoading?: boolean;
  onRefresh?: () => void;
}

const BasicInfoPanel: React.FC<BasicInfoPanelProps> = ({ 
  data, 
  isLoading = false,
  onRefresh 
}) => {
  if (!data) {
    return (
      <Card className="border border-gray-200 rounded-lg">
        <CardContent className="p-6 text-center">
          <p className="text-gray-500">No basic information available</p>
          {onRefresh && (
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={onRefresh}
              disabled={isLoading}
            >
              {isLoading ? (
                <RotateCcw className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <RotateCcw className="h-4 w-4 mr-2" />
              )}
              Analyze Document
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  const basicData = data.basic;
  const hasData = Object.values(basicData).some(field => field.value !== null);
  
  const renderField = (label: string, fieldKey: string, icon: React.ReactNode) => {
    const field = basicData[fieldKey];
    return (
      <div className="mb-6">
        <div className="flex items-center mb-2">
          <div className="mr-2 text-blue-600">
            {icon}
          </div>
          <h3 className="font-medium text-gray-800">{label}</h3>
        </div>
        <div className="pl-8">
          <p className="text-gray-700">
            {field?.value || <span className="text-gray-400 italic">Not specified</span>}
          </p>
          {field?.source && (
            <p className="text-xs text-gray-500 mt-1">Source: {field.source}</p>
          )}
        </div>
      </div>
    );
  };

  return (
    <Card className="border border-gray-200 rounded-lg">
      <CardContent className="p-6">
        {!hasData ? (
          <div className="text-center py-4">
            <p className="text-gray-500 mb-4">No basic information extracted from document</p>
            {onRefresh && (
              <Button 
                variant="outline" 
                onClick={onRefresh}
                disabled={isLoading}
              >
                {isLoading ? (
                  <RotateCcw className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <RotateCcw className="h-4 w-4 mr-2" />
                )}
                Analyze Document
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              {renderField("Agency Name", "agencyName", <Building size={18} />)}
              {renderField("Solicitation Number", "solicitationNumber", <FileCode size={18} />)}
              {renderField("Solicitation Type", "solicitationType", <FileText size={18} />)}
              {renderField("Contract Type", "contractType", <BriefcaseBusiness size={18} />)}
            </div>
            <div>
              {renderField("Solicitation Summary", "solicitationSummary", <Info size={18} />)}
              {renderField("Type of Work", "typeOfWork", <Book size={18} />)}
              {renderField("Reason for Solicitation", "reasonForSolicitation", <RotateCcw size={18} />)}
              
              {onRefresh && (
                <div className="mt-6 text-right">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={onRefresh}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <RotateCcw className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <RotateCcw className="h-4 w-4 mr-2" />
                    )}
                    Re-analyze
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BasicInfoPanel;
