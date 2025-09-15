// @ts-ignore
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
// @ts-ignore
import HTMLtoDOCX from "npm:html-to-docx@1.8.0";
// @ts-ignore
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface DocumentRequest {
  responses: Record<string, any>;
  proposalType: string;
  documentStyle: string;
  projectTitle?: string;
  companyName?: string;
  coverPageData?: any;
  includeCoverPage?: boolean;
}

const formatProposalType = (type: string) => {
  if (type === 'merged_proposal') {
    return 'Proposal Package';
  }
  return type
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
};

const sanitizeHtml = (html: string): string => {
  if (!html) return '';
  
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/<link\b[^<]*(?:(?!>)<[^<]*)*>/gi, '')
    .replace(/javascript:/gi, '');
};

// Dynamic mapping function to convert response keys to human-readable titles
const generateTitleFromKey = (key: string): string => {
  return key
    .replace(/([a-z])([A-Z])/g, '$1 $2') // camelCase to spaces
    .replace(/[_-]/g, ' ') // underscores and hyphens to spaces
    .replace(/\b\w/g, l => l.toUpperCase()) // capitalize first letter of each word
    .trim();
};

// Get organized sections from responses based on actual keys
const organizeResponsesBySection = (responses: Record<string, any>, proposalType: string) => {
  // console.log('Organizing responses for proposal type:', proposalType);
  // console.log('Available response keys:', Object.keys(responses));
  
  const organizedSections: Array<{ title: string; content: any; key: string }> = [];
  
  // If it's a merged proposal, group by proposal type prefix
  if (proposalType === 'merged_proposal') {
    const groupedResponses: Record<string, Record<string, any>> = {};
    
    Object.entries(responses).forEach(([key, value]) => {
      const parts = key.split('_');
      if (parts.length >= 2) {
        const sectionType = parts[0];
        const questionKey = parts.slice(1).join('_');
        
        if (!groupedResponses[sectionType]) {
          groupedResponses[sectionType] = {};
        }
        groupedResponses[sectionType][questionKey] = value;
      } else {
        // Handle keys without underscores
        if (!groupedResponses['general']) {
          groupedResponses['general'] = {};
        }
        groupedResponses['general'][key] = value;
      }
    });
    
    // Convert grouped responses to organized sections
    Object.entries(groupedResponses).forEach(([sectionType, sectionResponses]) => {
      const sectionTitle = generateTitleFromKey(sectionType);
      Object.entries(sectionResponses).forEach(([questionKey, content]) => {
        if (content && (typeof content === 'string' ? content.trim() !== '' : true)) {
          organizedSections.push({
            title: `${sectionTitle} - ${generateTitleFromKey(questionKey)}`,
            content,
            key: `${sectionType}_${questionKey}`
          });
        }
      });
    });
  } else {
    // For single proposal types, organize by question keys
    Object.entries(responses).forEach(([key, value]) => {
      if (value && (typeof value === 'string' ? value.trim() !== '' : true)) {
        organizedSections.push({
          title: generateTitleFromKey(key),
          content: value,
          key
        });
      }
    });
  }
  
  // console.log('Organized sections:', organizedSections.map(s => ({ title: s.title, key: s.key, hasContent: !!s.content })));
  return organizedSections;
};

const generateCoverPageHTML = (coverPageData: any, documentStyle: string): string => {
  if (!coverPageData) return '';

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStyleConfig = (style: string) => {
    switch (style) {
      case 'elegant':
        return {
          fontFamily: "'Times New Roman', serif",
          headerFontSize: '2.5rem',
          bodyFontSize: '1rem',
          primaryColor: '#004aad',
          secondaryColor: '#666666'
        };
      case 'professional':
        return {
          fontFamily: "'Calibri', sans-serif",
          headerFontSize: '2.25rem',
          bodyFontSize: '0.95rem',
          primaryColor: '#004aad',
          secondaryColor: '#333333'
        };
      case 'standard':
        return {
          fontFamily: "'Arial', sans-serif",
          headerFontSize: '2rem',
          bodyFontSize: '0.9rem',
          primaryColor: '#000000',
          secondaryColor: '#444444'
        };
      case 'basic':
        return {
          fontFamily: "'Courier New', monospace",
          headerFontSize: '1.75rem',
          bodyFontSize: '0.85rem',
          primaryColor: '#000000',
          secondaryColor: '#000000'
        };
      default:
        return {
          fontFamily: "'Calibri', sans-serif",
          headerFontSize: '2.25rem',
          bodyFontSize: '0.95rem',
          primaryColor: '#004aad',
          secondaryColor: '#333333'
        };
    }
  };

  const styleConfig = getStyleConfig(documentStyle);

  return `
    <div style="
      font-family: ${styleConfig.fontFamily};
      color: ${styleConfig.primaryColor};
      min-height: 100vh;
      padding: 2rem;
      display: flex;
      flex-direction: column;
    ">
      <!-- Header -->
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem;">
        ${coverPageData.logoUrl ? `<img src="${coverPageData.logoUrl}" alt="Company Logo" style="height: 4rem; width: auto;">` : '<div></div>'}
        <div style="text-align: right; font-size: 0.9rem;">
          <div>${formatDate(coverPageData.date)}</div>
          ${coverPageData.solicitationNumber ? `<div style="font-weight: 600; margin-top: 0.25rem;">Solicitation: ${coverPageData.solicitationNumber}</div>` : ''}
        </div>
      </div>

      <!-- Cover Image -->
      ${coverPageData.coverImageUrl ? `
        <div style="display: flex; justify-content: center; margin-bottom: 2rem;">
          <img src="${coverPageData.coverImageUrl}" alt="Cover" style="max-height: 8rem; width: auto; border-radius: 0.5rem;">
        </div>
      ` : ''}

      <!-- Main Content -->
      <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; text-align: center;">
        ${coverPageData.projectTitle ? `
          <h1 style="
            font-size: ${styleConfig.headerFontSize};
            font-weight: bold;
            color: ${styleConfig.primaryColor};
            margin-bottom: 1.5rem;
            line-height: 1.2;
          ">${coverPageData.projectTitle}</h1>
        ` : ''}

        ${coverPageData.tagline ? `
          <p style="
            font-style: italic;
            font-size: ${styleConfig.bodyFontSize};
            color: ${styleConfig.secondaryColor};
            margin-bottom: 2rem;
          ">${coverPageData.tagline}</p>
        ` : ''}

        <div style="padding-top: 2rem;">
          ${coverPageData.companyName ? `
            <div style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">
              ${coverPageData.companyName}
            </div>
          ` : ''}
          
          ${coverPageData.companyAddress ? `
            <div style="
              font-size: ${styleConfig.bodyFontSize};
              color: ${styleConfig.secondaryColor};
              white-space: pre-line;
              margin-bottom: 1rem;
            ">${coverPageData.companyAddress}</div>
          ` : ''}

          ${coverPageData.bidderName ? `
            <div style="font-size: ${styleConfig.bodyFontSize}; font-weight: 500;">
              Submitted by: ${coverPageData.bidderName}
            </div>
          ` : ''}
        </div>
      </div>

      <!-- Footer Border for Elegant Style -->
      ${documentStyle === 'elegant' ? `
        <div style="
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 2px solid ${styleConfig.secondaryColor};
        "></div>
      ` : ''}
    </div>
  `;
};

const generateHtmlContent = (options: DocumentRequest): string => {
  const { responses, proposalType, documentStyle = 'professional', projectTitle = '', companyName = '', coverPageData, includeCoverPage = false } = options;
  
  // Get organized sections from actual response data
  const organizedSections = organizeResponsesBySection(responses, proposalType);
  
  if (organizedSections.length === 0) {
    console.warn('No valid sections found in responses');
    throw new Error('No content found to generate document. Please ensure you have completed some sections.');
  }
  
  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  const getStyleCSS = (style: string) => {
    switch (style) {
      case 'elegant':
        return `
          @page {
            margin: 1in;
            @top-center {
              content: "${companyName} | ${projectTitle} | ${currentDate}";
              font-family: 'Times New Roman', serif;
              font-size: 10pt;
              border-bottom: 1px solid #004aad;
              padding-bottom: 6pt;
            }
            @bottom-right {
              content: "Page " counter(page);
              font-family: 'Times New Roman', serif;
              font-size: 10pt;
            }
          }
          body { 
            font-family: 'Times New Roman', serif; 
            line-height: 1.8; 
            color: #333; 
            margin: 0;
            padding: 0;
          }
          .document-container {
            width: 8.5in;
            min-height: 11in;
            margin: 0 auto;
            background: white;
          }
          .document-content {
            width: 8.5in;
            min-height: 11in;
            padding: 1in;
            margin: 0 auto;
            box-sizing: border-box;
            background: white;
          }
          .document-title { 
            text-align: center; 
            font-size: 24px; 
            font-weight: bold; 
            color: #004aad; 
            margin-bottom: 30px; 
            border-bottom: 3px solid #ffd700; 
            padding-bottom: 15px; 
          }
          .question-title { 
            font-size: 18px; 
            font-weight: bold; 
            color: #004aad; 
            margin-top: 30px; 
            margin-bottom: 15px; 
            font-style: italic;
          }
          .response-content { 
            margin-bottom: 25px; 
            font-size: 14px; 
            line-height: 1.8; 
          }
          .footer-quote {
            text-align: center;
            font-style: italic;
            margin-top: 40px;
            padding: 20px;
            border-left: 4px solid #004aad;
            background-color: #f8f9fa;
          }
        `;
      case 'professional':
        return `
          @page {
            margin: 1in;
            @top-center {
              content: "${companyName} | ${projectTitle} | ${currentDate}";
              font-family: 'Calibri', sans-serif;
              font-size: 10pt;
              border-bottom: 1px solid #004aad;
              padding-bottom: 6pt;
            }
            @bottom-right {
              content: "Page " counter(page);
              font-family: 'Calibri', sans-serif;
              font-size: 10pt;
            }
          }
          body { 
            font-family: 'Calibri', sans-serif; 
            line-height: 1.6; 
            color: #333; 
            margin: 0;
            padding: 0;
          }
          .document-container {
            width: 8.5in;
            min-height: 11in;
            margin: 0 auto;
            background: white;
          }
          .document-content {
            width: 8.5in;
            min-height: 11in;
            padding: 1in;
            margin: 0 auto;
            box-sizing: border-box;
            background: white;
          }
          .document-title { 
            text-align: left; 
            font-size: 22px; 
            font-weight: bold; 
            color: #004aad; 
            margin-bottom: 25px; 
            border-left: 6px solid #004aad; 
            padding-left: 15px; 
          }
          .question-title { 
            font-size: 16px; 
            font-weight: bold; 
            color: #333; 
            margin-top: 25px; 
            margin-bottom: 12px; 
          }
          .response-content { 
            margin-bottom: 20px; 
            font-size: 12px; 
            line-height: 1.6; 
          }
        `;
      case 'standard':
        return `
          @page {
            margin: 1in;
            @top-center {
              content: "${companyName} | ${projectTitle} | ${currentDate}";
              font-family: 'Arial', sans-serif;
              font-size: 10pt;
              border-bottom: 1px solid #333;
              padding-bottom: 6pt;
            }
            @bottom-right {
              content: "Page " counter(page);
              font-family: 'Arial', sans-serif;
              font-size: 10pt;
            }
          }
          body { 
            font-family: 'Arial', sans-serif; 
            line-height: 1.5; 
            color: #000; 
            margin: 0;
            padding: 0;
          }
          .document-container {
            width: 8.5in;
            min-height: 11in;
            margin: 0 auto;
            background: white;
          }
          .document-content {
            width: 8.5in;
            min-height: 11in;
            padding: 1in;
            margin: 0 auto;
            box-sizing: border-box;
            background: white;
          }
          .document-title { 
            text-align: left; 
            font-size: 20px; 
            font-weight: bold; 
            color: #000; 
            margin-bottom: 20px; 
            border-bottom: 2px solid #333; 
            padding-bottom: 10px; 
          }
          .question-title { 
            font-size: 14px; 
            font-weight: bold; 
            color: #000; 
            margin-top: 20px; 
            margin-bottom: 10px; 
          }
          .response-content { 
            margin-bottom: 15px; 
            font-size: 12px; 
            line-height: 1.5; 
          }
        `;
      case 'basic':
        return `
          @page {
            margin: 1in;
            @top-center {
              content: "${companyName} | ${projectTitle} | ${currentDate}";
              font-family: 'Courier New', monospace;
              font-size: 10pt;
              border-bottom: 1px solid #000;
              padding-bottom: 6pt;
            }
            @bottom-right {
              content: "Page " counter(page);
              font-family: 'Courier New', monospace;
              font-size: 10pt;
            }
          }
          body { 
            font-family: 'Courier New', monospace; 
            line-height: 1.4; 
            color: #000; 
            margin: 0;
            padding: 0;
          }
          .document-container {
            width: 8.5in;
            min-height: 11in;
            margin: 0 auto;
            background: white;
          }
          .document-content {
            width: 8.5in;
            min-height: 11in;
            padding: 1in;
            margin: 0 auto;
            box-sizing: border-box;
            background: white;
          }
          .document-title { 
            text-align: left; 
            font-size: 16px; 
            font-weight: bold; 
            color: #000; 
            margin-bottom: 15px; 
            text-transform: uppercase; 
          }
          .question-title { 
            font-size: 12px; 
            font-weight: bold; 
            color: #000; 
            margin-top: 15px; 
            margin-bottom: 8px; 
            text-transform: uppercase; 
          }
          .response-content { 
            margin-bottom: 12px; 
            font-size: 11px; 
            line-height: 1.4; 
          }
        `;
      default:
        return `
          @page {
            margin: 1in;
            @top-center {
              content: "${companyName} | ${projectTitle} | ${currentDate}";
              font-family: 'Calibri', sans-serif;
              font-size: 10pt;
              border-bottom: 1px solid #004aad;
              padding-bottom: 6pt;
            }
            @bottom-right {
              content: "Page " counter(page);
              font-family: 'Calibri', sans-serif;
              font-size: 10pt;
            }
          }
          body { 
            font-family: 'Calibri', sans-serif; 
            line-height: 1.6; 
            color: #333; 
            margin: 0;
            padding: 0;
          }
          .document-container {
            width: 8.5in;
            min-height: 11in;
            margin: 0 auto;
            background: white;
          }
          .document-content {
            width: 8.5in;
            min-height: 11in;
            padding: 1in;
            margin: 0 auto;
            box-sizing: border-box;
            background: white;
          }
          .document-title { 
            text-align: left; 
            font-size: 22px; 
            font-weight: bold; 
            color: #004aad; 
            margin-bottom: 25px; 
            border-left: 6px solid #004aad; 
            padding-left: 15px; 
          }
          .question-title { 
            font-size: 16px; 
            font-weight: bold; 
            color: #333; 
            margin-top: 25px; 
            margin-bottom: 12px; 
          }
          .response-content { 
            margin-bottom: 20px; 
            font-size: 12px; 
            line-height: 1.6; 
          }
        `;
    }
  };

  let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${projectTitle || formatProposalType(proposalType)}</title>
      <style>
        ${getStyleCSS(documentStyle)}
        ul, ol { padding-left: 20px; margin: 10px 0; }
        li { margin: 5px 0; }
        p { margin: 8px 0; }
        strong { font-weight: bold; }
        em { font-style: italic; }
        table { border-collapse: collapse; width: 100%; margin: 15px 0; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="document-container">
  `;

  // Add cover page if requested and data exists
  if (includeCoverPage && coverPageData) {
    htmlContent += generateCoverPageHTML(coverPageData, documentStyle);
  }

  // Add main content with document title
  htmlContent += `
    <div class="document-content">
      <div class="document-title">${formatProposalType(proposalType)}</div>
  `;

  // Add all organized sections
  organizedSections.forEach((section) => {
    htmlContent += `
      <div class="document-content">
        <div class="question-title">${section.title}</div>
    `;
    
    if (typeof section.content === 'string') {
      const sanitizedContent = sanitizeHtml(section.content);
      htmlContent += `<div class="response-content">${sanitizedContent}</div>`;
    } else if (Array.isArray(section.content)) {
      htmlContent += '<div class="response-content"><ul>';
      section.content.forEach((item) => {
        const text = typeof item === 'string' ? item : item.name || JSON.stringify(item);
        htmlContent += `<li>${text}</li>`;
      });
      htmlContent += '</ul></div>';
    } else if (typeof section.content === 'object') {
      htmlContent += '<div class="response-content">';
      Object.entries(section.content).forEach(([key, value]) => {
        htmlContent += `<p><strong>${generateTitleFromKey(key)}:</strong> ${value}</p>`;
      });
      htmlContent += '</div>';
    } else {
      const sanitizedContent = sanitizeHtml(String(section.content));
      htmlContent += `<div class="response-content">${sanitizedContent}</div>`;
    }
    
    htmlContent += '</div>';
  });

  if (documentStyle === 'elegant' && !includeCoverPage) {
    htmlContent += `
      <div class="document-content">
        <div class="footer-quote">
          "We are committed to delivering exceptional results that exceed expectations and provide outstanding value."
        </div>
      </div>
    `;
  }

  htmlContent += `
      </div>
    </body>
    </html>
  `;

  return htmlContent;
};

const generateMergedProposalHTML = (options: DocumentRequest): string => {
  const { responses, documentStyle = 'professional', projectTitle = '', companyName = '', coverPageData, includeCoverPage = false } = options;
  
  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  const getStyleCSS = (style: string) => {
    switch (style) {
      case 'elegant':
        return `
          @page {
            margin: 1in;
            @top-center {
              content: "${companyName} | ${projectTitle} | ${currentDate}";
              font-family: 'Times New Roman', serif;
              font-size: 10pt;
              border-bottom: 1px solid #004aad;
              padding-bottom: 6pt;
            }
            @bottom-right {
              content: "Page " counter(page);
              font-family: 'Times New Roman', serif;
              font-size: 10pt;
            }
          }
          body { 
            font-family: 'Times New Roman', serif; 
            line-height: 1.8; 
            color: #333; 
            margin: 0;
            padding: 0;
          }
          .document-title { 
            text-align: center; 
            font-size: 24px; 
            font-weight: bold; 
            color: #004aad; 
            margin-bottom: 30px; 
            border-bottom: 3px solid #ffd700; 
            padding-bottom: 15px; 
          }
          .question-title { 
            font-size: 18px; 
            font-weight: bold; 
            color: #004aad; 
            margin-top: 30px; 
            margin-bottom: 15px; 
            font-style: italic;
          }
          .response-content { 
            margin-bottom: 25px; 
            font-size: 14px; 
            line-height: 1.8; 
          }
          .footer-quote {
            text-align: center;
            font-style: italic;
            margin-top: 40px;
            padding: 20px;
            border-left: 4px solid #004aad;
            background-color: #f8f9fa;
          }
        `;
      case 'professional':
        return `
          @page {
            margin: 1in;
            @top-center {
              content: "${companyName} | ${projectTitle} | ${currentDate}";
              font-family: 'Calibri', sans-serif;
              font-size: 10pt;
              border-bottom: 1px solid #004aad;
              padding-bottom: 6pt;
            }
            @bottom-right {
              content: "Page " counter(page);
              font-family: 'Calibri', sans-serif;
              font-size: 10pt;
            }
          }
          body { 
            font-family: 'Calibri', sans-serif; 
            line-height: 1.6; 
            color: #333; 
            margin: 0;
            padding: 0;
          }
          .document-title { 
            text-align: left; 
            font-size: 22px; 
            font-weight: bold; 
            color: #004aad; 
            margin-bottom: 25px; 
            border-left: 6px solid #004aad; 
            padding-left: 15px; 
          }
          .question-title { 
            font-size: 16px; 
            font-weight: bold; 
            color: #333; 
            margin-top: 25px; 
            margin-bottom: 12px; 
          }
          .response-content { 
            margin-bottom: 20px; 
            font-size: 12px; 
            line-height: 1.6; 
          }
        `;
      case 'standard':
        return `
          @page {
            margin: 1in;
            @top-center {
              content: "${companyName} | ${projectTitle} | ${currentDate}";
              font-family: 'Arial', sans-serif;
              font-size: 10pt;
              border-bottom: 1px solid #333;
              padding-bottom: 6pt;
            }
            @bottom-right {
              content: "Page " counter(page);
              font-family: 'Arial', sans-serif;
              font-size: 10pt;
            }
          }
          body { 
            font-family: 'Arial', sans-serif; 
            line-height: 1.5; 
            color: #000; 
            margin: 0;
            padding: 0;
          }
          .document-title { 
            text-align: left; 
            font-size: 20px; 
            font-weight: bold; 
            color: #000; 
            margin-bottom: 20px; 
            border-bottom: 2px solid #333; 
            padding-bottom: 10px; 
          }
          .question-title { 
            font-size: 14px; 
            font-weight: bold; 
            color: #000; 
            margin-top: 20px; 
            margin-bottom: 10px; 
          }
          .response-content { 
            margin-bottom: 15px; 
            font-size: 12px; 
            line-height: 1.5; 
          }
        `;
      case 'basic':
        return `
          @page {
            margin: 1in;
            @top-center {
              content: "${companyName} | ${projectTitle} | ${currentDate}";
              font-family: 'Courier New', monospace;
              font-size: 10pt;
              border-bottom: 1px solid #000;
              padding-bottom: 6pt;
            }
            @bottom-right {
              content: "Page " counter(page);
              font-family: 'Courier New', monospace;
              font-size: 10pt;
            }
          }
          body { 
            font-family: 'Courier New', monospace; 
            line-height: 1.4; 
            color: #000; 
            margin: 0;
            padding: 0;
          }
          .document-title { 
            text-align: left; 
            font-size: 16px; 
            font-weight: bold; 
            color: #000; 
            margin-bottom: 15px; 
            text-transform: uppercase; 
          }
          .question-title { 
            font-size: 12px; 
            font-weight: bold; 
            color: #000; 
            margin-top: 15px; 
            margin-bottom: 8px; 
            text-transform: uppercase; 
          }
          .response-content { 
            margin-bottom: 12px; 
            font-size: 11px; 
            line-height: 1.4; 
          }
        `;
      default:
        return `
          @page {
            margin: 1in;
            @top-center {
              content: "${companyName} | ${projectTitle} | ${currentDate}";
              font-family: 'Calibri', sans-serif;
              font-size: 10pt;
              border-bottom: 1px solid #004aad;
              padding-bottom: 6pt;
            }
            @bottom-right {
              content: "Page " counter(page);
              font-family: 'Calibri', sans-serif;
              font-size: 10pt;
            }
          }
          body { 
            font-family: 'Calibri', sans-serif; 
            line-height: 1.6; 
            color: #333; 
            margin: 0;
            padding: 0;
          }
          .document-title { 
            text-align: left; 
            font-size: 22px; 
            font-weight: bold; 
            color: #004aad; 
            margin-bottom: 25px; 
            border-left: 6px solid #004aad; 
            padding-left: 15px; 
          }
          .question-title { 
            font-size: 16px; 
            font-weight: bold; 
            color: #333; 
            margin-top: 25px; 
            margin-bottom: 12px; 
          }
          .response-content { 
            margin-bottom: 20px; 
            font-size: 12px; 
            line-height: 1.6; 
          }
        `;
    }
  };

  let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${projectTitle || 'Proposal Package'}</title>
      <style>
        ${getStyleCSS(documentStyle)}
        ul, ol { padding-left: 20px; margin: 10px 0; }
        li { margin: 5px 0; }
        p { margin: 8px 0; }
        strong { font-weight: bold; }
        em { font-style: italic; }
        table { border-collapse: collapse; width: 100%; margin: 15px 0; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; font-weight: bold; }
      </style>
    </head>
    <body>
  `;

  // Add cover page if requested and data exists
  if (includeCoverPage && coverPageData) {
    htmlContent += generateCoverPageHTML(coverPageData, documentStyle);
  }

  // Group responses by proposal type and process them
  const groupedResponses: Record<string, Record<string, any>> = {};
  
  Object.entries(responses).forEach(([key, value]) => {
    const parts = key.split('_');
    if (parts.length >= 2) {
      const proposalType = parts[0];
      const questionId = parts.slice(1).join('_');
      
      if (!groupedResponses[proposalType]) {
        groupedResponses[proposalType] = {};
      }
      groupedResponses[proposalType][questionId] = value;
    }
  });

  // Define section order and titles
  const sectionOrder = [
    'executiveSummary',
    'technicalProposal', 
    'managementProposal',
    'pastPerformanceProposal',
    'pastPerformanceSection',
    'costProposal',
    'capabilityStatement',
    'complianceProposal',
    'smallBusinessPlan',
    'transitionPlan',
    'teamResumes'
  ];

  const sectionTitles: Record<string, string> = {
    executiveSummary: 'Executive Summary',
    technicalProposal: 'Technical Proposal',
    managementProposal: 'Management Proposal',
    pastPerformanceProposal: 'Past Performance',
    pastPerformanceSection: 'Past Performance',
    costProposal: 'Cost Proposal',
    capabilityStatement: 'Capability Statement',
    complianceProposal: 'Compliance Proposal',
    smallBusinessPlan: 'Small Business Subcontracting Plan',
    transitionPlan: 'Transition Plan',
    teamResumes: 'Team Resumes / Key Personnel'
  };

  // Process sections in order
  sectionOrder.forEach(proposalType => {
    const sectionResponses = groupedResponses[proposalType];
    if (!sectionResponses || Object.keys(sectionResponses).length === 0) {
      return;
    }

    const sectionTitle = sectionTitles[proposalType] || proposalType;
    
    htmlContent += `
      <div class="page-break">
        <h1>${sectionTitle}</h1>
    `;

    Object.entries(sectionResponses).forEach(([questionId, response]) => {
      if (!response || (typeof response === 'string' && response.trim() === '')) {
        return;
      }

      if (typeof response === 'string') {
        const sanitizedResponse = sanitizeHtml(response);
        htmlContent += `<div>${sanitizedResponse}</div>`;
      } else if (Array.isArray(response)) {
        htmlContent += '<ul>';
        response.forEach((item) => {
          const text = typeof item === 'string' ? item : item.name || 'Attached file';
          htmlContent += `<li>${text}</li>`;
        });
        htmlContent += '</ul>';
      } else {
        const sanitizedResponse = sanitizeHtml(String(response));
        htmlContent += `<div>${sanitizedResponse}</div>`;
      }
    });

    htmlContent += '</div>';
  });

  htmlContent += `
    </body>
    </html>
  `;

  return htmlContent;
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // console.log('Generate Word document function called');
    
    // Enhanced request body parsing with validation
    let requestBody: DocumentRequest;
    
    try {
      const text = await req.text();
      
      if (!text || text.trim() === '') {
        throw new Error('Empty request body received');
      }
      
      requestBody = JSON.parse(text);
      
    } catch (parseError) {
      console.error('Failed to parse request body:', parseError);
      return new Response(
        JSON.stringify({ 
          error: 'Invalid request body', 
          details: parseError.message,
          received: 'Unable to parse JSON'
        }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }

    // Validate required fields with defaults
    const {
      responses = {},
      proposalType = 'executiveSummary',
      documentStyle = 'professional',
      projectTitle = 'Untitled Project',
      companyName = 'Your Company',
      coverPageData = null,
      includeCoverPage = false
    } = requestBody;

    // Validate that we have responses to process
    if (!responses || Object.keys(responses).length === 0) {
      console.error('No responses provided for document generation');
      return new Response(
        JSON.stringify({ 
          error: 'No content available', 
          details: 'No responses provided for document generation. Please complete some sections first.',
          received: { responsesCount: 0, proposalType, documentStyle }
        }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }
    
    // console.log('Generating HTML content...');
    const htmlContent = generateHtmlContent({
      responses,
      proposalType,
      documentStyle,
      projectTitle,
      companyName,
      coverPageData,
      includeCoverPage
    });
    
    // console.log('HTML content generated, length:', htmlContent.length);
    
    if (htmlContent.length < 1000) {
      console.warn('Generated HTML content seems too short, might be missing content');
    }
    
    console.log('Converting HTML to DOCX...:', htmlContent);
    
    const currentDate = new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });

    const htmlTempContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${projectTitle || formatProposalType(proposalType)}</title>
      <style>
        @page {
          margin: 1in;
          @top-center {
            content: "${companyName} | ${projectTitle} | ${currentDate}";
            font-family: 'Calibri', sans-serif;
            font-size: 10pt;
            border-bottom: 1px solid #004aad;
            padding-bottom: 6pt;
          }
          @bottom-right {
            content: "Page " counter(page);
            font-family: 'Calibri', sans-serif;
            font-size: 10pt;
          }
        }
        
        body {
          font-family: 'Calibri', sans-serif;
          font-size: 11pt;
          line-height: 1.6;
          color: #333;
          margin: 0;
          padding: 0;
        }
        
        .document-container {
          width: 8.5in;
          min-height: 11in;
          margin: 0 auto;
          background: white;
        }
        
        .document-content {
          width: 8.5in;
          min-height: 11in;
          padding: 1in;
          margin: 0 auto;
          box-sizing: border-box;
          background: white;
          text-align: left;
          position: relative;
        }
        
        .section-content {
          margin-bottom: 0;
        }
        
        .section-html-content h1, 
        .section-html-content h2, 
        .section-html-content h3, 
        .section-html-content h4, 
        .section-html-content h5, 
        .section-html-content h6 {
          font-weight: bold;
          text-align: left;
          margin-top: 0;
          margin-bottom: 1rem;
        }
        
        .section-html-content h1 { 
          font-size: 18pt; 
          color: #004aad;
        }
        .section-html-content h2 { 
          font-size: 14pt; 
          color: #004aad;
        }
        .section-html-content h3 { font-size: 12pt; }
        
        .section-html-content p {
          text-align: left;
          margin-bottom: 1rem;
          font-size: 11pt;
        }
        
        .section-html-content ul, 
        .section-html-content ol {
          text-align: left;
          padding-left: 1.5rem;
          margin-bottom: 1rem;
        }
        
        .section-html-content li {
          text-align: left;
          margin-bottom: 0.25rem;
          font-size: 11pt;
        }
        
        .section-html-content strong {
          font-weight: bold;
        }
        
        .section-html-content em {
          font-style: italic;
        }
        
        .section-html-content table {
          border-collapse: collapse;
          width: 100%;
          margin: 1rem 0;
          font-size: 10pt;
        }
        
        .section-html-content td, 
        .section-html-content th {
          border: 1px solid #ccc;
          padding: 8px;
          text-align: left;
          font-size: 10pt;
        }
        
        .section-html-content th {
          background-color: #f5f5f5;
          font-weight: bold;
        }
      </style>
    </head>
    <body>
      <div class="document-container">
        ${htmlContent}
      </div>
    </body>
    </html>
    `;
    
    const docxBuffer = await HTMLtoDOCX(htmlTempContent, null, {
      table: { row: { cantSplit: true } },
      footer: true,
      pageNumber: true,
      font: 'Calibri'
    });
    
    // console.log('DOCX generation completed successfully, buffer size:', docxBuffer.byteLength);
    
    if (docxBuffer.byteLength === 0) {
      throw new Error('Generated DOCX buffer is empty');
    }
    
    const fileName = `${formatProposalType(proposalType).replace(/\s+/g, '_')}_${new Date().toISOString()}.docx`;

    
    // Initialize Supabase client
    // @ts-ignore
    const supabase = createClient(
      // @ts-ignore
      Deno.env.get('SUPABASE_URL') ?? '',
      // @ts-ignore
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Upload to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('documents')
      .upload(`${fileName}`, docxBuffer, {
        contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        upsert: true,
      });

    if (uploadError) {
      console.error('Supabase Storage upload error:', uploadError);
      throw new Error(`Failed to upload document: ${uploadError.message}`);
    }

    // Get public URL
    const { data: publicUrlData } = supabase.storage
      .from('documents')
      .getPublicUrl(`${fileName}`);
    
    if (!publicUrlData || !publicUrlData.publicUrl) {
      throw new Error('Failed to get public URL for the document.');
    }

    return new Response(JSON.stringify({
      message: 'Document generated and uploaded successfully!',
      downloadUrl: publicUrlData.publicUrl,
    }), {
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error generating Word document:', error);
    console.error('Error stack:', error.stack);
    
    return new Response(
      JSON.stringify({ 
        error: 'Failed to generate document', 
        details: error.message,
        stack: error.stack
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }
});
