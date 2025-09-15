import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { useSmartStartAssessment } from '@/hooks/useSmartStartAssessment';

// Import print styles
import '@/components/smart-start/utils/printStyles.css';

// Import refactored components
import IntroCard from '@/components/smart-start/IntroCard';
import QuestionCard from '@/components/smart-start/QuestionCard';
import ResultsCard from '@/components/smart-start/ResultsCard';
import { questions, topics, PASSING_SCORE } from '@/components/smart-start/types';
const SmartStartPage: React.FC = () => {
  const {
    started,
    completed,
    currentQuestion,
    answers,
    score,
    handleAnswer,
    handlePrevious,
    resetAssessment,
    startAssessment
  } = useSmartStartAssessment('smartStartState');
  return <DashboardLayout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.5
      }} className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-bidbridgeBlue mb-4">
            SMARTStart Assessment
          </h1>
          <p className="max-w-2xl mx-auto text-zinc-950">
            This optional assessment will help you evaluate your readiness for procurement. 
            You are not required to take this assessment, but it can be a helpful tool to gauge your preparedness.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!started && !completed ? <IntroCard key="intro" onStart={startAssessment} /> : started && !completed ? <QuestionCard key={`question-${currentQuestion}`} currentQuestion={currentQuestion} totalQuestions={questions.length} question={questions[currentQuestion]} topic={topics[currentQuestion]} onAnswer={handleAnswer} onCancel={resetAssessment} onPrevious={handlePrevious} /> : <ResultsCard key="results" score={score} totalQuestions={questions.length} onReset={resetAssessment} passingScore={PASSING_SCORE} answers={answers} />}
        </AnimatePresence>
      </div>
    </DashboardLayout>;
};
export default SmartStartPage;