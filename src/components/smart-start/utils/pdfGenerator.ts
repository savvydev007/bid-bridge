
import jsPDF from 'jspdf';
import { analyzeScore, getCoachingRecommendations, getTopicExplanation } from './scoreAnalysis';

export interface SmartStartPDFData {
  score: number;
  totalQuestions: number;
  answers: boolean[];
  passingScore: number;
}

export const generateSmartStartPDF = (data: SmartStartPDFData): jsPDF => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 20;
  const maxContentHeight = pageHeight - 30; // Leave space for footer
  let yPosition = 20;

  // Helper function to check if we need a new page
  const checkPageBreak = (additionalHeight: number): void => {
    if (yPosition + additionalHeight > maxContentHeight) {
      doc.addPage();
      yPosition = 20;
    }
  };

  // Helper function to add text with word wrapping and page break handling
  const addWrappedText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 12): number => {
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(text, maxWidth);
    const lineHeight = fontSize * 0.4;
    const totalHeight = lines.length * lineHeight;
    
    // Check if we need a page break
    checkPageBreak(totalHeight + 5);
    
    lines.forEach((line: string, index: number) => {
      if (yPosition + lineHeight > maxContentHeight) {
        doc.addPage();
        yPosition = 20;
      }
      doc.text(line, x, yPosition + (index * lineHeight));
    });
    return yPosition + totalHeight + 5;
  };

  // Title
  doc.setFontSize(20);
  doc.setTextColor(0, 74, 173); // #004aad
  doc.text('SMARTStart Assessment Report', margin, yPosition);
  yPosition += 15;

  // Score section
  const scorePercentage = Math.round(data.score / data.totalQuestions * 100);
  doc.setFontSize(16);
  doc.setTextColor(0, 0, 0);
  doc.text('Your Results', margin, yPosition);
  yPosition += 10;

  doc.setFontSize(14);
  doc.text(`Score: ${data.score} out of ${data.totalQuestions} points (${scorePercentage}%)`, margin, yPosition);
  yPosition += 15;

  // Readiness Level
  let readinessLevel;
  let readinessMessage;
  
  if (data.score <= 5) {
    readinessLevel = "Not Ready";
    readinessMessage = "You may need foundational setup before pursuing bids. We'll guide you through it.";
  } else if (data.score <= 10) {
    readinessLevel = "Beginner";
    readinessMessage = "You're on your way. Let's build up your readiness step by step.";
  } else if (data.score <= 13) {
    readinessLevel = "Almost Ready";
    readinessMessage = "You're close! A few key gaps remain, but you're nearly set to compete.";
  } else {
    readinessLevel = "Ready to Bid";
    readinessMessage = "You have the essentials in place and are positioned to confidently pursue contracts.";
  }

  checkPageBreak(25);
  doc.setFontSize(14);
  doc.setTextColor(0, 74, 173);
  doc.text(`Readiness Level: ${readinessLevel}`, margin, yPosition);
  yPosition += 8;

  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);
  yPosition = addWrappedText(readinessMessage, margin, yPosition, pageWidth - 40, 11);
  yPosition += 10;

  // Score Analysis
  const scoreAnalysis = analyzeScore(data.answers);
  
  checkPageBreak(20);
  doc.setFontSize(14);
  doc.setTextColor(0, 74, 173);
  doc.text('Detailed Breakdown', margin, yPosition);
  yPosition += 10;

  // Topic scores using the correct TopicScore structure
  scoreAnalysis.topicScores.forEach((topicScore) => {
    checkPageBreak(40); // Check for space before starting a new topic
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`${topicScore.topic}: ${topicScore.score}/${topicScore.totalQuestions} (${Math.round(topicScore.percentage)}%)`, margin + 5, yPosition);
    yPosition += 8;
    
    // Add individual questions for this topic
    topicScore.answers.forEach((answer, index) => {
      const questionHeight = 15; // Estimated height for each question
      checkPageBreak(questionHeight);
      
      doc.setFontSize(9);
      const statusIcon = answer.answer ? '✓' : '✗';
      const statusColor = answer.answer ? [0, 128, 0] : [128, 0, 0];
      doc.setTextColor(statusColor[0], statusColor[1], statusColor[2]);
      doc.text(statusIcon, margin + 10, yPosition);
      
      doc.setTextColor(0, 0, 0);
      const questionText = `Q${answer.questionIndex + 1}: ${answer.question.replace(/<[^>]*>/g, '')}`;
      yPosition = addWrappedText(questionText, margin + 20, yPosition, pageWidth - 60, 9);
      yPosition += 2;
    });
    
    // Add "Why This Matters" section
    checkPageBreak(30);
    doc.setFontSize(10);
    doc.setTextColor(0, 74, 173);
    doc.text('Why This Matters:', margin + 10, yPosition);
    yPosition += 6;
    
    doc.setFontSize(9);
    doc.setTextColor(0, 0, 0);
    const explanation = getTopicExplanation(topicScore.topic);
    yPosition = addWrappedText(explanation, margin + 10, yPosition, pageWidth - 50, 9);
    yPosition += 8;
  });

  yPosition += 10;

  // Recommendations
  checkPageBreak(50);
  doc.setFontSize(14);
  doc.setTextColor(0, 74, 173);
  doc.text('Recommended Next Steps', margin, yPosition);
  yPosition += 10;

  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);
  yPosition = addWrappedText(
    'Based on your assessment results, business coaching could significantly enhance your procurement readiness, competitive positioning, and overall bid success.',
    margin, yPosition, pageWidth - 40, 11
  );

  yPosition = addWrappedText(
    'We offer a free 30-minute discovery call to discuss your areas for improvement.',
    margin, yPosition, pageWidth - 40, 11
  );

  yPosition += 5;
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  yPosition = addWrappedText(
    'Note: This assessment is not a gold standard, but it is highly favorable to your success. It was developed based on over 25 years of industry experience.',
    margin, yPosition, pageWidth - 40, 10
  );

  yPosition += 10;
  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);
  yPosition = addWrappedText(
    'You are not required to schedule a coaching session and may continue using the platform freely. However, targeted coaching can accelerate your progress and increase your chances of winning government contracts.',
    margin, yPosition, pageWidth - 40, 11
  );

  // Footer on all pages
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text(`Report generated on ${new Date().toLocaleDateString()} by BIDBridgeVen™`, margin, pageHeight - 10);
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - 40, pageHeight - 10);
  }

  return doc;
};
