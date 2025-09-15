
import jsPDF from 'jspdf';

interface GapSectionPDFOptions {
  sectionTitle: string;
  projectTitle?: string;
  data: any;
}

export const generateGapSectionPDF = (options: GapSectionPDFOptions): jsPDF => {
  const { sectionTitle, projectTitle, data } = options;
  const pdf = new jsPDF();
  
  let yPosition = 20;
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);
  
  // Helper function to add new page if needed
  const checkPageSpace = (requiredSpace: number = 30) => {
    if (yPosition + requiredSpace > pageHeight - margin) {
      pdf.addPage();
      yPosition = margin;
    }
  };

  // Helper function to wrap text
  const wrapText = (text: string, maxWidth: number, fontSize: number = 12): string[] => {
    pdf.setFontSize(fontSize);
    return pdf.splitTextToSize(text, maxWidth);
  };

  // Main title - use shorter format to prevent cutoff
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  
  // Create a shorter title that fits on one line
  const shortTitle = `BIDBridgeVen™ - ${sectionTitle}`;
  const titleLines = wrapText(shortTitle, contentWidth - 20, 16);
  
  titleLines.forEach((line, index) => {
    pdf.text(line, margin + 10, yPosition);
    yPosition += index === 0 ? 10 : 8;
  });
  
  yPosition += 10;

  // Generated date
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`Generated: ${new Date().toLocaleDateString()}`, margin, yPosition);
  yPosition += 20;

  // Content processing
  if (!data || Object.keys(data).length === 0) {
    pdf.setFontSize(12);
    pdf.text('No data available for this section.', margin, yPosition);
    return pdf;
  }

  // Handle different data structures
  if (Array.isArray(data)) {
    // Handle array data (like RPTDR format)
    data.forEach((item, index) => {
      checkPageSpace(40);
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`${index + 1}. ${item}`, margin, yPosition);
      yPosition += 15;
    });
  } else if (typeof data === 'object') {
    // Handle object data (like solicitation details, smart summary)
    Object.entries(data).forEach(([key, value]) => {
      checkPageSpace(50);
      
      // Section header
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      const headerText = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
      pdf.text(headerText, margin, yPosition);
      yPosition += 15;

      if (Array.isArray(value)) {
        // Handle array values
        value.forEach((item) => {
          checkPageSpace(30);
          
          pdf.setFontSize(10);
          pdf.setFont('helvetica', 'normal');
          
          if (typeof item === 'string') {
            const lines = wrapText(`• ${item}`, contentWidth - 20, 10);
            lines.forEach(line => {
              pdf.text(line, margin + 10, yPosition);
              yPosition += 12;
            });
          } else if (typeof item === 'object' && item.value) {
            const lines = wrapText(`• ${item.value}`, contentWidth - 20, 10);
            lines.forEach(line => {
              pdf.text(line, margin + 10, yPosition);
              yPosition += 12;
            });
          }
          yPosition += 5;
        });
      } else if (typeof value === 'object' && value !== null) {
        // Handle nested objects
        Object.entries(value).forEach(([subKey, subValue]) => {
          checkPageSpace(25);
          
          if (subValue && typeof subValue === 'object' && 'value' in subValue) {
            const fieldValue = (subValue as any).value;
            if (fieldValue && fieldValue !== null && fieldValue !== '') {
              pdf.setFontSize(11);
              pdf.setFont('helvetica', 'bold');
              const fieldLabel = subKey.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
              pdf.text(`${fieldLabel}:`, margin + 10, yPosition);
              yPosition += 12;
              
              pdf.setFontSize(10);
              pdf.setFont('helvetica', 'normal');
              const lines = wrapText(String(fieldValue), contentWidth - 30, 10);
              lines.forEach(line => {
                checkPageSpace(15);
                pdf.text(line, margin + 20, yPosition);
                yPosition += 12;
              });
              yPosition += 8;
            }
          } else if (subValue && subValue !== null && subValue !== '') {
            pdf.setFontSize(11);
            pdf.setFont('helvetica', 'bold');
            const fieldLabel = subKey.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
            pdf.text(`${fieldLabel}:`, margin + 10, yPosition);
            yPosition += 12;
            
            pdf.setFontSize(10);
            pdf.setFont('helvetica', 'normal');
            const lines = wrapText(String(subValue), contentWidth - 30, 10);
            lines.forEach(line => {
              checkPageSpace(15);
              pdf.text(line, margin + 20, yPosition);
              yPosition += 12;
            });
            yPosition += 8;
          }
        });
      } else if (value && value !== null && value !== '') {
        // Handle simple values
        checkPageSpace(20);
        
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        const lines = wrapText(String(value), contentWidth - 20, 10);
        lines.forEach(line => {
          pdf.text(line, margin + 10, yPosition);
          yPosition += 12;
        });
      }
      
      yPosition += 10;
    });
  }

  return pdf;
};
