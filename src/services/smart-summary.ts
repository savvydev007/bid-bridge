import { 
  FlatSummaryData, 
  FlatSummaryCategory 
} from '@/components/bid-navigator/goal-action-plan/sections/smart-summary/summaryTypes';

export const formatSummaryForExport = (summaryData: FlatSummaryData): string => {
  let formattedText = "# SMART SUMMARY\n\n";
  
  Object.entries(summaryData).forEach(([category, categoryData]) => {
    formattedText += `## ${category}\n\n`;
    
    // Add category summary
    formattedText += `${categoryData.summary}\n\n`;
    
    // Add fields if available
    if (categoryData.fields) {
      Object.entries(categoryData.fields).forEach(([field, value]) => {
        // Only skip truly empty fields, preserve all other content even if it indicates nothing was found
        if (value !== "No relevant information located in the document." && 
            value !== "Not found in document" &&
            value !== "") {
          formattedText += `### ${field}\n${value}\n\n`;
        }
      });
    }
    
    formattedText += "\n";
  });
  
  return formattedText;
};

export const hasMeaningfulContent = (summaryData: FlatSummaryData): boolean => {
  if (!summaryData) return false;
  
  let hasMeaningful = false;
  
  Object.values(summaryData).forEach(category => {
    if (category.summary && 
        category.summary !== "No relevant information located in the document." && 
        category.summary !== "Not found in document" &&
        category.summary.length > 10) {
      hasMeaningful = true;
    }
    
    if (category.fields) {
      Object.values(category.fields).forEach(value => {
        if (value && 
            value !== "No relevant information located in the document." && 
            value !== "Not found in document" &&
            value.length > 10) {
          hasMeaningful = true;
        }
      });
    }
  });
  
  return hasMeaningful;
};

export const extractDataPoint = (
  summaryData: FlatSummaryData, 
  category: string, 
  fieldPattern: RegExp
): string | null => {
  if (!summaryData || !summaryData[category]) return null;
  
  const categoryData = summaryData[category];
  
  // First try direct field lookup in the fields property
  if (categoryData.fields) {
    for (const [field, value] of Object.entries(categoryData.fields)) {
      if (fieldPattern.test(field) && value) {
        return value;
      }
    }
  }
  
  // Then try pattern matching in the summary
  const summaryMatch = categoryData.summary.match(fieldPattern);
  if (summaryMatch && summaryMatch[1]) {
    return summaryMatch[1].trim();
  }
  
  return null;
};

export const extractTimelineInfo = (summaryData: FlatSummaryData): Record<string, string> => {
  const timelineInfo: Record<string, string> = {};
  
  // Check multiple categories where timeline info might appear
  const categoriesToCheck = [
    "basic_solicitation_information",
    "proposal_submission_instructions",
    "other_information"
  ];
  
  // Direct field mapping
  const directFields: Record<string, string[]> = {
    submissionDeadline: ['Due Date', 'Submission Deadline', 'Proposals Due', 'Bid Due Date'],
    questionDeadline: ['Vendor Question Deadline', 'Questions Due', 'Inquiry Deadline'],
    awardDate: ['Award Date', 'Estimated Award Timeline', 'Award Timeline'],
    startDate: ['Start Date', 'Performance Period Start'],
    contractTerm: ['Contract Term', 'Period of Performance', 'Contract Duration'],
    preBidMeeting: ['Pre-Bid Details', 'Pre-Proposal Conference', 'Site Visit']
  };
  
  // Extract direct fields by looking in the fields property of each category
  Object.entries(directFields).forEach(([key, fieldNames]) => {
    if (timelineInfo[key]) return; // Already found
    
    for (const category of categoriesToCheck) {
      if (!summaryData[category]) continue;
      
      const categoryData = summaryData[category];
      
      if (categoryData.fields) {
        for (const fieldName of fieldNames) {
          if (categoryData.fields[fieldName]) {
            timelineInfo[key] = categoryData.fields[fieldName];
            break;
          }
        }
      }
      
      if (timelineInfo[key]) break; // Found a match, stop checking
    }
  });
  
  return timelineInfo;
};

export const extractContactInfo = (summaryData: FlatSummaryData): Record<string, string> => {
  const contactInfo: Record<string, string> = {};
  
  // Categories where contact info might appear
  const categoriesToCheck = [
    "basic_solicitation_information",
    "other_information",
    "location_service_area"
  ];
  
  // Direct field mapping
  const directFields: Record<string, string[]> = {
    contactName: ['Contact Person Name, Title & Role', 'Contact Person', 'Contracting Officer'],
    contactEmail: ['Contact Email', 'Email'],
    contactPhone: ['Contact Phone', 'Phone'],
    contactAddress: ['Mail To', 'Address', 'Mailing Address'],
    submissionAddress: ['How to Submit the Bid/Offer', 'Submission Address'],
    questionProcess: ['Where to Send Vendor Questions', 'Questions Process']
  };
  
  // Extract direct fields from the fields property
  Object.entries(directFields).forEach(([key, fieldNames]) => {
    if (contactInfo[key]) return; // Already found
    
    for (const category of categoriesToCheck) {
      if (!summaryData[category]) continue;
      
      const categoryData = summaryData[category];
      
      if (categoryData.fields) {
        for (const fieldName of fieldNames) {
          if (categoryData.fields[fieldName]) {
            contactInfo[key] = categoryData.fields[fieldName];
            break;
          }
        }
      }
      
      if (contactInfo[key]) break; // Found a match, stop checking
    }
  });
  
  return contactInfo;
};

export const extractEligibilityInfo = (summaryData: FlatSummaryData): Record<string, string> => {
  const eligibilityInfo: Record<string, string> = {};
  
  // Categories where eligibility info might appear
  const categoriesToCheck = [
    "eligibility_qualification_requirements",
    "basic_solicitation_information"
  ];
  
  // Direct field mapping
  const directFields: Record<string, string[]> = {
    experienceRequirements: ['Experience or Past Performance Requirements', 'Experience Requirements'],
    certifications: ['Certification/Licensing Requirements', 'Certifications Required'],
    insurance: ['Insurance Requirements', 'Insurance'],
    bonding: ['Bonding Requirements', 'Bonds Required'],
    financialRequirements: ['Financial Capability Requirements', 'Financial Requirements'],
    businessSize: ['Set Aside', 'Business Size Requirements'],
    specialEquipment: ['Special Tools/Equipment Required', 'Equipment Requirements']
  };
  
  // Extract direct fields from the fields property
  Object.entries(directFields).forEach(([key, fieldNames]) => {
    for (const category of categoriesToCheck) {
      if (!summaryData[category]) continue;
      
      const categoryData = summaryData[category];
      
      if (categoryData.fields) {
        for (const fieldName of fieldNames) {
          if (categoryData.fields[fieldName]) {
            eligibilityInfo[key] = categoryData.fields[fieldName];
            break;
          }
        }
      }
      
      if (eligibilityInfo[key]) break; // Found a match, stop checking
    }
  });
  
  return eligibilityInfo;
};

export const convertToSolicitationDetails = (summaryData: FlatSummaryData): any => {
  const result: Record<string, Record<string, { value: string | null, source: string | null }>> = {
    basic: {},
    timeline: {},
    eligibility: {},
    contact: {},
    preBid: {}
  };
  
  // Helper function to add data with source tracking
  const addField = (
    category: string, 
    field: string, 
    value: string | null, 
    source?: string
  ) => {
    if (!result[category]) {
      result[category] = {};
    }
    
    if (value && 
        value !== 'Not specified' && 
        value !== 'N/A' && 
        value !== 'None' && 
        value !== 'No relevant information located in the document.' && 
        value !== 'Not found in document') {
      result[category][field] = {
        value: value,
        source: source || 'SMART Summary extraction'
      };
    }
  };
  
  // Extract basic solicitation information
  if (summaryData['basic_solicitation_information']) {
    const basicInfo = summaryData['basic_solicitation_information'];
    
    if (basicInfo.fields) {
      addField('basic', 'agencyName', basicInfo.fields['Issued By'] || basicInfo.fields['Agency']);
      addField('basic', 'solicitationTitle', basicInfo.fields['Title'] || basicInfo.fields['Solicitation Title']);
      addField('basic', 'solicitationNumber', basicInfo.fields['Solicitation Number'] || basicInfo.fields['RFP Number']);
      addField('basic', 'contractType', basicInfo.fields['Contract Type'] || basicInfo.fields['Type of Contracted Work Needed']);
      addField('basic', 'setAside', basicInfo.fields['Set Aside']);
      addField('basic', 'solicitationType', basicInfo.fields['Solicitation Type']);
      addField('basic', 'postedDate', basicInfo.fields['Posted Date']);
      addField('basic', 'overviewOfOffer', basicInfo.fields['Comprehensive Overview of the Offer']);
    }
  }
  
  // Extract timeline information
  const timelineInfo = extractTimelineInfo(summaryData);
  
  addField('timeline', 'solicitationClosingDate', timelineInfo['submissionDeadline']);
  addField('timeline', 'vendorQuestionDeadline', timelineInfo['questionDeadline']);
  addField('timeline', 'evaluationAwardTimeline', timelineInfo['awardDate']);
  addField('timeline', 'contractStartDate', timelineInfo['startDate']);
  addField('timeline', 'contractTimeline', timelineInfo['contractTerm']);
  addField('timeline', 'preBidMeetingDate', timelineInfo['preBidMeeting']);
  
  // Extract contact information
  const contactInfo = extractContactInfo(summaryData);
  
  addField('contact', 'officialContactName', contactInfo['contactName']);
  addField('contact', 'contactTitle', contactInfo['contactTitle']);
  addField('contact', 'questionSubmissionProcess', contactInfo['questionProcess']);
  addField('contact', 'submissionAddress', contactInfo['submissionAddress'] || contactInfo['contactAddress']);
  
  // Extract eligibility requirements
  const eligibilityInfo = extractEligibilityInfo(summaryData);
  
  addField('eligibility', 'businessSize', eligibilityInfo['businessSize']);
  addField('eligibility', 'experienceRequirements', eligibilityInfo['experienceRequirements']);
  addField('eligibility', 'certificationRequirements', eligibilityInfo['certifications']);
  addField('eligibility', 'insuranceRequirements', eligibilityInfo['insurance']);
  addField('eligibility', 'bondingRequirements', eligibilityInfo['bonding']);
  addField('eligibility', 'specialEquipmentTools', eligibilityInfo['specialEquipment']);
  
  // Extract pre-bid information
  if (summaryData['basic_solicitation_information']) {
    const basicInfo = summaryData['basic_solicitation_information'];
    
    if (basicInfo.fields) {
      addField('preBid', 'preBidMeetingRequired', basicInfo.fields['Pre-Bid Meeting Required'] || (timelineInfo['preBidMeeting'] ? 'Yes' : null));
      addField('preBid', 'preBidLocation', basicInfo.fields['Pre-Bid Location'] || basicInfo.fields['Pre-Bid Details']);
    }
  }
  
  return result;
};
