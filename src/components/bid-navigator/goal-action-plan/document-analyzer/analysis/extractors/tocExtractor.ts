
/**
 * Extracts table of contents from document content
 * Updated to use purely browser-compatible JavaScript
 */
export const extractTocData = async (content: string) => {
  const tocItems = [];
  let id = 1;
  
  // Look for common TOC patterns
  // Pattern 1: Section X.X [Title] ... Page XX
  const pattern1 = /([0-9.]+)\s+([^.0-9]+?)(?:\s+\.+\s+|\s+\d+\s*$|\s*$)/gm;
  
  let match;
  while ((match = pattern1.exec(content)) !== null) {
    if (match[1] && match[2]) {
      tocItems.push({
        id: id++,
        section: match[1].trim(),
        title: match[2].trim(),
        page: '',
        level: match[1].split('.').length
      });
    }
  }
  
  // Pattern 2: Title ... Page XX
  const pattern2 = /^([A-Z][^.0-9\n]{5,50})(?:\s+\.+\s+|\s+)(\d+)\s*$/gm;
  while ((match = pattern2.exec(content)) !== null) {
    if (match[1]) {
      tocItems.push({
        id: id++,
        section: '',
        title: match[1].trim(),
        page: match[2] ? match[2].trim() : '',
        level: 1
      });
    }
  }
  
  // Look for capitalized section headings
  if (tocItems.length === 0) {
    const pattern3 = /^([A-Z][A-Z\s]+[A-Z])$/gm;
    while ((match = pattern3.exec(content)) !== null) {
      if (match[1]) {
        tocItems.push({
          id: id++,
          section: '',
          title: match[1].trim(),
          page: '',
          level: 1
        });
      }
    }
  }
  
  return tocItems;
};
