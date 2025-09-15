
import { CompletedSection, MergedDocument, DocumentSection, DocuMergeData } from '../types';
import { generateTOCContent, generateSectionContent } from './contentGenerator';
import { generateCoverPageHTML } from '../../cover-page-builder/StyleTemplates';

export const mergeDocuments = async (data: DocuMergeData): Promise<MergedDocument> => {
  try {
    const sections: DocumentSection[] = [];
    let currentPageNumber = 1;

    // Extract RPTDR data for footer
    const rptdrData = data.rptdrData || {};

    // Always include cover page first (if data exists or fallback)
    const coverPageData = data.coverPageData || {
      companyName: data.companyName || 'Your Company',
      projectTitle: data.projectTitle || 'Proposal Document',
      solicitationNumber: rptdrData.solicitationNumber || '',
      bidderName: '',
      date: new Date().toISOString().split('T')[0],
      tagline: '',
      logoUrl: '',
      coverImageUrl: ''
    };

    const coverPageHTML = generateCoverPageHTML(coverPageData, data.documentStyle);
    
    if (coverPageHTML && coverPageHTML.trim() !== '') {
      sections.push({
        title: 'Cover Page',
        content: coverPageHTML,
        type: 'cover',
        pageNumber: currentPageNumber
      });
      currentPageNumber++;
      // console.log('✅ Cover page added successfully');
    } else {
      // console.log('❌ Cover page HTML generation failed or returned empty');
    }

    // Add Table of Contents if enabled and we have content sections
    if (data.tocEnabled && data.completedSections.length > 0) {
      // console.log('📋 Generating table of contents...');
      const tocHTML = generateTOCContent(
        data.completedSections, 
        data.documentStyle, 
        currentPageNumber,
        sections.length > 0 // has cover page
      );
      
      sections.push({
        title: 'Table of Contents',
        content: tocHTML,
        type: 'toc',
        pageNumber: currentPageNumber
      });
      currentPageNumber++;
      // console.log('✅ Table of contents added');
    }

    // Add all completed sections with RPTDR data for footer
    // console.log('📝 Adding completed sections...');
    for (const section of data.completedSections) {
      // console.log(`Processing section: ${section.proposalType}`);
      const sectionHTML = await generateSectionContent(
        section, 
        data.documentStyle, 
        currentPageNumber,
        rptdrData
      );
      
      sections.push({
        title: section.title || section.proposalType,
        content: sectionHTML,
        type: 'proposal',
        pageNumber: currentPageNumber
      });
      currentPageNumber++;
      // console.log(`✅ Section ${section.proposalType} added`);
    }

    // Combine all sections into a single document
    const combinedContent = sections.map(section => section.content).join(`\n<div class="page-divider" style="margin-bottom:5px;"></div>\n`);

    return {
      title: data.projectTitle || 'Complete Proposal',
      content: combinedContent,
      sections
    };

  } catch (error) {
    console.error('❌ Error in mergeDocuments:', error);
    throw error;
  }
};
