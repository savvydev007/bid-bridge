
import { CompileData, CompiledDocument, DocumentSection, TOCEntry, CompletedSection } from '../types';
import { generateCoverPageHTML } from '../../cover-page-builder/StyleTemplates';
import { getQuestionsForProposalType } from '../../response-wizard/proposal-flows/questionDefinitions';
import { sanitizeHtml } from '@/hooks/smart-match/utils/content-sanitizer';

const SECTION_TITLES: Record<string, string> = {
  executiveSummary: 'Executive Summary',
  technicalProposal: 'Technical Approach',
  costProposal: 'Cost Proposal',
  capabilityStatement: 'Capability Statement',
  managementProposal: 'Management Approach',
  pastPerformanceProposal: 'Past Performance',
  pastPerformanceSection: 'Past Performance',
  complianceProposal: 'Compliance & Certifications',
  smallBusinessPlan: 'Small Business Plan',
  transitionPlan: 'Transition Plan'
};

export const assembleCompleteDocument = async (data: CompileData): Promise<CompiledDocument> => {
  const sections: DocumentSection[] = [];
  let currentPageNumber = 1;
  let totalWordCount = 0;

  // 1. Generate Cover Page (if available)
  const hasCoverPageContent = data.coverPageData && Object.keys(data.coverPageData).length > 0 && 
    Object.values(data.coverPageData).some(value => value && value.toString().trim() !== '');
  
  if (hasCoverPageContent) {
    const coverPageHTML = generateCoverPageHTML(data.coverPageData, data.documentStyle);
    sections.push({
      id: 'cover-page',
      title: 'Cover Page',
      content: wrapInPageContainer(coverPageHTML, currentPageNumber, 'cover', data.documentStyle),
      pageNumber: currentPageNumber,
      type: 'cover'
    });
    currentPageNumber++;
  }

  // 2. Sort content sections by completion order
  const sortedSections = data.completedSections
    .filter(section => section.responses && Object.keys(section.responses).length > 0)
    .sort((a, b) => a.order - b.order);

  // 3. Generate Table of Contents (if enabled and we have content)
  const hasTOC = data.includeTableOfContents && sortedSections.length > 0;
  if (hasTOC) {
    const tocEntries: TOCEntry[] = sortedSections.map((section, index) => ({
      title: SECTION_TITLES[section.proposalType] || section.proposalType,
      pageNumber: currentPageNumber + 1 + index,
      level: 1
    }));

    const tocHTML = generateTOCHTML(tocEntries, data.documentStyle);
    sections.push({
      id: 'table-of-contents',
      title: 'Table of Contents',
      content: wrapInPageContainer(tocHTML, currentPageNumber, 'toc', data.documentStyle),
      pageNumber: currentPageNumber,
      type: 'toc'
    });
    currentPageNumber++;
  }

  // 4. Generate Content Sections
  for (const section of sortedSections) {
    const sectionHTML = await generateSectionHTML(section, data.documentStyle);
    const wordCount = countWords(sectionHTML);
    totalWordCount += wordCount;

    sections.push({
      id: section.proposalType,
      title: SECTION_TITLES[section.proposalType] || section.proposalType,
      content: wrapInPageContainer(sectionHTML, currentPageNumber, 'content', data.documentStyle),
      pageNumber: currentPageNumber,
      type: 'content'
    });
    currentPageNumber++;
  }

  // 5. Assemble complete HTML document
  const completeHTML = assembleHTML(sections, data);

  return {
    title: `${data.projectTitle} - Complete Proposal`,
    htmlContent: completeHTML,
    sections,
    hasCoverPage: hasCoverPageContent,
    hasTOC,
    totalPages: currentPageNumber - 1,
    wordCount: totalWordCount
  };
};

const generateTOCHTML = (entries: TOCEntry[], documentStyle: string): string => {
  const styleConfig = getStyleConfig(documentStyle);
  
  let tocHTML = `
    <div style="${styleConfig.containerStyle}">
      <h1 style="${styleConfig.titleStyle}">Table of Contents</h1>
      <div style="margin-top: 2rem;">
  `;

  entries.forEach(entry => {
    tocHTML += `
      <div style="
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.75rem 0;
        border-bottom: 1px dotted #ccc;
        margin-bottom: 0.5rem;
      ">
        <span style="${styleConfig.tocItemStyle}">${entry.title}</span>
        <span style="${styleConfig.tocPageStyle}">${entry.pageNumber}</span>
      </div>
    `;
  });

  tocHTML += `
      </div>
    </div>
  `;
  
  return tocHTML;
};

const generateSectionHTML = async (section: CompletedSection, documentStyle: string): Promise<string> => {
  const styleConfig = getStyleConfig(documentStyle);
  const questions = getQuestionsForProposalType(section.proposalType);
  const sectionTitle = SECTION_TITLES[section.proposalType] || section.proposalType;

  let html = `
    <div style="${styleConfig.containerStyle}">
      <h1 style="${styleConfig.sectionTitleStyle}">${sectionTitle}</h1>
  `;

  // Process each question and response
  questions.forEach(question => {
    const response = section.responses[question.id];
    if (!response || (typeof response === 'string' && response.trim() === '')) {
      return;
    }

    html += `<h2 style="${styleConfig.subSectionTitleStyle}">${question.title}</h2>`;

    if (typeof response === 'string') {
      html += `<div style="${styleConfig.contentStyle}">${sanitizeHtml(response)}</div>`;
    } else if (Array.isArray(response)) {
      html += `<div style="${styleConfig.contentStyle}"><ul style="list-style-type: disc; padding-left: 1.5rem;">`;
      response.forEach(item => {
        const text = typeof item === 'string' ? item : item.name || 'Attached file';
        html += `<li style="margin-bottom: 0.25rem;">${text}</li>`;
      });
      html += '</ul></div>';
    } else {
      html += `<div style="${styleConfig.contentStyle}">${sanitizeHtml(String(response))}</div>`;
    }
  });

  html += '</div>';
  return html;
};

const wrapInPageContainer = (content: string, pageNumber: number, type: string, documentStyle: string): string => {
  const showPageNumber = type !== 'cover';
  
  return `
    <div class="document-page" style="
      min-height: calc(11in - 2in);
      padding: 1in;
      margin: 0;
      position: relative;
      page-break-after: always;
      background: white;
    ">
      ${content}
      ${showPageNumber ? `
        <div style="
          position: absolute;
          bottom: 0.5in;
          right: 1in;
          font-size: 10pt;
          color: #666;
          font-family: 'Calibri', sans-serif;
        ">
          Page ${pageNumber}
        </div>
      ` : ''}
    </div>
  `;
};

const assembleHTML = (sections: DocumentSection[], data: CompileData): string => {
  return `
    <div class="complete-document" style="
      font-family: 'Calibri', sans-serif;
      line-height: 1.6;
      color: #333;
      background: white;
    ">
      ${sections.map(section => section.content).join('')}
    </div>
  `;
};

const getStyleConfig = (documentStyle: string) => {
  const baseStyles = {
    containerStyle: 'margin: 0; padding: 0;',
    titleStyle: 'font-size: 24pt; font-weight: bold; color: #004aad; margin: 0 0 2rem 0; text-align: center;',
    sectionTitleStyle: 'font-size: 18pt; font-weight: bold; color: #004aad; margin: 0 0 1.5rem 0; text-align: left;',
    subSectionTitleStyle: 'font-size: 14pt; font-weight: bold; color: #004aad; margin: 1.5rem 0 1rem 0; text-align: left;',
    contentStyle: 'margin-bottom: 1rem; font-size: 11pt; line-height: 1.6; text-align: left;',
    tocItemStyle: 'font-size: 11pt; color: #333;',
    tocPageStyle: 'font-size: 11pt; color: #004aad; font-weight: bold;'
  };

  switch (documentStyle) {
    case 'elegant':
      return {
        ...baseStyles,
        titleStyle: baseStyles.titleStyle.replace('#004aad', '#004aad').replace('center', 'center') + ' border-bottom: 3px solid #ffd700; padding-bottom: 1rem;',
        sectionTitleStyle: baseStyles.sectionTitleStyle + ' border-bottom: 2px solid #ffd700; padding-bottom: 0.5rem;'
      };
    case 'professional':
      return {
        ...baseStyles,
        sectionTitleStyle: baseStyles.sectionTitleStyle + ' border-left: 6pt solid #004aad; padding-left: 1rem;',
        subSectionTitleStyle: baseStyles.subSectionTitleStyle + ' border-left: 3pt solid #004aad; padding-left: 0.5rem;'
      };
    case 'standard':
      return {
        ...baseStyles,
        titleStyle: baseStyles.titleStyle.replace('#004aad', '#000'),
        sectionTitleStyle: baseStyles.sectionTitleStyle.replace('#004aad', '#000') + ' border-bottom: 1pt solid #333; padding-bottom: 0.5rem;',
        subSectionTitleStyle: baseStyles.subSectionTitleStyle.replace('#004aad', '#000')
      };
    case 'basic':
      return {
        ...baseStyles,
        titleStyle: 'font-size: 16pt; font-weight: bold; color: #000; margin: 0 0 1.5rem 0; text-align: center; text-transform: uppercase;',
        sectionTitleStyle: 'font-size: 14pt; font-weight: bold; color: #000; margin: 0 0 1rem 0; text-align: left; text-transform: uppercase;',
        subSectionTitleStyle: 'font-size: 12pt; font-weight: bold; color: #000; margin: 1rem 0 0.5rem 0; text-align: left;',
        contentStyle: 'margin-bottom: 0.75rem; font-size: 10pt; line-height: 1.4; text-align: left;'
      };
    default:
      return baseStyles;
  }
};

const countWords = (html: string): number => {
  const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.split(' ').filter(word => word.length > 0).length;
};
