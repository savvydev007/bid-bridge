import { ExtractionResponse } from '../types/interface.ts';

function extractValueFromMarkdown(text: string, field: string): string {
  const regex = new RegExp(`${field}\\s*\\n([^\\n]+)`, 'i');
  const match = text.match(regex);
  return match ? match[1].trim() : 'Not found in document';
}

function extractListFromMarkdownSection(text: string, sectionName: string): string[] {
  const sectionRegex = new RegExp(`### ${sectionName}\\s*\\n([\\s\\S]*?)(?=### |$)`, 'i');
  const match = text.match(sectionRegex);
  
  if (!match) {
    // console.log(`No match found for section: ${sectionName}`);
    return [];
  }
  
  const sectionContent = match[1];
  // console.log(`Section content for ${sectionName}:`, sectionContent);
  
  const result: string[] = [];
  const lines = sectionContent.split('\n');
  let currentKey = '';
  let currentValue: string[] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    if (line.startsWith('##')) {
      // If we have a previous key-value pair, save it
      if (currentKey) {
        result.push(`${currentKey}: ${currentValue.join('\n').trim() || 'Not mentioned'}`);
      }
      // Extract the key from the line (remove the ## and trim)
      currentKey = line.replace(/^##\s*/, '').trim();
      currentValue = [];
    } else if (currentKey) {
      // This is a value line
      currentValue.push(line);
    }
  }
  
  // Save the last key-value pair
  if (currentKey) {
    result.push(`${currentKey}: ${currentValue.join('\n').trim() || 'Not mentioned'}`);
  }
  
  // console.log('Final result:', result);
  return result;
}

export function processClaudeResponse(claudeResponse: any): ExtractionResponse {
  const textContent = claudeResponse.content[0]?.text || '';
  // console.log("Claude response text:", textContent + "...");
  
  return {
    basicInformation: {
      title: extractValueFromMarkdown(textContent, 'Solicitation Title'),
      agency: extractValueFromMarkdown(textContent, 'Agency'),
      solicitationNumber: extractValueFromMarkdown(textContent, 'Solicitation Number'),
      type: extractValueFromMarkdown(textContent, 'Type'),
      dueDate: extractValueFromMarkdown(textContent, 'Due Date'),
      startDate: extractValueFromMarkdown(textContent, 'Expected Start Date'),
      contractDuration: extractValueFromMarkdown(textContent, 'Contract Duration')
    },
    contactInformation: {
      data: extractListFromMarkdownSection(textContent, 'Contact Information')
    },
    locationServiceArea: {
      data: extractListFromMarkdownSection(textContent, 'Location/Service Area')
    },
    importantDates: {
      data: extractListFromMarkdownSection(textContent, 'Important Dates and Timeline')
    },
    submissionRules: {
      data: extractListFromMarkdownSection(textContent, 'Submission Instructions / Technical Formatting Rules')
    },
    evaluationCriteria: {
      data: extractListFromMarkdownSection(textContent, 'Evaluation Criteria')
    },
    proposalStructure: {
      data: extractListFromMarkdownSection(textContent, 'Proposal Types & Volume Structure')
    },
    requiredForms: {
      data: extractListFromMarkdownSection(textContent, 'Required Forms to Complete')
    },
    scopeOfWork: {
      data: extractListFromMarkdownSection(textContent, 'Scope of Work / Deliverables')
    },
    solicitationAttachments: {
      data: extractListFromMarkdownSection(textContent, 'List of Solicitation Attachments')
    },
    pastPerformance: {
      data: extractListFromMarkdownSection(textContent, 'Past Performance & References')
    },
    attachmentsAndExhibits: {
      data: extractListFromMarkdownSection(textContent, 'Attachments & Exhibits Included in the Solicitation')
    },
    packagingAndLabeling: {
      data: extractListFromMarkdownSection(textContent, 'Packaging and Labeling Instructions')
    }
  };
} 