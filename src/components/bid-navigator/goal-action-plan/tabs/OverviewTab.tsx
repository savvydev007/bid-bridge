
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import SolicitationDetails from '../SolicitationDetails';
import { ExtractedData } from '../../document-upload/types';
import { getKeyFindings, getNextSteps } from '../../document-upload/utils';
import { safeAccess } from '../utils/safeAccess';
import { createEmptySolicitationDetails } from '@/services/solicitation-analyzer';
import { FieldDetail } from '@/services/solicitation-analyzer/types';

interface OverviewTabProps {
  data: ExtractedData;
  basicInfo: any;
}

const OverviewTab: React.FC<OverviewTabProps> = ({ data, basicInfo }) => {
  // Extract key findings and next steps
  const keyFindings = getKeyFindings(data);
  const nextSteps = getNextSteps(data);
  
  // Extract contact information
  const contactInformation = extractContactInfo(data);
  
  // Helper function to trim asterisks from strings
  const trimAsterisks = (text: string): string => {
    if (!text) return '';
    return text.replace(/^\**|\**$/g, '').trim();
  };
  
  // This ensures we have the basic info, either from the data or from basicInfo prop
  const displayInfo = {
    title: safeAccess(data, 'basicInformation.title', '') || 
           safeAccess(data, 'basicInfo.title', '') || 
           basicInfo?.title || 'Document Details',
    
    agency: safeAccess(data, 'basicInformation.agency', '') || 
            safeAccess(data, 'basicInfo.agency', '') || 
            basicInfo?.agency || 'Not specified',
            
    solicitationNumber: safeAccess(data, 'basicInformation.solicitationNumber', '') || 
                         safeAccess(data, 'basicInfo.rfpNumber', '') || 
                         basicInfo?.solicitationNumber || 'Not specified',
                         
    dueDate: safeAccess(data, 'importantDates.submissionDeadline', '') || 
             safeAccess(data, 'basicInfo.deadline', '') || 
             basicInfo?.dueDate || 'Not specified',
             
    contractDuration: safeAccess(data, 'basicInformation.contractDuration', '') || 
                      safeAccess(data, 'basicInfo.duration', '') || 
                      'Not specified'
  };
  
  // Create a basic solicitation details structure
  const solicitationDetails = createEmptySolicitationDetails();
  
  // Fill in the basic data that we have
  solicitationDetails.basic.agencyName = { value: displayInfo.agency };
  solicitationDetails.basic.solicitationNumber = { value: displayInfo.solicitationNumber };
  solicitationDetails.basic.solicitationType = { value: "RFP" };
  solicitationDetails.basic.summary = { value: displayInfo.title };
  solicitationDetails.timeline.closingDate = { value: displayInfo.dueDate };
  solicitationDetails.timeline.contractTimeline = { value: displayInfo.contractDuration };
  
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-6">
          <SolicitationDetails 
            data={solicitationDetails}
            isLoading={false}
          />
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#004aad]">Key Findings</h3>
            <ScrollArea className="h-[200px] rounded-md border p-4">
              <ul className="list-disc list-inside space-y-2">
                {keyFindings && keyFindings.length > 0 ? (
                  keyFindings.map((finding: string, index: number) => (
                    <li key={index} className="text-gray-700 text-left">{trimAsterisks(finding)}</li>
                  ))
                ) : (
                  <li className="text-gray-500 text-left">No key findings available</li>
                )}
              </ul>
            </ScrollArea>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#004aad]">Next Steps</h3>
            <ul className="list-decimal list-inside space-y-2">
              {nextSteps && nextSteps.length > 0 ? (
                nextSteps.map((step: string, index: number) => (
                  <li key={index} className="text-gray-700 text-left">{trimAsterisks(step)}</li>
                ))
              ) : (
                <li className="text-gray-500 text-left">No next steps available</li>
              )}
            </ul>
          </div>
          
          {contactInformation && contactInformation.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[#004aad]">Contact Information</h3>
              <div className="rounded-md border p-4">
                {contactInformation.map((contact: any, index: number) => (
                  <div key={index} className="mb-3 last:mb-0">
                    <h4 className="font-medium text-left">{contact.name || 'Contact ' + (index + 1)}</h4>
                    {contact.title && <p className="text-sm text-gray-600 text-left">{contact.title}</p>}
                    {contact.email && <p className="text-sm text-left">Email: {contact.email}</p>}
                    {contact.phone && <p className="text-sm text-left">Phone: {contact.phone}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// Helper function to extract contact information
const extractContactInfo = (data: ExtractedData): any[] => {
  return (
    safeAccess<any[]>(data, 'contactDetails', []) ||
    safeAccess<any[]>(data, 'contactInformation.contacts', []) ||
    safeAccess<any[]>(data, 'contacts', []) ||
    []
  );
};

export default OverviewTab;
