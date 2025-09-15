
export const generateCoverPageHTML = (coverPageData: any, documentStyle: string): string => {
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
          primaryColor: '#000000',
          secondaryColor: '#666666'
        };
      case 'professional':
        return {
          fontFamily: "'Calibri', sans-serif",
          headerFontSize: '2.25rem',
          bodyFontSize: '0.95rem',
          primaryColor: '#000000',
          secondaryColor: '#666666'
        };
      case 'standard':
        return {
          fontFamily: "'Arial', sans-serif",
          headerFontSize: '2rem',
          bodyFontSize: '0.9rem',
          primaryColor: '#000000',
          secondaryColor: '#666666'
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
          primaryColor: '#000000',
          secondaryColor: '#666666'
        };
    }
  };

  const styleConfig = getStyleConfig(documentStyle);

  return `
    <div style="
      font-family: ${styleConfig.fontFamily};
      color: ${styleConfig.primaryColor};
      min-height: 100vh;
      padding: 90px 72px 72px 72px;
      display: flex;
      flex-direction: column;
      page-break-after: always;
      background-color: white;
    ">
      <!-- Header -->
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem;">
        ${coverPageData.logoUrl ? `<img src="${coverPageData.logoUrl}" alt="Company Logo" style="height: 8rem; width: auto;">` : '<div></div>'}
        <div style="text-align: right; font-size: 0.9rem;">
          <div>${formatDate(coverPageData.date)}</div>
        </div>
      </div>

      <!-- Cover Image - Significantly Larger -->
      ${coverPageData.coverImageUrl ? `
        <div style="display: flex; justify-content: center; margin-bottom: 2rem;">
          <img src="${coverPageData.coverImageUrl}" alt="Cover" style="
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
            <div style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem; color: ${styleConfig.primaryColor};">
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
            <div style="font-size: ${styleConfig.bodyFontSize}; font-weight: 500; margin-bottom: 0.25rem; color: ${styleConfig.primaryColor};">
              Submitted to: ${coverPageData.bidderName}
            </div>
          ` : ''}

          ${coverPageData.solicitationNumber ? `
            <div style="font-size: ${styleConfig.bodyFontSize}; font-weight: 500; color: ${styleConfig.primaryColor};">
              ${coverPageData.solicitationNumber}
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
