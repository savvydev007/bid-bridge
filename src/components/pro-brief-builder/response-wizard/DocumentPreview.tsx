
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';
import { useBidNavigator } from '@/contexts/bid-navigator';
import DocumentHeader from './components/DocumentHeader';
import DocumentStatsCard from './components/DocumentStatsCard';
import DocumentContentWithPageBreaks from './components/DocumentContentWithPageBreaks';
import { getQuestionsForProposalType } from './proposal-flows/questionDefinitions';

interface DocumentPreviewProps {
  responses: Record<string, any>;
  proposalType: string;
  documentStyle?: string;
  onBack: () => void;
  includeCoverPage?: boolean;
  includeTOC?: boolean;
}

const DocumentPreview: React.FC<DocumentPreviewProps> = ({
  responses,
  proposalType,
  documentStyle = 'professional',
  onBack,
  includeCoverPage = false,
  includeTOC = false
}) => {
  const { bidProjects, selectedProjectId } = useBidNavigator();
  
  // Get the selected project details
  const selectedProject = bidProjects.find(project => project.id === selectedProjectId);
  const projectTitle = selectedProject?.title || 'Untitled Project';
  const companyName = selectedProject?.agency || 'Your Company';

  const formatProposalType = (type: string) => {
    return type
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  };

  const getDocumentStats = () => {
    const questions = getQuestionsForProposalType(proposalType);
    const totalQuestions = questions.length;
    const answeredQuestions = questions.filter(q => 
      responses[q.id] && typeof responses[q.id] === 'string' && responses[q.id].trim() !== ''
    ).length;
    
    // Calculate word count
    const wordCount = Object.values(responses)
      .filter(response => response && typeof response === 'string')
      .join(' ')
      .split(/\s+/)
      .filter(word => word.length > 0).length;

    const completionPercentage = totalQuestions > 0 ? Math.round((answeredQuestions / totalQuestions) * 100) : 0;

    return {
      totalQuestions,
      answeredQuestions,
      wordCount,
      completionPercentage
    };
  };

  const stats = getDocumentStats();
  const currentDate = new Date().toLocaleDateString();

  return (
    <div className="space-y-6">
      {/* Header with only back button */}
      <DocumentHeader onBack={onBack} />

      {/* Document Details Card */}
      <DocumentStatsCard 
        proposalType={proposalType}
        documentStyle={documentStyle}
        stats={stats}
        currentDate={currentDate}
      />

      {/* Continuous Document Preview Card */}
      <Card className="border border-gray-200">
        <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent">
          <CardTitle className="text-xl text-[#004aad] flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {formatProposalType(proposalType)} Preview
            <span className="text-sm font-normal text-gray-600 ml-2">
              ({documentStyle?.charAt(0).toUpperCase() + documentStyle?.slice(1)} Style)
            </span>
          </CardTitle>
          <div className="flex items-center justify-between">
            <p className="text-gray-600 text-sm">
              Continuous document view with 1-inch margins and proper page formatting
            </p>
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          <div className="bg-white border rounded-lg shadow-lg overflow-auto max-h-[800px] print-container">
            <DocumentContentWithPageBreaks 
              responses={responses}
              proposalType={proposalType}
              documentStyle={documentStyle}
              includeCoverPage={includeCoverPage}
              includeTOC={includeTOC}
            />
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Print Styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-container, .print-container * {
            visibility: visible;
          }
          .print-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            overflow: visible;
            max-height: none;
          }
          
          @page {
            margin: 1in;
            size: letter;
            @bottom-right {
              content: "Page " counter(page);
              font-size: 10pt;
              color: #666;
            }
          }
        }
      `}</style>
    </div>
  );
};

export default DocumentPreview;
