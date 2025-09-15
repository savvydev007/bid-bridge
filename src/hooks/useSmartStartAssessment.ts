
import { useState, useCallback, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { questions, PASSING_SCORE } from '@/components/smart-start/types';

export const useSmartStartAssessment = (storageKey: string = 'smartStartState') => {
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>(new Array(questions.length).fill(false));
  const [score, setScore] = useState(0);
  
  const { toast } = useToast();

  // Save assessment state to sessionStorage when it changes
  useEffect(() => {
    const assessmentState = {
      started,
      completed,
      currentQuestion,
      answers,
      score
    };
    
    sessionStorage.setItem(storageKey, JSON.stringify(assessmentState));
  }, [started, completed, currentQuestion, answers, score, storageKey]);

  // Load assessment state from sessionStorage on component mount
  useEffect(() => {
    const savedState = sessionStorage.getItem(storageKey);
    
    if (savedState) {
      const parsedState = JSON.parse(savedState);
      setStarted(parsedState.started);
      setCompleted(parsedState.completed);
      setCurrentQuestion(parsedState.currentQuestion);
      
      // Handle potential mismatch in array length due to question updates
      if (parsedState.answers && parsedState.answers.length !== questions.length) {
        const newAnswers = new Array(questions.length).fill(false);
        const minLength = Math.min(parsedState.answers.length, questions.length);
        for (let i = 0; i < minLength; i++) {
          newAnswers[i] = parsedState.answers[i];
        }
        setAnswers(newAnswers);
      } else {
        setAnswers(parsedState.answers);
      }
      
      setScore(parsedState.score);
    }
  }, [storageKey]);

  const handleAnswer = useCallback((answer: boolean) => {
    setAnswers(prevAnswers => {
      const newAnswers = [...prevAnswers];
      newAnswers[currentQuestion] = answer;
      return newAnswers;
    });
    
    if (answer) {
      setScore(prevScore => prevScore + 1);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setCompleted(true);
      
      // Show completion toast
      if (score + (answer ? 1 : 0) >= PASSING_SCORE) {
        toast({
          title: "Great job! You're ready to start bidding!"
        });
      } else {
        toast({
          title: "You might benefit from some additional preparation."
        });
      }
    }
  }, [currentQuestion, score, toast]);

  const handlePrevious = useCallback(() => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prevQuestion => prevQuestion - 1);
      
      // If the previous answer was "Yes", decrement the score
      if (answers[currentQuestion - 1]) {
        setScore(prevScore => prevScore - 1);
      }
    }
  }, [currentQuestion, answers]);

  const resetAssessment = useCallback(() => {
    setStarted(false);
    setCompleted(false);
    setCurrentQuestion(0);
    setAnswers(new Array(questions.length).fill(false));
    setScore(0);
    sessionStorage.removeItem(storageKey);
  }, [storageKey]);

  const startAssessment = useCallback(() => {
    setStarted(true);
  }, []);

  return {
    started,
    completed,
    currentQuestion,
    answers,
    score,
    handleAnswer,
    handlePrevious,
    resetAssessment,
    startAssessment
  };
};
