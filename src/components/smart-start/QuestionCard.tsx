
import React from 'react';
import { CheckCircle2, XCircle, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

interface QuestionCardProps {
  currentQuestion: number;
  totalQuestions: number;
  question: string;
  topic: string;
  onAnswer: (answer: boolean) => void;
  onCancel: () => void;
  onPrevious: () => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  currentQuestion,
  totalQuestions,
  question,
  topic,
  onAnswer,
  onCancel,
  onPrevious
}) => {
  // Replace "area" with "section" in the question text
  const processedQuestion = question.replace("area?", "section?");
  
  return (
    <motion.div
      key={currentQuestion}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <Card className="shadow-lg border-bidbridgeBlue/10">
        <CardHeader className="bg-bidbridgeBlue/5 border-b border-bidbridgeBlue/10">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              {currentQuestion > 0 && (
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={onPrevious}
                  className="mr-2 text-bidbridgeBlue hover:text-bidbridgeBlue/80"
                  aria-label="Go back to previous question"
                >
                  <ChevronLeft className="h-5 w-5" />
                  <span className="sr-only md:not-sr-only md:ml-1">Back</span>
                </Button>
              )}
              <CardTitle className="text-bidbridgeBlue">Question {currentQuestion + 1}/{totalQuestions}</CardTitle>
            </div>
            <span className="text-sm font-medium text-bidbridgeHighlight">
              {topic}
            </span>
          </div>
          <div className="w-full bg-gray-200 h-1.5 rounded-full mt-2">
            <div 
              className="bg-bidbridgeHighlight h-1.5 rounded-full transition-all duration-500" 
              style={{ width: `${((currentQuestion) / totalQuestions) * 100}%` }}
            ></div>
          </div>
        </CardHeader>
        <CardContent className="pt-6 pb-6">
          <p 
            className="text-lg text-left font-medium mb-8 px-4"
            dangerouslySetInnerHTML={{ __html: processedQuestion }}
          />
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <Button
              onClick={() => onAnswer(true)}
              className="bg-green-500 hover:bg-green-600 text-white w-full sm:w-auto sm:min-w-[120px]"
            >
              <CheckCircle2 className="mr-2 h-5 w-5" />
              Yes
            </Button>
            <Button
              onClick={() => onAnswer(false)}
              className="bg-red-500 hover:bg-red-600 text-white w-full sm:w-auto sm:min-w-[120px]"
            >
              <XCircle className="mr-2 h-5 w-5" />
              No
            </Button>
          </div>
        </CardContent>
        <CardFooter className="justify-between bg-gradient-to-r from-bidbridgeBlue/5 to-bidbridgeHighlight/5 rounded-b-lg pt-4">
          <div className="text-sm text-gray-600">
            {currentQuestion + 1} of {totalQuestions}
          </div>
          <Button
            variant="ghost"
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700"
          >
            Cancel
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default QuestionCard;
