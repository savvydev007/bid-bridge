import React from 'react';
import { FileText, Eye, Printer } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import jsPDF from 'jspdf';

export interface TemplateCardProps {
  template: {
    id: string;
    title: string;
    summary: string;
    description?: string;
    type: string;
    difficulty: string;
    industry: string;
    issuingAgency: string;
    contractValue: string;
    solicitationType?: string;
    solicitation_number?: string;
    submissionDeadline?: string;
    leadName?: string;
    leadTitle?: string;
    contactEmail?: string;
    challenges?: string[];
    expectedOutcomes?: string[];
    mitigationPlan?: string[];
    tags?: string[];
  };
  onPreview: () => void;
  layout?: 'grid' | 'horizontal';
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, onPreview, layout = 'grid' }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'expert':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Deadline': 'bg-red-100 text-red-800',
      'Compliance': 'bg-blue-100 text-blue-800',
      'Budget': 'bg-green-100 text-green-800',
      'Staffing': 'bg-purple-100 text-purple-800',
      'Scope': 'bg-orange-100 text-orange-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const margin = 20;
    let yPosition = margin;

    // Helper function to add text with line wrapping
    const addWrappedText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 12) => {
      doc.setFontSize(fontSize);
      const lines = doc.splitTextToSize(text, maxWidth);
      doc.text(lines, x, y);
      return y + (lines.length * fontSize * 0.35);
    };

    // Header
    doc.setFillColor(0, 74, 173); // #004aad
    doc.rect(0, 0, pageWidth, 30, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont(undefined, 'bold');
    doc.text('RiskShield Template', margin, 20);
    
    yPosition = 50;
    doc.setTextColor(0, 0, 0);

    // Title
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    yPosition = addWrappedText(template.title, margin, yPosition, pageWidth - 2 * margin, 16);
    yPosition += 10;

    // Summary
    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    yPosition = addWrappedText(template.summary, margin, yPosition, pageWidth - 2 * margin);
    yPosition += 15;

    // Basic Information Section
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Basic Information', margin, yPosition);
    yPosition += 10;

    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    
    const basicInfo = [
      `Type: ${template.type}`,
      `Difficulty: ${template.difficulty}`,
      `Industry: ${template.industry}`,
      `Agency: ${template.issuingAgency}`,
      `Contract Value: ${template.contractValue}`,
    ];

    if (template.solicitationType) basicInfo.push(`Solicitation Type: ${template.solicitationType}`);
    if (template.solicitation_number) basicInfo.push(`Solicitation Number: ${template.solicitation_number}`);
    if (template.submissionDeadline) basicInfo.push(`Deadline: ${template.submissionDeadline}`);

    basicInfo.forEach(info => {
      doc.text(info, margin, yPosition);
      yPosition += 5;
    });
    yPosition += 10;

    // Check if we need a new page
    if (yPosition > 250) {
      doc.addPage();
      yPosition = margin;
    }

    // Contact Information
    if (template.leadName || template.contactEmail) {
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('Contact Information', margin, yPosition);
      yPosition += 10;

      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      
      if (template.leadName) {
        doc.text(`Lead: ${template.leadName}${template.leadTitle ? ` - ${template.leadTitle}` : ''}`, margin, yPosition);
        yPosition += 5;
      }
      if (template.contactEmail) {
        doc.text(`Email: ${template.contactEmail}`, margin, yPosition);
        yPosition += 5;
      }
      yPosition += 10;
    }

    // Challenges
    if (template.challenges && template.challenges.length > 0) {
      if (yPosition > 220) {
        doc.addPage();
        yPosition = margin;
      }

      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('Key Challenges', margin, yPosition);
      yPosition += 10;

      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      
      template.challenges.forEach((challenge, index) => {
        yPosition = addWrappedText(`${index + 1}. ${challenge}`, margin, yPosition, pageWidth - 2 * margin);
        yPosition += 3;
      });
      yPosition += 10;
    }

    // Expected Outcomes
    if (template.expectedOutcomes && template.expectedOutcomes.length > 0) {
      if (yPosition > 220) {
        doc.addPage();
        yPosition = margin;
      }

      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('Expected Outcomes', margin, yPosition);
      yPosition += 10;

      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      
      template.expectedOutcomes.forEach((outcome, index) => {
        yPosition = addWrappedText(`${index + 1}. ${outcome}`, margin, yPosition, pageWidth - 2 * margin);
        yPosition += 3;
      });
      yPosition += 10;
    }

    // Mitigation Plan
    if (template.mitigationPlan && template.mitigationPlan.length > 0) {
      if (yPosition > 220) {
        doc.addPage();
        yPosition = margin;
      }

      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('Mitigation Plan', margin, yPosition);
      yPosition += 10;

      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      
      template.mitigationPlan.forEach((step, index) => {
        yPosition = addWrappedText(`${index + 1}. ${step}`, margin, yPosition, pageWidth - 2 * margin);
        yPosition += 3;
      });
      yPosition += 10;
    }

    // Tags
    if (template.tags && template.tags.length > 0) {
      if (yPosition > 260) {
        doc.addPage();
        yPosition = margin;
      }

      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('Tags', margin, yPosition);
      yPosition += 10;

      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      doc.text(template.tags.join(', '), margin, yPosition);
    }

    // Footer
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(128, 128, 128);
      doc.text(`Generated by BIDBridgeVen RiskShield - Page ${i} of ${totalPages}`, margin, doc.internal.pageSize.height - 10);
    }

    // Save the PDF
    const fileName = `RiskShield_Template_${template.title.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;
    doc.save(fileName);
  };

  // Horizontal layout for wide cards
  if (layout === 'horizontal') {
    return (
      <Card className="w-full hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-6">
            {/* Left side - Main content */}
            <div className="flex-1 min-w-0">
              {/* Title and icon */}
              <div className="flex items-start gap-3 mb-3">
                <FileText className="h-6 w-6 text-[#004aad] mt-1 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{template.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{template.description || template.summary}</p>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge className={getTypeColor(template.type)}>{template.type}</Badge>
                <Badge className={getDifficultyColor(template.difficulty)}>{template.difficulty}</Badge>
              </div>

              {/* Metadata in grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm text-gray-600">
                <div className="flex flex-col">
                  <span className="font-medium text-gray-700">Industry:</span>
                  <span className="truncate">{template.industry}</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-gray-700">Agency:</span>
                  <span className="truncate">{template.issuingAgency}</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-gray-700">Value:</span>
                  <span>{template.contractValue}</span>
                </div>
              </div>
            </div>

            {/* Right side - Action buttons */}
            <div className="flex flex-col gap-2 flex-shrink-0">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onPreview} 
                className="min-w-[100px]"
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={generatePDF}
                className="min-w-[100px]"
              >
                <Printer className="h-4 w-4 mr-2" />
                Print PDF
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Grid layout (original vertical card design)
  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-2 mb-2">
          <FileText className="h-5 w-5 text-[#004aad] mt-1 flex-shrink-0" />
          <CardTitle className="text-lg leading-tight">{template.title}</CardTitle>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2">{template.summary}</p>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col">
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge className={getTypeColor(template.type)}>{template.type}</Badge>
          <Badge className={getDifficultyColor(template.difficulty)}>{template.difficulty}</Badge>
        </div>
        
        <div className="space-y-2 mb-4 text-xs text-gray-600 flex-1">
          <div>
            <span className="font-medium">Industry:</span> {template.industry}
          </div>
          <div>
            <span className="font-medium">Agency:</span> {template.issuingAgency}
          </div>
          <div>
            <span className="font-medium">Value:</span> {template.contractValue}
          </div>
        </div>
        
        <div className="flex gap-2 mt-auto">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onPreview}
            className="flex-1"
          >
            <Eye className="h-4 w-4 mr-1" />
            Preview
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={generatePDF}
            className="flex-1"
          >
            <Printer className="h-4 w-4 mr-1" />
            Print PDF
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default TemplateCard;
