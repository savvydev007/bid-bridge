
import React from 'react';
import { X, Building2, Calendar, DollarSign, FileText, Target, AlertTriangle, User, Mail, Printer } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import jsPDF from 'jspdf';

interface TemplatePreviewDialogProps {
  template: any;
  isOpen: boolean;
  onClose: () => void;
}

const TemplatePreviewDialog: React.FC<TemplatePreviewDialogProps> = ({
  template,
  isOpen,
  onClose
}) => {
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
    
    // Title
    doc.setFontSize(20);
    doc.setTextColor(0, 74, 173); // #004aad
    doc.text(template.title, 20, 30);
    
    // Subtitle/Description
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    const splitDescription = doc.splitTextToSize(template.description, 170);
    doc.text(splitDescription, 20, 50);
    
    let currentY = 50 + (splitDescription.length * 5) + 10;
    
    // Basic Information Section
    doc.setFontSize(16);
    doc.setTextColor(0, 74, 173);
    doc.text('Basic Information', 20, currentY);
    currentY += 10;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text(`Type: ${template.type}`, 20, currentY);
    doc.text(`Difficulty: ${template.difficulty}`, 110, currentY);
    currentY += 8;
    
    doc.text(`Industry: ${template.industry}`, 20, currentY);
    currentY += 8;
    
    doc.text(`Issuing Agency: ${template.issuingAgency}`, 20, currentY);
    currentY += 8;
    
    doc.text(`Solicitation Number: ${template.solicitation_number || template.solicitationNumber}`, 20, currentY);
    currentY += 8;
    
    doc.text(`Contract Value: ${template.contractValue}`, 20, currentY);
    doc.text(`Deadline: ${template.submissionDeadline}`, 110, currentY);
    currentY += 15;
    
    // Key Challenges Section
    doc.setFontSize(16);
    doc.setTextColor(0, 74, 173);
    doc.text('Key Challenges', 20, currentY);
    currentY += 10;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    template.challenges?.forEach((challenge: string, index: number) => {
      const splitChallenge = doc.splitTextToSize(`• ${challenge}`, 170);
      doc.text(splitChallenge, 20, currentY);
      currentY += splitChallenge.length * 5 + 2;
    });
    currentY += 5;
    
    // Expected Outcomes Section
    doc.setFontSize(16);
    doc.setTextColor(0, 74, 173);
    doc.text('Expected Outcomes', 20, currentY);
    currentY += 10;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    template.expectedOutcomes?.forEach((outcome: string, index: number) => {
      const splitOutcome = doc.splitTextToSize(`• ${outcome}`, 170);
      doc.text(splitOutcome, 20, currentY);
      currentY += splitOutcome.length * 5 + 2;
    });
    currentY += 5;
    
    // Check if we need a new page
    if (currentY > 250) {
      doc.addPage();
      currentY = 30;
    }
    
    // Mitigation Plan Section
    doc.setFontSize(16);
    doc.setTextColor(0, 74, 173);
    doc.text('Mitigation Plan', 20, currentY);
    currentY += 10;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    template.mitigationPlan?.forEach((step: string, index: number) => {
      const splitStep = doc.splitTextToSize(`${index + 1}. ${step}`, 170);
      doc.text(splitStep, 20, currentY);
      currentY += splitStep.length * 5 + 2;
    });
    currentY += 5;
    
    // Contact Information Section
    doc.setFontSize(16);
    doc.setTextColor(0, 74, 173);
    doc.text('Lead Contact', 20, currentY);
    currentY += 10;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text(`Name: ${template.leadName}`, 20, currentY);
    currentY += 8;
    doc.text(`Title: ${template.leadTitle}`, 20, currentY);
    currentY += 8;
    doc.text(`Email: ${template.contactEmail}`, 20, currentY);
    currentY += 15;
    
    // Tags Section
    if (template.tags && template.tags.length > 0) {
      doc.setFontSize(16);
      doc.setTextColor(0, 74, 173);
      doc.text('Tags', 20, currentY);
      currentY += 10;
      
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);
      doc.text(template.tags.join(', '), 20, currentY);
    }
    
    // Footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(`Generated by BIDBridgeVen RiskShield - Page ${i} of ${pageCount}`, 20, 285);
      doc.text(new Date().toLocaleDateString(), 150, 285);
    }
    
    // Download the PDF
    const fileName = `${template.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_template.pdf`;
    doc.save(fileName);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 bg-white border border-gray-200 shadow-xl">
        <DialogHeader className="p-6 pb-4 border-b bg-white">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-xl text-[#004aad] mb-2">{template.title}</DialogTitle>
              <p className="text-gray-600 text-sm mb-3">{template.description}</p>
              <div className="flex flex-wrap gap-2">
                <Badge className={getTypeColor(template.type)}>{template.type}</Badge>
                <Badge className={getDifficultyColor(template.difficulty)}>{template.difficulty}</Badge>
              </div>
            </div>
            <div className="flex gap-2 ml-4">
              <Button variant="outline" size="sm" onClick={generatePDF}>
                <Printer className="h-4 w-4 mr-2" />
                Print PDF
              </Button>
              <Button variant="outline" size="icon" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-140px)] bg-white">
          <div className="p-6 space-y-6 bg-white">
            {/* Basic Information */}
            <Card className="bg-white border border-gray-200">
              <CardHeader className="bg-white">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="h-5 w-5 text-[#004aad]" />
                  Basic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">
                      <span className="font-medium">Industry:</span> {template.industry}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">
                      <span className="font-medium">Type:</span> {template.solicitationType}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">
                      <span className="font-medium">Agency:</span> {template.issuingAgency}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">
                      <span className="font-medium">Value:</span> {template.contractValue}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">
                      <span className="font-medium">Deadline:</span> {template.submissionDeadline}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">
                      <span className="font-medium">Solicitation:</span> {template.solicitationNumber}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Key Challenges */}
            <Card className="bg-white border border-gray-200">
              <CardHeader className="bg-white">
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-[#004aad]" />
                  Key Challenges
                </CardTitle>
              </CardHeader>
              <CardContent className="bg-white">
                <ul className="space-y-2">
                  {template.challenges.map((challenge: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span className="text-sm">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Expected Outcomes */}
            <Card className="bg-white border border-gray-200">
              <CardHeader className="bg-white">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="h-5 w-5 text-[#004aad]" />
                  Expected Outcomes
                </CardTitle>
              </CardHeader>
              <CardContent className="bg-white">
                <ul className="space-y-2">
                  {template.expectedOutcomes.map((outcome: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      <span className="text-sm">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Mitigation Plan */}
            <Card className="bg-white border border-gray-200">
              <CardHeader className="bg-white">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="h-5 w-5 text-[#004aad]" />
                  Mitigation Plan
                </CardTitle>
              </CardHeader>
              <CardContent className="bg-white">
                <ul className="space-y-2">
                  {template.mitigationPlan.map((step: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-[#004aad] font-medium mt-1">{index + 1}.</span>
                      <span className="text-sm">{step}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="bg-white border border-gray-200">
              <CardHeader className="bg-white">
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-5 w-5 text-[#004aad]" />
                  Lead Contact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 bg-white">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">
                    <span className="font-medium">{template.leadName}</span> - {template.leadTitle}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">{template.contactEmail}</span>
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            {template.tags && template.tags.length > 0 && (
              <Card className="bg-white border border-gray-200">
                <CardHeader className="bg-white">
                  <CardTitle className="text-lg">Tags</CardTitle>
                </CardHeader>
                <CardContent className="bg-white">
                  <div className="flex flex-wrap gap-2">
                    {template.tags.map((tag: string, index: number) => (
                      <Badge key={index} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default TemplatePreviewDialog;
