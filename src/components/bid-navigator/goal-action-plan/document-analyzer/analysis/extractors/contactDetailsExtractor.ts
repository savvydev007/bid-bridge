
/**
 * Extracts contact details from document content to match the Contact & Communication section
 */
export const extractContactDetails = async (content: string) => {
  const contactDetails = {
    "Official Contact Name": "",
    "Submission Portal Link": "",
    "Question Submission Process": "",
    "Where to Send Vendor Questions": "",
    "Contact Person Name, Title & Role": "",
    "Notices for the Bidder/Responder": ""
  };
  
  // Extract official contact name
  const namePattern = /contact(?:\s+person)?(?:\s+is)?[:.]?\s+([A-Z][a-z]+\s+[A-Z][a-z]+)/i;
  const nameMatch = content.match(namePattern);
  if (nameMatch && nameMatch[1]) {
    contactDetails["Official Contact Name"] = nameMatch[1].trim();
  }
  
  // Extract email for questions
  const emailPattern = /questions(?:[^@]+)([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i;
  const emailMatch = content.match(emailPattern);
  if (emailMatch && emailMatch[1]) {
    contactDetails["Where to Send Vendor Questions"] = emailMatch[1].trim();
  }
  
  // Extract submission portal link
  const linkPattern = /(https?:\/\/[^\s]+)[^\w.]/g;
  const linkMatch = content.match(linkPattern);
  if (linkMatch && linkMatch[0]) {
    contactDetails["Submission Portal Link"] = linkMatch[0].trim().replace(/[^\w\d:/.\-_]/g, '');
  }
  
  // Extract question submission process
  const questionPattern = /questions\s+must\s+be\s+submitted\s+([^.]+)\./i;
  const questionMatch = content.match(questionPattern);
  if (questionMatch && questionMatch[1]) {
    contactDetails["Question Submission Process"] = questionMatch[1].trim();
  }
  
  // Extract contact person role/title
  if (contactDetails["Official Contact Name"]) {
    const rolePattern = new RegExp(`${contactDetails["Official Contact Name"]}[\\s,]+(is|as)\\s+the\\s+([^.,]+)`, 'i');
    const roleMatch = content.match(rolePattern);
    if (roleMatch && roleMatch[2]) {
      contactDetails["Contact Person Name, Title & Role"] = 
        `${contactDetails["Official Contact Name"]}, ${roleMatch[2].trim()}`;
    }
  }
  
  return contactDetails;
};
