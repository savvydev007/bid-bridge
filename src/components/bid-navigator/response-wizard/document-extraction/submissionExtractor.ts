
/**
 * Utilities for extracting submission format information
 */

/**
 * Extract submission format & method
 */
export const extractSubmissionFormat = (content: string): Array<{format: string; details: string}> => {
  if (!content) return [];
  const submissionFormat: Array<{format: string; details: string}> = [];
  
  // Look for submission format sections
  const submissionSections = content.match(/(?:Submission|Format|Proposal Format|Instructions for Submission):?(?:\s*\n)?([\s\S]+?)(?:\n\s*\n|\n\s*\d|\n\s*[A-Z]|$)/gi);
  
  if (submissionSections) {
    submissionSections.forEach(section => {
      // Extract delivery method
      const deliveryMatch = section.match(/(?:electronic|hard copy|email|portal|web|delivery|submission method)(?:[^\n.]+)/gi);
      if (deliveryMatch) {
        deliveryMatch.forEach(match => {
          submissionFormat.push({
            format: "Delivery Method",
            details: match.trim()
          });
        });
      }
      
      // Extract copy requirements
      const copiesMatch = section.match(/(?:copies|original|duplicate)(?:[^\n.]+)/gi);
      if (copiesMatch) {
        copiesMatch.forEach(match => {
          submissionFormat.push({
            format: "Copies Required",
            details: match.trim()
          });
        });
      }
      
      // Extract formatting requirements
      const formattingMatch = section.match(/(?:page limit|font size|margins|page numbering|page format)(?:[^\n.]+)/gi);
      if (formattingMatch) {
        formattingMatch.forEach(match => {
          submissionFormat.push({
            format: "Formatting Requirements",
            details: match.trim()
          });
        });
      }
      
      // Extract file type requirements
      const fileTypeMatch = section.match(/(?:file type|PDF|Word|Excel|\.docx|\.xlsx|\.pdf)(?:[^\n.]+)/gi);
      if (fileTypeMatch) {
        fileTypeMatch.forEach(match => {
          submissionFormat.push({
            format: "File Types",
            details: match.trim()
          });
        });
      }
    });
  }
  
  return submissionFormat;
};
