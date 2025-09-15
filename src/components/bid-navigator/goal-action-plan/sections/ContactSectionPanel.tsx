
import React, { useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { SolicitationDetailsData } from '@/services/solicitation-analyzer';
import { Mail, Link, MessageSquare, User, FileQuestion, Building2 } from 'lucide-react';
import { extractFieldValue } from '../utils/textFormatters';

interface ContactSectionPanelProps {
  data: SolicitationDetailsData | null;
  isLoading?: boolean;
  onRefresh?: () => void;
}

const ContactSectionPanel: React.FC<ContactSectionPanelProps> = ({ 
  data, 
}) => {
  // Add comprehensive debugging to see what data we're getting
  useEffect(() => {
    if (data) {
      // console.log('Contact section received data:', data);
      
      // Debug specific contact fields for both old and new structure
      if (data.contactCommunication) {
        // console.log('New structure contact data available:', Object.keys(data.contactCommunication));
        // console.log('Contact field values (new structure):');
        // console.log('- officialContactName:', data.contactCommunication.officialContactName?.value);
        // console.log('- contactTitle:', data.contactCommunication.contactTitle?.value);
      } else if (data.contact) {
        // console.log('Old structure contact data available:', Object.keys(data.contact));
        // console.log('Contact field values (old structure):');
        // console.log('- officialContactName:', data.contact.officialContactName?.value);
        // console.log('- contactTitle:', data.contact.contactTitle?.value);
      } else {
        // console.log('No contact data structure found');
      }
    }
  }, [data]);

  if (!data) {
    return (
      <Card className="border border-gray-200 rounded-lg">
        <CardContent className="p-6 text-center">
          <p className="text-gray-500">No contact information available</p>
        </CardContent>
      </Card>
    );
  }

  // Get contact data from either the new structure or the old structure
  const contactData = data.contactCommunication || data.contact || {};
  
  // Extract contact information from the analysis result
  const contactInfo = data.contactInformation?.contacts || [];
  
  const renderField = (label: string, fieldKey: string, icon: React.ReactNode) => {
    // Access properties only if they exist in contactData
    const fieldValue = contactData[fieldKey]?.value || null;
    const fieldSource = contactData[fieldKey]?.source || null;
    
    // If the field isn't in the structured data, try to find it in the contacts array
    let displayValue = fieldValue;
    if (!displayValue && contactInfo.length > 0) {
      if (fieldKey === 'officialContactName') {
        displayValue = contactInfo[0]?.name || null;
      } else if (fieldKey === 'contactEmail') {
        displayValue = contactInfo[0]?.email || null;
      } else if (fieldKey === 'contactPhone') {
        displayValue = contactInfo[0]?.phone || null;
      } else if (fieldKey === 'questionSubmissionProcess') {
        displayValue = contactInfo[0]?.details || null;
      }
    }
    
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
            {displayValue || <span className="text-gray-400 italic">Not specified</span>}
          </p>
          {fieldSource && (
            <p className="text-xs text-gray-500 mt-1">Source: {fieldSource}</p>
          )}
        </div>
      </div>
    );
  };

  return (
    <Card className="border border-gray-200 rounded-lg">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            {renderField("Official Contact Person", "officialContactName", <User size={18} />)}
            {renderField("Contact Title & Role", "contactTitle", <Building2 size={18} />)}
            {renderField("Vendor Question Submission Process", "questionSubmissionProcess", <MessageSquare size={18} />)}
          </div>
          <div>
            {renderField("Submission Address or Portal Link", "submissionAddress", <Mail size={18} />)}
            {renderField("Electronic Version/Access Link", "electronicVersionLink", <Link size={18} />)}
            {renderField("FAQs or Historical Q&A", "faqsLink", <FileQuestion size={18} />)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ContactSectionPanel;
