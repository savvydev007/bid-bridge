
import React from 'react';
import { ContactDetailItem } from '../types';
import { Mail, PhoneCall, FileText } from 'lucide-react';

interface ContactSectionProps {
  contactDetails: ContactDetailItem[];
}

const ContactSection: React.FC<ContactSectionProps> = ({ contactDetails }) => {
  if (contactDetails.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="mx-auto bg-blue-50 text-[#007bff] p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
          <PhoneCall className="w-6 h-6" />
        </div>
        <h4 className="text-lg font-medium text-gray-700 mb-2">No Contact Details Available</h4>
        <p className="text-gray-500 max-w-md mx-auto">
          Contact information couldn't be extracted from the uploaded documents. 
          Refer to the original RFP for contact details.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {contactDetails.map((contact, index) => (
        <div key={index} className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="flex items-start gap-3">
            <div className="bg-[#007bff] text-white p-2 rounded-full">
              <PhoneCall className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-800">
                {contact.name || 'Contact Person'}
              </h4>
              <p className="text-sm text-gray-600">{contact.title || contact.contactType || 'Staff'}</p>
              
              <div className="mt-3 space-y-2">
                {contact.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#007bff]" />
                    <span className="text-sm">{contact.email}</span>
                  </div>
                )}
                {contact.phone && (
                  <div className="flex items-center gap-2">
                    <PhoneCall className="h-4 w-4 text-[#007bff]" />
                    <span className="text-sm">{contact.phone}</span>
                  </div>
                )}
                {contact.department && (
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[#007bff]" />
                    <span className="text-sm">{contact.department}</span>
                  </div>
                )}
              </div>
              
              {contact.details && (
                <div className="mt-3 bg-white p-3 rounded border border-gray-100">
                  <p className="text-sm text-gray-700">{contact.details}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactSection;
