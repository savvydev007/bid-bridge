
import React from 'react';
import { ContactDetailsData } from '../types';

export const TextView: React.FC<{ contactData: ContactDetailsData, isLoading?: boolean }> = ({ 
  contactData,
  isLoading = false 
}) => {
  // Format the content for text display
  const formatContent = () => {
    const contactsText = contactData.contacts.length > 0
      ? contactData.contacts.map((contact, index) => 
          `Contact ${index + 1}:
- Name: ${contact.name}
- Title: ${contact.title}
- Email: ${contact.email}
- Phone: ${contact.phone}
- Department: ${contact.department || 'N/A'}
${contact.details ? `- Additional Details: ${contact.details}` : ''}`
        ).join('\n\n')
      : 'No contact information available.';

    return `# Official Contact Information
${contactsText}

# Question Submission Process
- Process: ${contactData.questionProcess || 'Not specified'}
- Deadline: ${contactData.questionDeadline || 'Not specified'}
- Response Timeline: ${contactData.responseTimeline || 'Not specified'}

# Submission Instructions
- Method: ${contactData.submissionMethod || 'Not specified'}
- Location: ${contactData.submissionLocation || 'Not specified'}

# Electronic Access
- Electronic Link: ${contactData.electronicLink || 'Not specified'}`;
  };

  return (
    <div className="p-4 text-gray-700">
      <div className="prose max-w-none">
        <div className="whitespace-pre-wrap font-sans text-base">
          {formatContent()}
        </div>
      </div>
    </div>
  );
};
