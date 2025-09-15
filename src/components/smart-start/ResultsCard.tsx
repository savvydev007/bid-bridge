
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Award, Calendar, FileText } from 'lucide-react';
import ScoreBreakdownSection from './ScoreBreakdownSection';
import ResultsActions from './ResultsActions';
import { analyzeScore, getCoachingRecommendations } from './utils/scoreAnalysis';
import { generateSmartStartPDF } from './utils/pdfGenerator';
import { toast } from 'sonner';

interface ResultsCardProps {
  score: number;
  totalQuestions: number;
  answers: boolean[];
  onReset: () => void;
  passingScore: number;
}

const ResultsCard: React.FC<ResultsCardProps> = ({
  score,
  totalQuestions,
  answers,
  onReset,
  passingScore
}) => {
  const scorePercentage = Math.round(score / totalQuestions * 100);
  const isReady = score >= passingScore;

  // Analyze the score to get topic breakdowns
  const scoreAnalysis = analyzeScore(answers);
  const recommendations = getCoachingRecommendations(scoreAnalysis.weakestTopics);

  // Calculate readiness level based on score
  let readinessLevel;
  let readinessMessage;
  
  if (score <= 5) {
    readinessLevel = "Not Ready";
    readinessMessage = "You may need foundational setup before pursuing bids. We'll guide you through it.";
  } else if (score <= 10) {
    readinessLevel = "Beginner";
    readinessMessage = "You're on your way. Let's build up your readiness step by step.";
  } else if (score <= 13) {
    readinessLevel = "Almost Ready";
    readinessMessage = "You're close! A few key gaps remain, but you're nearly set to compete.";
  } else {
    readinessLevel = "Ready to Bid";
    readinessMessage = "You have the essentials in place and are positioned to confidently pursue contracts.";
  }

  // Handler for scheduling coaching
  const handleScheduleCoaching = () => {
    window.open('https://calendly.com/smajek-ctcglobalsolutions', '_blank');
  };

  // Handler for generating PDF
  const handleGeneratePDF = () => {
    try {
      const pdf = generateSmartStartPDF({
        score,
        totalQuestions,
        answers,
        passingScore
      });
      const fileName = `SMARTStart_Assessment_Report_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
      toast.success('PDF generated successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate PDF. Please try again.');
    }
  };
  
  return (
    <motion.div initial={{
      opacity: 0,
      y: 20
    }} animate={{
      opacity: 1,
      y: 0
    }} exit={{
      opacity: 0,
      y: -20
    }} transition={{
      duration: 0.3
    }} className="smart-start-results">
      <Card className="shadow-lg border-t-4 border-t-[#007bff]">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div className="flex flex-col">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 text-left">Your Results</h2>
              <p className="text-gray-600 text-left">SMARTStart Assessment</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative w-28 h-28 flex items-center justify-center rounded-full border-4 border-gray-100 bg-white shadow-sm">
                <span className="text-3xl font-bold bg-gradient-to-r from-[#004aad] to-[#007bff] bg-clip-text text-transparent">
                  {scorePercentage}%
                </span>
              </div>
              <span className="mt-2 text-sm font-medium text-gray-600">
                {score} out of {totalQuestions} points
              </span>
            </div>
          </div>
          
          {/* Updated readiness status callouts based on new scoring */}
          {readinessLevel !== "Ready to Bid" && (
            <div className="mb-6 rounded-lg bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-500 p-4 shadow-sm text-left">
              <div className="flex items-center">
                <div className="bg-amber-100 rounded-full p-2 mr-3">
                  <Award className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-amber-800">{readinessLevel}</h3>
                  <p className="text-amber-700">
                    {readinessMessage}
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {readinessLevel === "Ready to Bid" && (
            <div className="mb-6 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-4 shadow-sm text-left">
              <div className="flex items-center">
                <div className="bg-green-100 rounded-full p-2 mr-3">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-green-800">{readinessLevel}</h3>
                  <p className="text-green-700">
                    {readinessMessage}
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {/* Remove the Tabs component and directly show the Detailed Breakdown */}
          <div className="py-4 space-y-4">
            <ScoreBreakdownSection topicScores={scoreAnalysis.topicScores} overallPercentage={scoreAnalysis.overallPercentage} />
          </div>
          
          {/* Updated coaching recommendations section with new content and fixed formatting */}
          <div className="border-t border-gray-200 my-6 pt-6">
            <h3 className="text-lg font-semibold mb-3 text-left">Recommended Next Steps</h3>
            <div className="bg-blue-50 rounded-lg border border-blue-100 p-4">
              <p className="text-gray-800 mb-3 text-left">
                Based on your assessment results, business coaching could significantly enhance your procurement readiness, competitive positioning, and overall bid success.
              </p>
              <p className="text-gray-800 mb-3 text-left">
                We offer a free 30-minute discovery call to discuss your areas for improvement.
              </p>
              <hr className="my-3 border-blue-200" />
              <p className="text-gray-700 italic text-sm mb-3 text-left">
                Note: This assessment is not a gold standard, but it is highly favorable to your success. It was developed based on over 25 years of industry experience.
              </p>
              <hr className="my-3 border-blue-200" />
              <p className="text-gray-800 mb-4 text-left">
                You are not required to schedule a coaching session and may continue using the platform freely. However, targeted coaching can accelerate your progress and increase your chances of winning government contracts.
              </p>
              <Button variant="default" size="sm" className="flex items-center gap-2 bg-[#004aad] hover:bg-[#007bff] text-white" onClick={handleScheduleCoaching}>
                <Calendar className="h-4 w-4" />
                <span>Schedule Free Discovery Call</span>
              </Button>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="bg-gray-50 p-4 flex flex-wrap gap-3 justify-between items-center">
          <Button variant="outline" onClick={onReset}>
            Retake Assessment
          </Button>
          
          {/* New Print to PDF button */}
          <Button 
            variant="outline" 
            onClick={handleGeneratePDF}
            className="flex items-center gap-2"
          >
            <FileText className="h-4 w-4" />
            Print to PDF
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ResultsCard;
