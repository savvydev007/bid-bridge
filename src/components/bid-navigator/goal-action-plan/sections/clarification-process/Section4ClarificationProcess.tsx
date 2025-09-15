
import React from 'react';
import { HelpCircle } from 'lucide-react';
import { SectionProps } from '../../types';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Section4ClarificationProcess: React.FC<SectionProps> = ({ 
  sectionData, 
  isLoading,
  canEdit = false,
  mainDocument,
  onPopulateSection
}) => {
  // Extract clarification process info from the section data
  const clarificationData = sectionData?.clarificationProcess || {};
  
  // Properly extract fields, with improved fallbacks
  const questionDeadline = clarificationData.questionDeadline || 
                           (clarificationData.method && clarificationData.method.includes('deadline') ? 
                              clarificationData.method : '');
  
  const contactInfo = clarificationData.contactInfo || 
                      (clarificationData.contactPerson ? 
                        `${clarificationData.contactPerson}${clarificationData.contactEmail ? ` (${clarificationData.contactEmail})` : ''}` : '');
  
  const clarificationMethod = clarificationData.method || '';
  const additionalInfo = clarificationData.additionalInfo || '';
  const hasData = questionDeadline || contactInfo || clarificationMethod || additionalInfo;

  return (
    <div className="space-y-4">
      {isLoading ? (
        <Alert>
          <AlertDescription>
            Loading clarification process information...
          </AlertDescription>
        </Alert>
      ) : !hasData ? (
        <Card className="border-dashed border-gray-300 bg-gray-50/50">
          <CardContent className="pt-6 text-center">
            <div className="flex justify-center mb-4">
              <HelpCircle className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-600 mb-2">No Clarification Process Found</h3>
            <p className="text-gray-500 text-sm mb-4">
              Information about the question submission process has not been identified in the document.
            </p>
            {canEdit && onPopulateSection && (
              <button
                onClick={() => onPopulateSection()}
                className="text-blue-600 text-sm hover:text-blue-800 hover:underline"
              >
                Generate clarification process details
              </button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Clarification Process</h3>
            {questionDeadline && (
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                Question Deadline: {questionDeadline}
              </Badge>
            )}
          </div>
          
          {clarificationMethod && (
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-md">Question Submission Method</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{clarificationMethod}</p>
              </CardContent>
            </Card>
          )}
          
          {contactInfo && (
            <Card className="border-l-4 border-l-green-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-md">Contact Information</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{contactInfo}</p>
              </CardContent>
            </Card>
          )}
          
          {additionalInfo && (
            <Card className="border-l-4 border-l-purple-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-md">Additional Information</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{additionalInfo}</p>
              </CardContent>
            </Card>
          )}
          
          {canEdit && onPopulateSection && (
            <div className="text-right">
              <button
                onClick={() => onPopulateSection()}
                className="text-blue-600 text-sm hover:text-blue-800 hover:underline"
              >
                Regenerate clarification details
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Section4ClarificationProcess;
