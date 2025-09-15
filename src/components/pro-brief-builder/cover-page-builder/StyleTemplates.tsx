
import { StyleConfig } from './types';

export const getStyleConfig = (documentStyle: 'elegant' | 'professional' | 'standard' | 'basic'): StyleConfig => {
  switch (documentStyle) {
    case 'elegant':
      return {
        backgroundColor: '#fefefe',
        primaryColor: '#000000',
        secondaryColor: '#666666',
        fontFamily: "'Times New Roman', serif",
        headerFontSize: '2.5rem',
        bodyFontSize: '1rem',
        spacing: '2rem',
        borderStyle: '2px solid #666666'
      };
    
    case 'professional':
      return {
        backgroundColor: '#ffffff',
        primaryColor: '#000000',
        secondaryColor: '#666666',
        fontFamily: "'Calibri', sans-serif",
        headerFontSize: '2.25rem',
        bodyFontSize: '0.95rem',
        spacing: '1.5rem',
        borderStyle: '3px solid #000000'
      };
    
    case 'standard':
      return {
        backgroundColor: '#ffffff',
        primaryColor: '#000000',
        secondaryColor: '#666666',
        fontFamily: "'Arial', sans-serif",
        headerFontSize: '2rem',
        bodyFontSize: '0.9rem',
        spacing: '1.25rem',
        borderStyle: '2px solid #333333'
      };
    
    case 'basic':
      return {
        backgroundColor: '#ffffff',
        primaryColor: '#000000',
        secondaryColor: '#000000',
        fontFamily: "'Courier New', monospace",
        headerFontSize: '1.75rem',
        bodyFontSize: '0.85rem',
        spacing: '1rem',
        borderStyle: '1px solid #000000'
      };
    
    default:
      return getStyleConfig('professional');
  }
};

export const generateCoverPageHTML = (data: any, documentStyle: string): string => {
  const styleConfig = getStyleConfig(documentStyle as any);
  
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Enhanced data validation and fallbacks
  const safeData = {
    logoUrl: data.logoUrl?.trim() || '',
    coverImageUrl: data.coverImageUrl?.trim() || '',
    projectTitle: data.projectTitle?.trim() || 'Proposal Document',
    tagline: data.tagline?.trim() || '',
    companyName: data.companyName?.trim() || 'Your Company Name',
    companyAddress: data.companyAddress?.trim() || '',
    bidderName: data.bidderName?.trim() || '',
    solicitationNumber: data.solicitationNumber?.trim() || '',
    date: data.date || new Date().toISOString().split('T')[0]
  };

  // console.log('generateCoverPageHTML - Safe data:', safeData);

  return `
    <div style="
      font-family: ${styleConfig.fontFamily};
      background-color: ${styleConfig.backgroundColor};
      color: ${styleConfig.primaryColor};
      min-height: 100vh;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      page-break-after: always;
    ">
      <!-- Header -->
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem;">
        ${safeData.logoUrl ? `<img src="${safeData.logoUrl}" alt="Company Logo" style="height: 8rem; width: auto; max-width: 200px; object-fit: contain;">` : '<div></div>'}
        <div style="text-align: right; font-size: 0.9rem;">
          <div>${formatDate(safeData.date)}</div>
        </div>
      </div>

      <!-- Cover Image - Significantly Larger -->
      ${safeData.coverImageUrl ? `
        <div style="display: flex; justify-content: center; margin-bottom: 2rem;">
          <img src="${safeData.coverImageUrl}" alt="Cover" style="
            max-width: 60%; 
            max-height: 16rem; 
            width: auto; 
            height: auto; 
            object-fit: contain; 
            border-radius: 0.5rem;
            image-rendering: high-quality;
          ">
        </div>
      ` : ''}

      <!-- Main Content -->
      <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; text-align: center;">
        <h1 style="
          font-size: ${styleConfig.headerFontSize};
          font-weight: bold;
          color: ${styleConfig.primaryColor};
          margin-bottom: 1.5rem;
          line-height: 1.2;
        ">${safeData.projectTitle}</h1>

        ${safeData.tagline ? `
          <p style="
            font-style: italic;
            font-size: ${styleConfig.bodyFontSize};
            color: ${styleConfig.secondaryColor};
            margin-bottom: 2rem;
          ">${safeData.tagline}</p>
        ` : ''}

        <div style="padding-top: 2rem;">
          <div style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem; color: ${styleConfig.primaryColor};">
            ${safeData.companyName}
          </div>
          
          ${safeData.companyAddress ? `
            <div style="
              font-size: ${styleConfig.bodyFontSize};
              color: ${styleConfig.secondaryColor};
              white-space: pre-line;
              margin-bottom: 1rem;
            ">${safeData.companyAddress}</div>
          ` : ''}

          ${safeData.bidderName ? `
            <div style="font-size: ${styleConfig.bodyFontSize}; font-weight: 500; margin-bottom: 0.25rem; color: ${styleConfig.primaryColor};">
              Submitted to: ${safeData.bidderName}
            </div>
          ` : ''}

          ${safeData.solicitationNumber ? `
            <div style="font-size: ${styleConfig.bodyFontSize}; font-weight: 500; color: ${styleConfig.primaryColor};">
              ${safeData.solicitationNumber}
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
