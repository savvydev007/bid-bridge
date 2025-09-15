
import { ProjectSync } from '@/types/project-sync';
import { LossReasonData, AIInsight } from './types';
import { 
  analyzeIndustryBreakdown, 
  calculateSubmissionLeadTime, 
  analyzeProjectVolume, 
  analyzeWinLossByCategory, 
  generateNextStepPrompts 
} from './enhanced-analysis';

export const processProjectSyncData = (projects: ProjectSync[]) => {
  const feedbackTags = new Set<string>();
  const lossReasons: string[] = [];
  
  projects.forEach(project => {
    // Extract keywords from agency feedback
    if (project.agency_feedback) {
      const keywords = extractKeywords(project.agency_feedback);
      keywords.forEach(kw => feedbackTags.add(kw));
    }
    
    // Extract keywords from self evaluation
    if (project.self_evaluation) {
      const keywords = extractKeywords(project.self_evaluation);
      keywords.forEach(kw => feedbackTags.add(kw));
    }
    
    // Extract loss reasons from debriefing notes for loss outcomes
    if (project.outcome === 'loss' && project.debriefing_notes) {
      const reasons = extractLossReasons(project.debriefing_notes);
      lossReasons.push(...reasons);
    }
  });
  
  return {
    feedbackTags: Array.from(feedbackTags).slice(0, 12),
    lossReasons
  };
};

export const analyzeLossReasons = (projects: ProjectSync[]): LossReasonData[] => {
  const reasonCounts: Record<string, number> = {};
  let totalReasons = 0;
  
  // Extract reasons from projects with loss outcomes
  projects.forEach(project => {
    if (project.outcome === 'loss' && project.debriefing_notes) {
      const reasons = extractLossReasons(project.debriefing_notes);
      reasons.forEach(reason => {
        reasonCounts[reason] = (reasonCounts[reason] || 0) + 1;
        totalReasons++;
      });
    }
  });
  
  if (totalReasons === 0) return [];
  
  // Convert to chart data format with brand colors
  const colors = ['#004aad', '#8B5CF6', '#ffd700', '#0EA5E9', '#F97316', '#404040'];
  
  return Object.entries(reasonCounts)
    .sort(([, a], [, b]) => b - a) // Sort by frequency
    .slice(0, 5) // Top 5 reasons
    .map(([name, count], index) => ({
      name,
      value: Math.round((count / totalReasons) * 100),
      count,
      color: colors[index % colors.length]
    }));
};

export const extractInsightsFromProjects = (projects: ProjectSync[]): AIInsight[] => {
  const insights: AIInsight[] = [];
  
  if (projects.length === 0) {
    // Return next-step prompts for new users
    return generateNextStepPrompts(projects);
  }
  
  // Enhanced analysis modules
  const industryInsights = analyzeIndustryBreakdown(projects);
  const leadTimeInsights = calculateSubmissionLeadTime(projects);
  const volumeInsights = analyzeProjectVolume(projects);
  const categoryInsights = analyzeWinLossByCategory(projects);
  const nextStepInsights = generateNextStepPrompts(projects);
  
  // Combine all insights
  insights.push(
    ...industryInsights,
    ...leadTimeInsights,
    ...volumeInsights,
    ...categoryInsights,
    ...nextStepInsights
  );
  
  // Legacy analysis for compliance and technical patterns
  const lossProjects = projects.filter(p => p.outcome === 'loss');
  const winProjects = projects.filter(p => p.outcome === 'win');
  
  if (lossProjects.length >= 2) {
    // Check for recurring compliance issues
    const complianceIssues = lossProjects.filter(p => 
      p.debriefing_notes?.toLowerCase().includes('compliance') ||
      p.agency_feedback?.toLowerCase().includes('compliance') ||
      p.debriefing_notes?.toLowerCase().includes('requirement')
    );
    
    if (complianceIssues.length >= 2) {
      insights.push({
        id: 'compliance-pattern',
        type: 'warning',
        title: 'Compliance Pattern Detected',
        description: `${complianceIssues.length} of your recent losses cited compliance or requirement issues. Consider strengthening your compliance review process.`,
        relatedProjects: complianceIssues.map(p => p.project_name).slice(0, 3),
        confidence: Math.min(95, 60 + (complianceIssues.length * 15)),
        actionable: true
      });
    }
    
    // Check for technical detail issues
    const technicalIssues = lossProjects.filter(p => 
      p.debriefing_notes?.toLowerCase().includes('technical') ||
      p.agency_feedback?.toLowerCase().includes('technical') ||
      p.debriefing_notes?.toLowerCase().includes('detail')
    );
    
    if (technicalIssues.length >= 2) {
      insights.push({
        id: 'technical-pattern',
        type: 'warning',
        title: 'Technical Detail Gaps',
        description: `${technicalIssues.length} recent losses mentioned insufficient technical detail. Consider enhancing your technical methodology sections.`,
        relatedProjects: technicalIssues.map(p => p.project_name).slice(0, 3),
        confidence: Math.min(90, 55 + (technicalIssues.length * 20)),
        actionable: true
      });
    }
    
    // Check for subcontractor patterns
    const noSubcontractorLosses = lossProjects.filter(p => !p.subcontractors || p.subcontractors.trim() === '');
    const hasSubcontractorWins = winProjects.filter(p => p.subcontractors && p.subcontractors.trim() !== '');
    
    if (noSubcontractorLosses.length >= 2 && hasSubcontractorWins.length > 0) {
      insights.push({
        id: 'subcontractor-pattern',
        type: 'opportunity',
        title: 'Subcontractor Success Pattern',
        description: `${noSubcontractorLosses.length} losses had no subcontractors, while your wins often included partnerships. Consider strategic teaming for complex bids.`,
        relatedProjects: [...noSubcontractorLosses.map(p => p.project_name).slice(0, 2), ...hasSubcontractorWins.map(p => p.project_name).slice(0, 1)],
        confidence: 75,
        actionable: true
      });
    }
  }
  
  // Analyze winning patterns
  if (winProjects.length >= 2) {
    const winningPatterns = analyzeWinningPatterns(winProjects);
    insights.push(...winningPatterns);
  }
  
  // Enhanced financial analysis
  if (projects.length >= 3) {
    const enhancedFinancialInsights = analyzeEnhancedFinancialPatterns(projects);
    insights.push(...enhancedFinancialInsights);
  }
  
  // Sort insights by priority: warning > opportunity > success > info
  const priorityOrder = { 'warning': 1, 'opportunity': 2, 'success': 3, 'info': 4 };
  insights.sort((a, b) => {
    const aPriority = priorityOrder[a.type] || 5;
    const bPriority = priorityOrder[b.type] || 5;
    if (aPriority !== bPriority) return aPriority - bPriority;
    return b.confidence - a.confidence;
  });
  
  return insights.slice(0, 4); // Limit to top 4 insights
};

// Enhanced financial analysis that includes bidding activity
const analyzeEnhancedFinancialPatterns = (projects: ProjectSync[]): AIInsight[] => {
  const insights: AIInsight[] = [];
  
  const projectsWithEstimates = projects.filter(p => p.estimated_value);
  
  if (projectsWithEstimates.length >= 3) {
    const estimatedAmounts = projectsWithEstimates
      .map(p => parseFloat(p.estimated_value!.replace(/[^0-9.-]+/g, '')))
      .filter(amount => !isNaN(amount));
    
    if (estimatedAmounts.length >= 3) {
      const avgEstimate = estimatedAmounts.reduce((sum, amount) => sum + amount, 0) / estimatedAmounts.length;
      
      // Enhanced insight with industry context
      insights.push({
        id: 'enhanced-bidding-activity',
        type: 'info',
        title: 'Bidding Activity Analysis',
        description: `💰 You're actively pursuing opportunities averaging ${formatCurrency(avgEstimate)}. Your pipeline shows consistent engagement in your target market.`,
        relatedProjects: projectsWithEstimates.map(p => p.project_name).slice(0, 3),
        confidence: 65,
        actionable: false
      });
    }
  }
  
  return insights;
};

const analyzeWinningPatterns = (winProjects: ProjectSync[]): AIInsight[] => {
  const insights: AIInsight[] = [];
  
  // Check for project size sweet spot
  const winAmounts = winProjects
    .filter(p => p.awarded_amount)
    .map(p => parseFloat(p.awarded_amount!.replace(/[^0-9.-]+/g, '')))
    .filter(amount => !isNaN(amount));
  
  if (winAmounts.length >= 2) {
    const avgWinAmount = winAmounts.reduce((sum, amount) => sum + amount, 0) / winAmounts.length;
    
    if (avgWinAmount > 0) {
      insights.push({
        id: 'win-size-pattern',
        type: 'success',
        title: 'Optimal Project Size Identified',
        description: `Your wins average ${formatCurrency(avgWinAmount)}. Focus on similar-sized opportunities for higher success rates.`,
        relatedProjects: winProjects.map(p => p.project_name).slice(0, 3),
        confidence: 70,
        actionable: true
      });
    }
  }
  
  return insights;
};

const extractKeywords = (text: string): string[] => {
  const commonPhrases = [
    'pricing', 'competitive', 'experience', 'past performance',
    'timeline', 'compliance', 'technical', 'format', 'staffing',
    'requirements', 'documentation', 'clarity', 'communication',
    'proposal quality', 'expertise', 'budget', 'solution',
    'innovative', 'responsive'
  ];
  
  return commonPhrases.filter(phrase => 
    text.toLowerCase().includes(phrase.toLowerCase())
  );
};

const extractLossReasons = (debriefingNotes: string): string[] => {
  const reasons: string[] = [];
  const text = debriefingNotes.toLowerCase();
  
  // Common loss reason patterns
  const reasonPatterns = [
    { pattern: /(missed|lack of|insufficient|poor).*(compliance|requirement)/g, reason: 'Compliance Requirements' },
    { pattern: /(local|veteran|small business).*(preference|priority)/g, reason: 'Local Vendor Preference' },
    { pattern: /(insufficient|lack of|poor).*(technical|detail|methodology)/g, reason: 'Insufficient Technical Detail' },
    { pattern: /(late|missed).*(submission|deadline)/g, reason: 'Late Submission' },
    { pattern: /(high|expensive|over).*(price|cost|budget)/g, reason: 'Pricing Too High' },
    { pattern: /(experience|past performance|track record)/g, reason: 'Limited Experience' },
    { pattern: /(format|presentation|organization)/g, reason: 'Format Issues' },
    { pattern: /(staffing|personnel|team|resources)/g, reason: 'Staffing Concerns' },
    { pattern: /(communication|clarity|understanding)/g, reason: 'Communication Issues' }
  ];
  
  reasonPatterns.forEach(({ pattern, reason }) => {
    if (pattern.test(text)) {
      reasons.push(reason);
    }
  });
  
  // If no patterns match, extract first meaningful phrase
  if (reasons.length === 0 && debriefingNotes.length > 10) {
    const sentences = debriefingNotes.split('.').filter(s => s.trim().length > 10);
    if (sentences.length > 0) {
      const firstSentence = sentences[0].trim();
      if (firstSentence.length < 50) {
        reasons.push(firstSentence);
      }
    }
  }
  
  return reasons;
};

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const getBadgeColor = (tag: string): { bg: string, text: string, border: string } => {
  const colorMap: Record<string, { bg: string, text: string, border: string }> = {
    'pricing': { bg: '#E5F1FF', text: '#004aad', border: '#B8DAFF' },
    'competitive': { bg: '#E5F1FF', text: '#004aad', border: '#B8DAFF' },
    'experience': { bg: '#F3EAFF', text: '#8B5CF6', border: '#D8BFFF' },
    'past performance': { bg: '#F3EAFF', text: '#8B5CF6', border: '#D8BFFF' },
    'compliance': { bg: '#FFF8E0', text: '#8A6D00', border: '#FFE066' },
    'technical': { bg: '#E0F7FF', text: '#0EA5E9', border: '#99DDFF' },
    'staffing': { bg: '#FFF8E0', text: '#8A6D00', border: '#FFE066' },
    'timeline': { bg: '#FFF0E6', text: '#F97316', border: '#FFCCA7' },
    'format': { bg: '#F0F0F0', text: '#404040', border: '#CCCCCC' },
  };
  
  // Find first matching key that is contained in the tag
  for (const [key, value] of Object.entries(colorMap)) {
    if (tag.toLowerCase().includes(key.toLowerCase())) {
      return value;
    }
  }
  
  // Default color if tag not in map
  return { bg: '#F0F0F0', text: '#404040', border: '#CCCCCC' };
};
