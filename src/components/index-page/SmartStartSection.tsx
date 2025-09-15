import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSmartStartAssessment } from '@/hooks/useSmartStartAssessment';
import IntroCard from '@/components/smart-start/IntroCard';
import QuestionCard from '@/components/smart-start/QuestionCard';
import ResultsCard from '@/components/smart-start/ResultsCard';
import { questions, topics, PASSING_SCORE } from '@/components/smart-start/types';
const SmartStartSection: React.FC = () => {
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
  } = useSmartStartAssessment('homepageSmartStartState');
  return <section className="bg-gradient-to-br from-slate-50 to-blue-50 bg-slate-50 py-0">
      <div className="container mx-auto px-4 bg-zinc-100 py-[30px]">
        {/* Dynamic Header */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.5
      }} className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-[#004aad] mb-2">
            New to Government Contracting?
          </h2>
          <p className="text-lg text-zinc-950">Take the Smart Start Assessment to find out if you're ready to bid. Evaluate your bidder readiness and get instant feedback with targeted recommendations to improve your chances of winning contracts.</p>
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="text-center mb-8">
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {!started && !completed ? <motion.div key="intro" initial={{
            opacity: 0,
            scale: 0.95
          }} animate={{
            opacity: 1,
            scale: 1
          }} exit={{
            opacity: 0,
            scale: 0.95
          }} transition={{
            duration: 0.3
          }}>
                <IntroCard onStart={startAssessment} />
              </motion.div> : started && !completed ? <motion.div key={`question-${currentQuestion}`} initial={{
            opacity: 0,
            x: 50
          }} animate={{
            opacity: 1,
            x: 0
          }} exit={{
            opacity: 0,
            x: -50
          }} transition={{
            duration: 0.3
          }}>
                <QuestionCard currentQuestion={currentQuestion} totalQuestions={questions.length} question={questions[currentQuestion]} topic={topics[currentQuestion]} onAnswer={handleAnswer} onCancel={resetAssessment} onPrevious={handlePrevious} />
              </motion.div> : <motion.div key="results" initial={{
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
          }}>
                <ResultsCard score={score} totalQuestions={questions.length} onReset={resetAssessment} passingScore={PASSING_SCORE} answers={answers} />
              </motion.div>}
          </AnimatePresence>
        </div>
      </div>
    </section>;
};
export default SmartStartSection;