
import jsPDF from 'jspdf';
import { SmartMatchResult } from '@/hooks/smart-match/analysis/types';

export const generateSmartMatchPDF = (result: SmartMatchResult): jsPDF => {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);
  let yPosition = 30;

  // Helper function to add text with word wrapping
  const addWrappedText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 12, isBold: boolean = false): number => {
    pdf.setFontSize(fontSize);
    if (isBold) {
      pdf.setFont(undefined, 'bold');
    } else {
      pdf.setFont(undefined, 'normal');
    }
    
    const lines = pdf.splitTextToSize(text, maxWidth);
    lines.forEach((line: string, index: number) => {
      pdf.text(line, x, y + (index * (fontSize * 0.4)));
    });
    
    return y + (lines.length * (fontSize * 0.4)) + 5;
  };

  // Helper function to check if we need a new page
  const checkPageBreak = (currentY: number, requiredSpace: number = 30): number => {
    if (currentY + requiredSpace > pdf.internal.pageSize.getHeight() - margin) {
      pdf.addPage();
      return 30;
    }
    return currentY;
  };

  // Header
  yPosition = addWrappedText('SMARTMatch Analysis Results', margin, yPosition, contentWidth, 20, true);
  yPosition += 10;

  // Check if we have enhanced data
  const hasEnhancedData = result.matchDetails.directive || result.matchDetails.parsedDocumentSummary;

  if (hasEnhancedData) {
    // Enhanced Analysis Format

    // Directive Section with Overview
    yPosition = checkPageBreak(yPosition, 40);
    
    const directive = result.matchDetails.directive || 'NO DIRECTIVE';
    let directiveColor: [number, number, number] = [0, 0, 0];
    
    switch (directive) {
      case 'PURSUE':
        directiveColor = [34, 197, 94]; // Green
        break;
      case 'DO NOT PURSUE':
        directiveColor = [239, 68, 68]; // Red
        break;
      case 'PURSUE WITH MODIFICATIONS':
        directiveColor = [168, 85, 247]; // Purple
        break;
    }

    // Directive Label
    pdf.setTextColor(...directiveColor);
    yPosition = addWrappedText(`Recommendation: ${directive}`, margin, yPosition, contentWidth, 16, true);
    pdf.setTextColor(0, 0, 0);
    yPosition += 5;

    // Add the overview text for the directive
    if (result.matchDetails.overview) {
      yPosition = addWrappedText(result.matchDetails.overview, margin, yPosition, contentWidth, 12);
      yPosition += 10;
    }

    // RFP Summary
    if (result.matchDetails.parsedDocumentSummary) {
      yPosition = checkPageBreak(yPosition, 30);
      yPosition = addWrappedText('RFP Summary', margin, yPosition, contentWidth, 14, true);
      yPosition = addWrappedText(result.matchDetails.parsedDocumentSummary, margin, yPosition, contentWidth, 11);
      yPosition += 10;
    }

    // Service Comparison
    if (result.matchDetails.rfpServicesIdentified && result.matchDetails.vendorServicesOffered) {
      yPosition = checkPageBreak(yPosition, 50);
      yPosition = addWrappedText('Service Comparison', margin, yPosition, contentWidth, 14, true);
      yPosition += 5;

      // RFP Services Required
      yPosition = addWrappedText('RFP Services Required:', margin, yPosition, contentWidth, 12, true);
      result.matchDetails.rfpServicesIdentified.forEach((service) => {
        yPosition = addWrappedText(`• ${service}`, margin + 10, yPosition, contentWidth - 10, 11);
      });
      yPosition += 5;

      // Your Services Offered
      yPosition = addWrappedText('Your Services Offered:', margin, yPosition, contentWidth, 12, true);
      result.matchDetails.vendorServicesOffered.forEach((service) => {
        yPosition = addWrappedText(`• ${service}`, margin + 10, yPosition, contentWidth - 10, 11);
      });
      yPosition += 10;
    }

    // Service Alignment Analysis
    if (result.matchDetails.serviceAlignment && result.matchDetails.serviceAlignment.length > 0) {
      yPosition = checkPageBreak(yPosition, 50);
      yPosition = addWrappedText('Service Alignment Analysis', margin, yPosition, contentWidth, 14, true);
      yPosition += 5;

      result.matchDetails.serviceAlignment.forEach((alignment) => {
        const matchTypeColor = alignment.matchType === 'direct' ? 'Direct Match' : 
                              alignment.matchType === 'partial' ? 'Partial Match' : 'Missing';
        
        yPosition = addWrappedText(`${alignment.rfpService} → ${alignment.vendorService}`, margin, yPosition, contentWidth, 11, true);
        yPosition = addWrappedText(`Match Type: ${matchTypeColor}`, margin + 10, yPosition, contentWidth - 10, 10);
        yPosition = addWrappedText(alignment.explanation, margin + 10, yPosition, contentWidth - 10, 10);
        yPosition += 5;
      });
      yPosition += 10;
    }

    // SmartMatch Score
    if (result.matchDetails.smartMatchScore) {
      yPosition = checkPageBreak(yPosition, 30);
      yPosition = addWrappedText('SmartMatch Score', margin, yPosition, contentWidth, 14, true);
      yPosition = addWrappedText(`Score: ${result.matchDetails.smartMatchScore.score}%`, margin, yPosition, contentWidth, 12, true);
      yPosition = addWrappedText(result.matchDetails.smartMatchScore.explanation, margin, yPosition, contentWidth, 11);
      yPosition += 10;
    }

    // Strengths
    if (result.matchDetails.strengths && result.matchDetails.strengths.length > 0) {
      yPosition = checkPageBreak(yPosition, 30);
      yPosition = addWrappedText('Strengths', margin, yPosition, contentWidth, 14, true);
      result.matchDetails.strengths.forEach((strength) => {
        yPosition = addWrappedText(`• ${strength}`, margin + 10, yPosition, contentWidth - 10, 11);
      });
      yPosition += 10;
    }

    // Areas of Concern (Weaknesses/Missing Capabilities)
    const areasOfConcern = result.matchDetails.weaknesses || result.matchDetails.missingCapabilities || [];
    if (areasOfConcern.length > 0) {
      yPosition = checkPageBreak(yPosition, 30);
      yPosition = addWrappedText('Areas of Concern', margin, yPosition, contentWidth, 14, true);
      areasOfConcern.forEach((concern) => {
        yPosition = addWrappedText(`• ${concern}`, margin + 10, yPosition, contentWidth - 10, 11);
      });
      yPosition += 10;
    }

    // Recommendations
    if (result.matchDetails.recommendations && result.matchDetails.recommendations.length > 0) {
      yPosition = checkPageBreak(yPosition, 30);
      yPosition = addWrappedText('Recommendations', margin, yPosition, contentWidth, 14, true);
      result.matchDetails.recommendations.forEach((rec) => {
        yPosition = addWrappedText(`• ${rec}`, margin + 10, yPosition, contentWidth - 10, 11);
      });
      yPosition += 10;
    }

  } else {
    // Legacy Format (fallback)
    const matchStatus = result.matchScore >= 70 ? "Pursue" : "Pass";
    const statusColor: [number, number, number] = matchStatus === "Pursue" ? [34, 197, 94] : [239, 68, 68];
    
    pdf.setTextColor(...statusColor);
    yPosition = addWrappedText(`Recommendation: ${matchStatus}`, margin, yPosition, contentWidth, 16, true);
    pdf.setTextColor(0, 0, 0);
    yPosition += 10;

    // Overview
    if (result.matchDetails.overview) {
      yPosition = addWrappedText('Overview', margin, yPosition, contentWidth, 14, true);
      yPosition = addWrappedText(result.matchDetails.overview, margin, yPosition, contentWidth, 11);
      yPosition += 10;
    }

    // Key Requirements
    if (result.keyRequirements && result.keyRequirements.length > 0) {
      yPosition = checkPageBreak(yPosition, 30);
      yPosition = addWrappedText('Key Requirements', margin, yPosition, contentWidth, 14, true);
      result.keyRequirements.forEach((req) => {
        yPosition = addWrappedText(`• ${req}`, margin + 10, yPosition, contentWidth - 10, 11);
      });
      yPosition += 10;
    }

    // Strengths
    if (result.matchDetails.strengths && result.matchDetails.strengths.length > 0) {
      yPosition = checkPageBreak(yPosition, 30);
      yPosition = addWrappedText('Strengths', margin, yPosition, contentWidth, 14, true);
      result.matchDetails.strengths.forEach((strength) => {
        yPosition = addWrappedText(`• ${strength}`, margin + 10, yPosition, contentWidth - 10, 11);
      });
      yPosition += 10;
    }

    // Areas for Improvement
    if (result.matchDetails.weaknesses && result.matchDetails.weaknesses.length > 0) {
      yPosition = checkPageBreak(yPosition, 30);
      yPosition = addWrappedText('Areas for Improvement', margin, yPosition, contentWidth, 14, true);
      result.matchDetails.weaknesses.forEach((weakness) => {
        yPosition = addWrappedText(`• ${weakness}`, margin + 10, yPosition, contentWidth - 10, 11);
      });
      yPosition += 10;
    }

    // Recommendations
    if (result.matchDetails.recommendations && result.matchDetails.recommendations.length > 0) {
      yPosition = checkPageBreak(yPosition, 30);
      yPosition = addWrappedText('Recommendations', margin, yPosition, contentWidth, 14, true);
      result.matchDetails.recommendations.forEach((rec) => {
        yPosition = addWrappedText(`• ${rec}`, margin + 10, yPosition, contentWidth - 10, 11);
      });
      yPosition += 10;
    }
  }

  // Match Score (always show)
  yPosition = checkPageBreak(yPosition, 20);
  yPosition = addWrappedText(`Overall Match Score: ${result.matchScore}%`, margin, yPosition, contentWidth, 12, true);

  // Footer
  const pageCount = pdf.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    pdf.setPage(i);
    pdf.setFontSize(10);
    pdf.setFont(undefined, 'normal');
    pdf.text(`Generated on ${new Date().toLocaleDateString()} - Page ${i} of ${pageCount}`, margin, pdf.internal.pageSize.getHeight() - 10);
  }

  return pdf;
};
