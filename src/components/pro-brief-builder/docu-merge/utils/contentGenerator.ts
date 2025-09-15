import { CompletedSection } from '../types';
import { SECTION_TITLES } from './sectionConfig';
import { getStyleConfig } from './documentStyles';
import { getQuestionsForProposalType } from '../../response-wizard/proposal-flows/questionDefinitions';
import { sanitizeHtml } from '@/hooks/smart-match/utils/content-sanitizer';

const PAGE_HEIGHT = 11; // inches
const PAGE_WIDTH = 8.5; // inches
const MARGIN = 1; // inches
const CONTENT_HEIGHT = PAGE_HEIGHT - (MARGIN * 2); // inches
const LINE_HEIGHT = 0.25; // inches (approximate)
const HEADER_HEIGHT = 0.5; // inches
const FOOTER_HEIGHT = 0.5; // inches

const calculateContentHeight = (content: string): number => {
  // Approximate height calculation based on content
  const lines = content.split('\n').length;
  const headers = (content.match(/<h[1-6]/g) || []).length;
  const tables = (content.match(/<table/g) || []).length;
  const lists = (content.match(/<ul|<ol/g) || []).length;
  
  // Calculate approximate height
  const baseHeight = lines * LINE_HEIGHT;
  const headerHeight = headers * HEADER_HEIGHT;
  const tableHeight = tables * 2; // Approximate table height
  const listHeight = lists * 1.5; // Approximate list height
  
  return baseHeight + headerHeight + tableHeight + listHeight;
};

export const generateTOCContent = (
  sections: CompletedSection[], 
  documentStyle: string, 
  tocPageNumber: number,
  hasCoverPage: boolean
): string => {
  const styleConfig = getStyleConfig(documentStyle);
  
  let tocHTML = `
    <div style="
      ${styleConfig.pageStyle}
      page-break-after: always;
      background-color: white;
    ">
      <div style="margin-bottom: 2rem;">
        <h1 style="${styleConfig.titleStyle}">Table of Contents</h1>
      </div>
      <div>
  `;

  let sectionPageNumber = tocPageNumber + 1;
  
  sections.forEach((section) => {
    const title = SECTION_TITLES[section.proposalType] || section.proposalType;
    const questions = getQuestionsForProposalType(section.proposalType);
    
    // Calculate total content height for this section
    let sectionHeight = HEADER_HEIGHT; // Section title height
    questions.forEach((question) => {
      const response = section.responses[question.id];
      if (response && (typeof response === 'string' ? response.trim() !== '' : response != null)) {
        const questionContent = typeof response === 'string' ? response : String(response);
        sectionHeight += HEADER_HEIGHT + calculateContentHeight(questionContent);
      }
    });

    // Calculate number of pages this section will take
    const pagesInSection = Math.ceil(sectionHeight / CONTENT_HEIGHT);
    
    // Add main section entry
    tocHTML += `
      <div style="
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.75rem 0;
        border-bottom: 1px dotted #ccc;
        margin-bottom: 0.5rem;
      ">
        <span style="${styleConfig.tocItemStyle}">${title}</span>
        <span style="${styleConfig.tocPageStyle}">${sectionPageNumber}${pagesInSection > 1 ? `-${sectionPageNumber + pagesInSection - 1}` : ''}</span>
      </div>
    `;
    
    // Add sub-entries for each question that has a response
    questions.forEach((question) => {
      const response = section.responses[question.id];
      if (response && (typeof response === 'string' ? response.trim() !== '' : response != null)) {
        tocHTML += `
          <div style="
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.5rem 0 0.5rem 2rem;
            margin-bottom: 0.25rem;
          ">
            <span style="${styleConfig.tocItemStyle} font-size: 10pt; color: #666;">${question.title}</span>
            <span style="${styleConfig.tocPageStyle} font-size: 10pt;">${sectionPageNumber}</span>
          </div>
        `;
      }
    });
    
    sectionPageNumber += pagesInSection;
  });

  tocHTML += `
      </div>
      <div style="${styleConfig.pageNumberStyle}">Page ${tocPageNumber}</div>
    </div>
  `;
  return tocHTML;
};

export const generateSectionContent = async (
  section: CompletedSection, 
  documentStyle: string, 
  pageNumber: number,
  rptdrData?: { solicitationNumber?: string; issuingAgency?: string }
): Promise<string> => {
  const styleConfig = getStyleConfig(documentStyle);
  const title = SECTION_TITLES[section.proposalType] || section.proposalType;
  const questions = getQuestionsForProposalType(section.proposalType);
  
  let content = '';
  let currentPageNumber = pageNumber;
  let currentContentHeight = 0;
  
  // Add section header
  content += `
    <div style="
      ${styleConfig.pageStyle}
      page-break-before: always;
      background-color: white;
    ">
      <h1 style="${styleConfig.sectionTitleStyle}">${title}</h1>
  `;
  currentContentHeight += HEADER_HEIGHT;

  // Process each question and its response
  questions.forEach((question) => {
    const response = section.responses[question.id];
    if (!response || (typeof response === 'string' && response.trim() === '')) {
      return;
    }

    // Calculate content height for this question
    const questionContent = typeof response === 'string' ? response : String(response);
    const questionHeight = calculateContentHeight(questionContent);

    console.log("currentContentHeight:", currentContentHeight)
    console.log("questionHeight:", questionHeight)
    console.log("contentHeight:", CONTENT_HEIGHT)

    // Check if we need a page break
    if (currentContentHeight + questionHeight > CONTENT_HEIGHT) {
      // Add footer to current page
      content += `<div style="${styleConfig.pageNumberStyle}">Page ${currentPageNumber}</div>`;
      content += '</div>'; // Close current page div
      
      // Start new page
      currentPageNumber++;
      content += `
        <div class="page-divider" style="margin-bottom:5px;"></div>
        <div style="
          ${styleConfig.pageStyle}
          page-break-before: always;
        ">
      `;
      currentContentHeight = 0;
    }

    // Add question title as subsection header
    content += `<h2 style="${styleConfig.subSectionTitleStyle}">${question.title}</h2>`;
    currentContentHeight += HEADER_HEIGHT;

    // Add response content
    if (typeof response === 'string') {
      content += `<div style="${styleConfig.contentStyle}">${sanitizeHtml(response)}</div>`;
    } else if (Array.isArray(response)) {
      content += `<div style="${styleConfig.contentStyle}"><ul style="list-style-type: disc; padding-left: 1.5rem; text-align: left;">`;
      response.forEach((item) => {
        const text = typeof item === 'string' ? item : item.name || 'Attached file';
        content += `<li style="margin-bottom: 0.25rem; text-align: left;">${text}</li>`;
      });
      content += '</ul></div>';
    } else {
      content += `<div style="${styleConfig.contentStyle}">${sanitizeHtml(String(response))}</div>`;
    }
    
    currentContentHeight += questionHeight;
  });

  // Add final footer
  const footerInfo = [];
  if (rptdrData?.solicitationNumber) {
    footerInfo.push(`Solicitation: ${rptdrData.solicitationNumber}`);
  }
  if (rptdrData?.issuingAgency) {
    footerInfo.push(`Agency: ${rptdrData.issuingAgency}`);
  }
  footerInfo.push(`Page ${currentPageNumber}`);

  content += `<div style="${styleConfig.pageNumberStyle}">${footerInfo.join(' | ')}</div>`;
  content += '</div>';
  
  return content;
};
