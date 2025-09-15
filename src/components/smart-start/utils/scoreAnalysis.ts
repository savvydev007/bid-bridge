
import { questions, topics } from '../types';

export interface TopicAnswer {
  question: string;
  answer: boolean;
  questionIndex: number; // Added to track the original question index
}

export interface TopicScore {
  topic: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  answers: TopicAnswer[];
}

export interface ScoreAnalysis {
  topicScores: TopicScore[];
  weakestTopics: string[];
  strongestTopics: string[];
  overallPercentage: number;
}

// Readiness level definition based on score percentage
export interface ReadinessLevel {
  level: string;
  color: string;
  description: string;
}

// Analyze the score and break it down by topics
export const analyzeScore = (answers: boolean[]): ScoreAnalysis => {
  // Group questions by topic
  const topicGroups: { [key: string]: { index: number; question: string; answer: boolean }[] } = {};
  
  questions.forEach((question, index) => {
    const topic = topics[index];
    if (!topicGroups[topic]) {
      topicGroups[topic] = [];
    }
    topicGroups[topic].push({ index, question, answer: answers[index] });
  });

  // Calculate score for each topic
  const topicScores: TopicScore[] = Object.keys(topicGroups).map(topic => {
    const groupAnswers = topicGroups[topic];
    const score = groupAnswers.filter(q => q.answer).length;
    const totalQuestions = groupAnswers.length;
    const percentage = (score / totalQuestions) * 100;
    
    const topicAnswers: TopicAnswer[] = groupAnswers.map(item => ({
      question: item.question,
      answer: item.answer,
      questionIndex: item.index // Include the original question index
    }));

    return {
      topic,
      score,
      totalQuestions,
      percentage,
      answers: topicAnswers
    };
  });

  // Sort by percentage to find weakest and strongest topics
  const sortedTopics = [...topicScores].sort((a, b) => a.percentage - b.percentage);
  const weakestTopics = sortedTopics.slice(0, 2).map(t => t.topic);
  const strongestTopics = sortedTopics.slice(-2).map(t => t.topic);

  // Calculate overall percentage
  const totalScore = answers.filter(a => a).length;
  const overallPercentage = (totalScore / answers.length) * 100;

  return {
    topicScores,
    weakestTopics,
    strongestTopics,
    overallPercentage
  };
};

// Get readiness level based on score percentage
export const getReadinessLevel = (percentage: number): ReadinessLevel => {
  if (percentage < 35) {
    return {
      level: 'Early Preparation',
      color: 'red',
      description: 'You have important foundational work to do before pursuing bids.'
    };
  } else if (percentage < 60) {
    return {
      level: 'Building Readiness',
      color: 'amber',
      description: 'You\'re making progress, but have several key areas to strengthen.'
    };
  } else if (percentage < 85) {
    return {
      level: 'Nearly Ready',
      color: 'yellow',
      description: 'You\'re close! Just a few key steps to complete.'
    };
  } else {
    return {
      level: 'Bid Ready',
      color: 'green',
      description: 'You have the essential elements in place to pursue contracts.'
    };
  }
};

// Get personalized coaching recommendations based on weakest topics
export const getCoachingRecommendations = (weakTopics: string[]): string[] => {
  const recommendations: string[] = [];

  weakTopics.forEach(topic => {
    switch (topic) {
      case 'Business Registration':
        recommendations.push('Complete your formal business registration and obtain necessary licenses.');
        break;
      case 'Financial Preparation':
        recommendations.push('Work with an accountant to establish proper financial systems for government contracting.');
        break;
      case 'Federal Registration':
        recommendations.push('Complete your SAM.gov registration and obtain any relevant small business certifications.');
        break;
      case 'Teaming Experience':
        recommendations.push('Consider forming strategic partnerships with established government contractors.');
        break;
      default:
        recommendations.push(`Strengthen your capability in ${topic}.`);
    }
  });

  return recommendations;
};

// Get topic explanations
export const getTopicExplanation = (topic: string): string => {
  const explanations: {[key: string]: string} = {
    "Business Profile Completion":
      "Your business profile is the foundation of all government bid submissions. It includes essential identifiers like your DUNS, UEI, NAICS, and certifications. Without accurate and complete information, agencies may disqualify your bid before even reviewing it.",
    
    "Insurance Readiness":
      "Most contracts require proof of liability, worker's compensation, or industry-specific insurance. Being able to provide these immediately reduces delays during award negotiations and shows you're ready to take on risk responsibly.",
    
    "Financial Preparedness":
      "Government contracts are often paid on net terms — sometimes 30–90 days after invoicing. If you can't float the costs upfront (labor, materials, tools), your performance may suffer. Financial readiness protects your delivery and reputation.",
    
    "Market Research & Targeting":
      "Without clear targeting, you're bidding blindly. Knowing which agencies buy your products or services helps you focus efforts, tailor responses, and increase your win rate.",
    
    "Perseverance & Commitment":
      "Success in government contracting takes time. You may not win your first few bids. A resilient mindset — and the willingness to learn and iterate — is often the biggest predictor of long-term success.",
    
    "Problem-Solving & Adaptability":
      "Rules change, timelines shift, and questions go unanswered. Adaptability helps you stay focused and move forward even when things don't go perfectly.",
    
    "Proposal Team & Resources":
      "Winning is just the first step — performing matters more. Agencies want to see that you have the manpower, skills, or partnerships in place to deliver without delays or scope failures.",
    
    "Pricing & Costing Strategy":
      "Underpricing puts your business at financial risk. Overpricing can lose you the bid. You must strike the right balance — fair, justifiable, and profitable.",
    
    "Compliance & Required Licenses":
      "Even one missing license or certification can disqualify your bid. Pre-verifying compliance requirements ensures you're not wasting time pursuing contracts you're ineligible for.",
    
    "Procurement Knowledge":
      "Bids that are late, unsigned, missing documents, or incorrectly formatted are immediately rejected — no matter how strong they are. Knowing how to build a compliant proposal is essential.",
    
    "Technology & Infrastructure":
      "Government agencies expect vendors to have systems in place for invoicing, communications, reporting, and compliance. Your infrastructure reflects your professionalism and readiness.",
    
    "Brand Assets & Messaging":
      "Evaluators are influenced by perception. A clean, professional brand shows credibility, trustworthiness, and seriousness — especially for new entrants without government past performance.",
    
    "Income Security":
      "It can take 6–12 months to win your first contract. Having stable income allows you to stay focused, selective, and strategic instead of chasing contracts out of desperation.",
    
    "Core Documentation":
      "Pre-built materials help you respond quickly and consistently. Agencies expect polished, ready-to-go documentation that clearly communicates your value.",
    
    "State Registration":
      "You can't win a state contract without being listed in that state's system. Some solicitations won't even show up until you're registered. This is a basic but critical step.",
    
    "Federal Registration":
      "SAM.gov is the federal entry point for doing business with the government. Without registration, you are ineligible for all federal awards, no matter how qualified you are.",
    
    "Marketplace Access":
      "Unison Marketplace is where many smaller contracts, simplified acquisitions, and reverse auctions happen. It's a fast track to federal visibility and smaller-dollar wins.",
    
    "Past Performance":
      "Agencies want proof you can deliver. Past performance — even from the private sector — helps build credibility and trust in your ability to meet contract goals.",
    
    "Industry Experience":
      "Experience builds trust. Even if your business is new, your background in the field can reassure evaluators that you know what you're doing.",
    
    "Business Maturity":
      "Longevity suggests stability. Many agencies prefer vendors who've weathered ups and downs — and know how to navigate challenges without disappearing mid-contract."
  };
  
  return explanations[topic] || `${topic} is a key component of government contracting readiness.`;
};
