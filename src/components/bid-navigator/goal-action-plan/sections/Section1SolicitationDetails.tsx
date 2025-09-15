
import React from 'react';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { FileText, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { SmartSectionProps } from './types/section-props';

// Helper function to trim asterisks from strings
const trimAsterisks = (text: string): string => {
  if (!text) return '';
  return text.replace(/^\**|\**$/g, '').trim();
};

const Section1SolicitationDetails: React.FC<SmartSectionProps> = ({
  data,
  mainDocument
}) => {
  // First try to get data from the standard structure
  const basicInfo = data?.basicInformation || {};
  const solicitationBasic = data?.solicitation?.basic || {};
  
  // Extract values with fallbacks
  const title = solicitationBasic?.agencyName?.value || 
                basicInfo?.title || 
                mainDocument?.file_name || 
                'Untitled Document';
                
  const agency = solicitationBasic?.agencyName?.value || 
                 basicInfo?.agency || 
                 'Agency information not found';
                 
  const solicitationNumber = solicitationBasic?.solicitationNumber?.value || 
                             basicInfo?.solicitationNumber || 
                             'Not specified';
                             
  const solicitationType = solicitationBasic?.solicitationType?.value || 
                           basicInfo?.type || 
                           mainDocument?.document_type || 
                           'RFP';
                           
  const contractType = solicitationBasic?.contractType?.value || 
                       basicInfo?.contractType || 
                       'Not specified';
  
  const dueDate = data?.solicitation?.timeline?.submissionDeadline?.value || 
                  basicInfo?.dueDate || 
                  'TBD';
  
  // Check if we have meaningful data to display
  const hasMeaningfulData = title !== 'Untitled Document' || 
                           agency !== 'Agency information not found' ||
                           solicitationNumber !== 'Not specified' ||
                           contractType !== 'Not specified' ||
                           dueDate !== 'TBD';
  
  return (
    <div className="space-y-6">
      {!hasMeaningfulData && (
        <Alert variant="default" className="bg-amber-50 text-amber-800 border-amber-300">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <AlertDescription>
            Limited information available. Some details may need to be manually extracted from the document.
          </AlertDescription>
        </Alert>
      )}
      
      <div>
        <h3 className="text-lg font-semibold mb-4 text-left">{trimAsterisks(title)}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-500">Issuing Agency</Label>
              <p className="text-base text-left">{trimAsterisks(agency)}</p>
            </div>
            
            <div>
              <Label className="text-sm font-medium text-gray-500">Solicitation Number</Label>
              <p className="text-base text-left">{trimAsterisks(solicitationNumber)}</p>
            </div>
            
            <div>
              <Label className="text-sm font-medium text-gray-500">Document Type</Label>
              <Badge variant="outline" className="font-normal py-0.5">
                {solicitationType}
              </Badge>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-500">Contract Type</Label>
              <p className="text-base text-left">{trimAsterisks(contractType)}</p>
            </div>
            
            <div>
              <Label className="text-sm font-medium text-gray-500">Submission Deadline</Label>
              <p className="text-base text-left">{trimAsterisks(dueDate)}</p>
            </div>
            
            {mainDocument && (
              <div>
                <Label className="text-sm font-medium text-gray-500">Source Document</Label>
                <div className="flex items-center mt-1">
                  <FileText className="h-4 w-4 text-gray-500 mr-2" />
                  <span className="text-sm text-gray-700 truncate text-left">
                    {mainDocument.file_name}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section1SolicitationDetails;
