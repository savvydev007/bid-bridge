
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { SolicitationDetailsData } from '@/services/solicitation-analyzer';
import { Mail, Phone, MessageSquare, ExternalLink, User, Building, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FieldDetail } from '@/services/solicitation-analyzer/types';

interface ContactDetailsPanelProps {
  data: SolicitationDetailsData | null;
  isLoading?: boolean;
  onRefresh?: () => void;
}

const ContactDetailsPanel: React.FC<ContactDetailsPanelProps> = ({ 
  data, 
  isLoading = false,
  onRefresh 
}) => {
  if (!data) {
    return (
      <Card className="border border-gray-200 rounded-lg">
        <CardContent className="p-6 text-center">
          <p className="text-gray-500">No contact information available</p>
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

  // Ensure contactData is not null/undefined with default values
  const contactData = data.contactCommunication || {
    officialContactName: { value: null },
    contactTitle: { value: null },
    questionSubmissionProcess: { value: null },
    submissionAddress: { value: null },
    electronicVersionLink: { value: null },
    faqsLink: { value: null },
    vendorQuestionSubmissionProcess: { value: null }
  };
  
  // Check if contact section has any non-empty values
  const hasData = Object.keys(contactData).length > 0 && 
                 Object.values(contactData).some(field => field && (field as FieldDetail).value !== null);
  
  const renderField = (label: string, fieldKey: string, icon: React.ReactNode) => {
    // Safely access field with fallbacks
    const field = contactData[fieldKey] as FieldDetail || { value: null };
    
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
            {field?.value ? (
              fieldKey === 'submissionAddress' && typeof field.value === 'string' && field.value.includes('@') ? (
                <a href={`mailto:${field.value}`} className="text-blue-600 hover:underline">
                  {field.value}
                </a>
              ) : fieldKey === 'electronicVersionLink' && typeof field.value === 'string' && (field.value.includes('http') || field.value.includes('www')) ? (
                <a href={field.value} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  {field.value}
                </a>
              ) : (
                // Handle both string and array values
                Array.isArray(field.value) ? field.value.join(', ') : field.value
              )
            ) : (
              <span className="text-gray-400 italic">Not specified</span>
            )}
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
            <p className="text-gray-500 mb-4">No contact information extracted from document</p>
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
              {renderField("Official Contact Name", "officialContactName", <User size={18} />)}
              {renderField("Contact Title", "contactTitle", <Building size={18} />)}
              {renderField("Contact Email", "submissionAddress", <Mail size={18} />)}
            </div>
            <div>
              {renderField("Question Submission Process", "questionSubmissionProcess", <MessageSquare size={18} />)}
              {renderField("Electronic Version Link", "electronicVersionLink", <ExternalLink size={18} />)}
              {renderField("FAQs Link", "faqsLink", <ExternalLink size={18} />)}
              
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

export default ContactDetailsPanel;
