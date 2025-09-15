// Helper function to extract a value from markdown-formatted text
export function extractValueFromMarkdown(text: string, fieldName: string): string {
  try {
    // Look for the field in markdown format: "- Field: value"
    const regex = new RegExp(`[\\-\\*]\\s+${fieldName}:\\s+([^\\n]+)`, 'i');
    const match = text.match(regex);
    
    if (match && match[1]) {
      const value = match[1].trim();
      return value === '' ? 'Not found in document' : value;
    }
    
    return 'Not found in document';
  } catch (error) {
    console.error(`Error extracting ${fieldName}:`, error);
    return 'Not found in document';
  }
}

// Extract a list of items from a markdown section
export function extractListFromMarkdownSection(text: string, sectionName: string): string[] {
  try {
    // Find the section by its header (e.g., "## 3. Submission Requirements:")
    const sectionRegex = new RegExp(`##\\s+\\d+\\.\\s+${sectionName}[\\s\\S]*?(?=##\\s+\\d+\\.|$)`, 'i');
    const sectionMatch = text.match(sectionRegex);
    
    if (!sectionMatch || !sectionMatch[0]) {
      return ['Not found in document'];
    }
    
    const sectionText = sectionMatch[0];
    const items: string[] = [];
    
    // Extract main bullet points and their nested content
    const mainBulletRegex = /[\-\*]\s+([^:\n]+):\s*([\s\S]*?)(?=[\-\*]\s+[^:\n]+:|$)/g;
    let mainBulletMatch;
    
    while ((mainBulletMatch = mainBulletRegex.exec(sectionText)) !== null) {
      const mainPoint = mainBulletMatch[1].trim();
      const nestedContent = mainBulletMatch[2].trim();
      
      // If there are nested bullet points
      if (nestedContent.includes('*')) {
        const nestedBullets = nestedContent
          .split('\n')
          .filter(line => line.trim().startsWith('*'))
          .map(line => line.trim().replace(/^\*\s*/, ''))
          .filter(line => line.length > 0);
        
        if (nestedBullets.length > 0) {
          // Add each nested bullet as a separate item with the main point as prefix
          nestedBullets.forEach(nested => {
            items.push(`${mainPoint}: ${nested}`);
          });
        } else {
          items.push(`${mainPoint}: ${nestedContent}`);
        }
      } else {
        // If no nested bullets, add the main point with its content
        items.push(`${mainPoint}: ${nestedContent}`);
      }
    }
    
    // If no structured content was found, fall back to simple bullet points
    if (items.length === 0) {
      const bulletRegex = /[\-\*]\s+([^\n]+)/g;
      let bulletMatch;
      
      while ((bulletMatch = bulletRegex.exec(sectionText)) !== null) {
        if (bulletMatch[1] && bulletMatch[1].trim().length > 3) {
          items.push(bulletMatch[1].trim());
        }
      }
    }
    
    return items.length > 0 ? items : ['Not found in document'];
  } catch (error) {
    console.error(`Error extracting items from ${sectionName}:`, error);
    return ['Not found in document'];
  }
} 