
import { FieldDetail, FieldMap, ContactInfo } from './types';

/**
 * Extract contact information from solicitation data
 */
export function extractContactInfo(data: any): ContactInfo[] {
  const contacts: ContactInfo[] = [];
  
  // Try to extract from contactCommunication first
  if (data?.contactCommunication) {
    const contactFields = data.contactCommunication;
    
    // Try to build a contact from primary contact fields
    const primaryContact: ContactInfo = {};
    
    // Check for common contact field names
    if (contactFields['Official Contact Name']?.value) {
      primaryContact.name = contactFields['Official Contact Name'].value;
      primaryContact.source = 'contactCommunication';
    }
    
    if (contactFields['Contact Email']?.value) {
      primaryContact.email = contactFields['Contact Email'].value;
    } else if (contactFields['Email']?.value) {
      primaryContact.email = contactFields['Email'].value;
    }
    
    if (contactFields['Contact Phone']?.value) {
      primaryContact.phone = contactFields['Contact Phone'].value;
    } else if (contactFields['Phone']?.value) {
      primaryContact.phone = contactFields['Phone'].value;
    }
    
    if (contactFields['Contact Title & Role']?.value) {
      primaryContact.position = contactFields['Contact Title & Role'].value;
    } else if (contactFields['Title']?.value) {
      primaryContact.position = contactFields['Title'].value;
    }
    
    // Only add contact if it has at least one property
    if (Object.keys(primaryContact).length > 0) {
      contacts.push(primaryContact);
    }
  }
  
  // Try to extract from legacy structure for backward compatibility
  if (data?.contact) {
    const contactFields = data.contact;
    
    const legacyContact: ContactInfo = {};
    
    if (contactFields['contactName']?.value) {
      legacyContact.name = contactFields['contactName'].value;
      legacyContact.source = 'legacy';
    }
    
    if (contactFields['contactEmail']?.value) {
      legacyContact.email = contactFields['contactEmail'].value;
    }
    
    if (contactFields['contactPhone']?.value) {
      legacyContact.phone = contactFields['contactPhone'].value;
    }
    
    if (contactFields['contactPosition']?.value) {
      legacyContact.position = contactFields['contactPosition'].value;
    }
    
    if (contactFields['agencyName']?.value) {
      legacyContact.agency = contactFields['agencyName'].value;
    }
    
    if (contactFields['departmentName']?.value) {
      legacyContact.department = contactFields['departmentName'].value;
    }
    
    // Only add contact if it has at least one property
    if (Object.keys(legacyContact).length > 0) {
      contacts.push(legacyContact);
    }
  }
  
  return contacts;
}
