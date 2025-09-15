
import { useState } from 'react';
import { toast } from 'sonner';
import { ScoreCategory } from './types';

export const useBidGuardian = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isAnalyzed, setIsAnalyzed] = useState(false);
  const [scoreData, setScoreData] = useState<ScoreCategory[]>([
    { 
      name: 'Compliance', 
      score: 0, 
      maxScore: 100,
      issues: ['Missing required certifications', 'Incomplete past performance data']
    },
    { 
      name: 'Technical Approach', 
      score: 0, 
      maxScore: 100,
      issues: ['Limited detail in methodology section', 'No clear project timeline']
    },
    { 
      name: 'Past Performance', 
      score: 0, 
      maxScore: 100,
      issues: ['Only 2 of 3 required references provided', 'Missing details on contract values']
    },
    { 
      name: 'Team Qualifications', 
      score: 0, 
      maxScore: 100,
      issues: ['Key personnel resumes incomplete', 'Missing project role descriptions']
    }
  ]);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    
    // Simulate analysis process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Update scores with simulated results
    const updatedScores = [...scoreData];
    updatedScores[0].score = 75;
    updatedScores[1].score = 60;
    updatedScores[2].score = 90;
    updatedScores[3].score = 70;
    
    setScoreData(updatedScores);
    setIsAnalyzing(false);
    setIsAnalyzed(true);
    toast.success('Bid analysis complete');
  };
  
  const getOverallScore = () => {
    if (!isAnalyzed) return 0;
    
    const totalScore = scoreData.reduce((acc, category) => acc + category.score, 0);
    return Math.round(totalScore / scoreData.length);
  };

  return {
    isAnalyzing,
    isAnalyzed,
    scoreData,
    handleAnalyze,
    getOverallScore
  };
};
