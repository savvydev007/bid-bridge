
import { FieldDetail, ContactInfo } from '@/services/solicitation-analyzer/types';

/**
 * Extracts contact details from document content
 */
export const extractContactDetails = (content: string) => {
  const contactDetails = {
    officialContactName: "",
    contactTitle: "",
    questionSubmissionProcess: "",
    submissionAddress: "",
    electronicVersionLink: "",
    faqsLink: "",
    preBidMeetingRequired: "",
    preBidLocation: ""
  };
  
  // Extract official contact name
  const namePattern = /contact(?:\s+person)?(?:\s+is)?[:.]?\s+([A-Z][a-z]+\s+[A-Z][a-z]+)/i;
  const nameMatch = content.match(namePattern);
  if (nameMatch && nameMatch[1]) {
    contactDetails.officialContactName = nameMatch[1].trim();
  }
  
  // Extract email for questions
  const emailPattern = /questions(?:[^@]+)([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i;
  const emailMatch = content.match(emailPattern);
  if (emailMatch && emailMatch[1]) {
    contactDetails.submissionAddress = emailMatch[1].trim();
  }
  
  // Extract submission portal link
  const linkPattern = /(https?:\/\/[^\s]+)[^\w.]/g;
  const linkMatch = content.match(linkPattern);
  if (linkMatch && linkMatch[0]) {
    contactDetails.electronicVersionLink = linkMatch[0].trim().replace(/[^\w\d:/.\-_]/g, '');
  }
  
  // Extract question submission process
  const questionPattern = /questions\s+must\s+be\s+submitted\s+([^.]+)\./i;
  const questionMatch = content.match(questionPattern);
  if (questionMatch && questionMatch[1]) {
    contactDetails.questionSubmissionProcess = questionMatch[1].trim();
  }
  
  // Extract contact person role/title
  if (contactDetails.officialContactName) {
    const rolePattern = new RegExp(`${contactDetails.officialContactName}[\\s,]+(is|as)\\s+the\\s+([^.,]+)`, 'i');
    const roleMatch = content.match(rolePattern);
    if (roleMatch && roleMatch[2]) {
      contactDetails.contactTitle = roleMatch[2].trim();
    }
  }
  
  return contactDetails;
};

/**
 * Format contact information for display
 */
export const formatContactInfo = (contact: ContactInfo): string => {
  const parts: string[] = [];
  
  if (contact.name) {
    parts.push(contact.name);
  }
  
  if (contact.position) {
    parts.push(contact.position);
  }
  
  if (contact.email) {
    parts.push(`Email: ${contact.email}`);
  }
  
  if (contact.phone) {
    parts.push(`Phone: ${contact.phone}`);
  }
  
  return parts.join(' | ');
};
