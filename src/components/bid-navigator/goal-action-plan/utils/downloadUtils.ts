
/**
 * Generates downloadable content from the GAP data
 */
export const generateDownloadContent = (data: any) => {
  if (!data) return 'No data available';
  
  let content = `GOAL ACTION PLAN REPORT\n`;
  content += `==========================================\n\n`;
  
  // Add project info if available
  if (data.basicInfo) {
    content += `Project: ${data.basicInfo.title || 'Untitled Project'}\n`;
    content += `Agency: ${data.basicInfo.agency || 'Unknown Agency'}\n`;
    content += `RFP Number: ${data.basicInfo.rfpNumber || 'Not specified'}\n`;
    content += `Deadline: ${data.basicInfo.deadline || 'Not specified'}\n\n`;
  }
  
  content += `Generated: ${new Date().toLocaleDateString()}\n\n`;
  content += `==========================================\n\n`;
  
  // Add insight summary if available
  if (data.insightSummary) {
    content += `EXECUTIVE SUMMARY\n`;
    content += `------------------------------------------\n`;
    content += `${data.insightSummary}\n\n`;
  }
  
  // Add sections
  const sections = [
    { id: 1, title: "Solicitation Details" },
    { id: 2, title: "Solicitation Overview" },
    { id: 3, title: "Contact Details & Submission Procedures" },
    { id: 4, title: "Clarification & Pre-Submission Process" },
    { id: 5, title: "Bid Eligibility & Vendor Requirements" },
    { id: 6, title: "Financial Overview" },
    { id: 7, title: "Submission Format & Method" },
    { id: 8, title: "Submission Deadline & Important Dates" },
    { id: 9, title: "Deliverables and Requirements" },
    { id: 10, title: "Pricing & Cost Breakdown" },
    { id: 11, title: "Actionable Forms & Compliance Documents" },
    { id: 12, title: "Post-Submission & Award Process" },
    { id: 13, title: "Contract Terms & Conditions" },
    { id: 14, title: "Performance Metrics & Deliverables" },
    { id: 15, title: "Past Incumbents & Award History" },
    { id: 16, title: "Appendices & Reference Materials" }
  ];
  
  sections.forEach(section => {
    content += `SECTION ${section.id}: ${section.title}\n`;
    content += `------------------------------------------\n`;
    
    // Add section-specific content if available
    switch (section.id) {
      case 1:
        if (data.basicInfo) {
          content += `This ${data.basicInfo.agency || 'agency'} solicitation (${data.basicInfo.rfpNumber || 'No RFP number'}) requires a response by ${data.basicInfo.deadline || 'the specified deadline'}.\n`;
        } else {
          content += `Review all documents carefully to ensure compliance with submission requirements.\n`;
        }
        break;
      case 2:
        content += data.insightSummary || "Review the solicitation to understand the scope, requirements, and evaluation criteria.\n";
        break;
      case 3:
        if (data.contactDetails && data.contactDetails.length > 0) {
          content += `The primary contact is ${data.contactDetails[0].name || 'listed in the solicitation'}. Ensure all communications follow the specified protocols to maintain compliance.\n`;
          data.contactDetails.forEach((contact: any, index: number) => {
            if (contact.name) {
              content += `- ${contact.name}${contact.title ? `, ${contact.title}` : ''}${contact.email ? `, ${contact.email}` : ''}${contact.phone ? `, ${contact.phone}` : ''}\n`;
            }
          });
        } else {
          content += "Identify the primary contact in the solicitation. Ensure all communications follow the specified protocols to maintain compliance.\n";
        }
        break;
      // Add other sections as needed
      default:
        content += "Review the section in the solicitation document for complete details.\n";
    }
    
    content += `\n`;
  });
  
  // Add next steps
  content += `RECOMMENDED NEXT STEPS:\n`;
  content += `------------------------------------------\n`;
  if (data.nextSteps && data.nextSteps.length > 0) {
    data.nextSteps.forEach((step: string, index: number) => {
      content += `${index + 1}. ${step}\n`;
    });
  } else {
    content += "1. Create a proposal response schedule\n";
    content += "2. Assign team roles and responsibilities\n";
    content += "3. Begin drafting response approach\n";
  }
  
  // Add key findings
  if (data.keyFindings && data.keyFindings.length > 0) {
    content += `\nKEY FINDINGS:\n`;
    content += `------------------------------------------\n`;
    data.keyFindings.forEach((finding: string, index: number) => {
      content += `- ${finding}\n`;
    });
  }
  
  content += `\n==========================================\n`;
  content += `This report is AI-generated based on available document content and should be\n`;
  content += `reviewed for accuracy. The information provided is meant to guide your bid\n`;
  content += `response strategy but should not replace thorough document review and professional judgment.\n`;
  
  return content;
};
