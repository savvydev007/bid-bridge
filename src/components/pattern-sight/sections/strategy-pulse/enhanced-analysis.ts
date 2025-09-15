
import { ProjectSync } from '@/types/project-sync';
import { AIInsight } from './types';

export const analyzeIndustryBreakdown = (projects: ProjectSync[]): AIInsight[] => {
  const insights: AIInsight[] = [];
  
  if (projects.length === 0) return insights;
  
  // Collect all tags and count frequency
  const tagCounts: Record<string, number> = {};
  const tagProjects: Record<string, string[]> = {};
  
  projects.forEach(project => {
    if (project.tags && project.tags.length > 0) {
      project.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        if (!tagProjects[tag]) tagProjects[tag] = [];
        tagProjects[tag].push(project.project_name);
      });
    }
  });
  
  // Find top industries/tags
  const topTags = Object.entries(tagCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);
  
  if (topTags.length >= 2) {
    const topTagNames = topTags.map(([tag]) => tag).join(' and ');
    const totalTaggedProjects = Object.values(tagCounts).reduce((sum, count) => sum + count, 0);
    
    insights.push({
      id: 'industry-breakdown',
      type: 'opportunity',
      title: 'Market Focus Analysis',
      description: `🧩 Most of your recent bids have been in ${topTagNames}. These markets align well with current federal and local infrastructure priorities.`,
      relatedProjects: topTags.flatMap(([tag]) => tagProjects[tag]).slice(0, 3),
      confidence: Math.min(85, 60 + (topTags.length * 10)),
      actionable: true
    });
  }
  
  return insights;
};

export const calculateSubmissionLeadTime = (projects: ProjectSync[]): AIInsight[] => {
  const insights: AIInsight[] = [];
  
  const projectsWithDeadlines = projects.filter(p => 
    p.submission_deadline && p.created_at
  );
  
  if (projectsWithDeadlines.length >= 2) {
    const leadTimes = projectsWithDeadlines.map(project => {
      const created = new Date(project.created_at!);
      const deadline = new Date(project.submission_deadline!);
      return Math.ceil((deadline.getTime() - created.getTime()) / (1000 * 60 * 60 * 24));
    });
    
    const avgLeadTime = Math.round(leadTimes.reduce((sum, time) => sum + time, 0) / leadTimes.length);
    
    let insightType: 'success' | 'warning' | 'opportunity' = 'opportunity';
    let description = '';
    
    if (avgLeadTime < 14) {
      insightType = 'warning';
      description = `⏳ Your average prep time before submission is ${avgLeadTime} days. Industry best practice recommends a 21–30 day runway for compliance-heavy proposals.`;
    } else if (avgLeadTime >= 21) {
      insightType = 'success';
      description = `⏳ Your average prep time of ${avgLeadTime} days aligns with industry best practices. This gives you adequate time for thorough proposal development.`;
    } else {
      insightType = 'opportunity';
      description = `⏳ Your average prep time is ${avgLeadTime} days. Consider targeting opportunities with 21+ day lead times for optimal proposal quality.`;
    }
    
    insights.push({
      id: 'submission-lead-time',
      type: insightType,
      title: 'Submission Timeline Analysis',
      description,
      relatedProjects: projectsWithDeadlines.map(p => p.project_name).slice(0, 3),
      confidence: Math.min(90, 70 + (projectsWithDeadlines.length * 5)),
      actionable: true
    });
  }
  
  return insights;
};

export const analyzeProjectVolume = (projects: ProjectSync[]): AIInsight[] => {
  const insights: AIInsight[] = [];
  
  if (projects.length === 0) return insights;
  
  // Calculate projects in last 90 days
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
  
  const recentProjects = projects.filter(p => 
    p.created_at && new Date(p.created_at) >= ninetyDaysAgo
  );
  
  const monthlyRate = Math.round((recentProjects.length / 3) * 10) / 10; // 3 months = 90 days
  
  let insightType: 'success' | 'warning' | 'opportunity' = 'opportunity';
  let description = '';
  
  if (monthlyRate < 1) {
    insightType = 'opportunity';
    description = `📈 You're submitting approximately ${monthlyRate} proposals per month. Consider increasing volume to 2–3 per month to build pipeline momentum.`;
  } else if (monthlyRate >= 2) {
    insightType = 'success';
    description = `📈 Strong bidding activity with ${monthlyRate} proposals per month. You're maintaining good pipeline momentum.`;
  } else {
    insightType = 'opportunity';
    description = `📈 You're submitting approximately ${monthlyRate} proposal per month. Consider increasing volume to 2–3 per month to build pipeline momentum.`;
  }
  
  insights.push({
    id: 'project-volume',
    type: insightType,
    title: 'Bidding Volume Analysis',
    description,
    relatedProjects: recentProjects.map(p => p.project_name).slice(0, 3),
    confidence: Math.min(85, 60 + (recentProjects.length * 8)),
    actionable: true
  });
  
  return insights;
};

export const analyzeWinLossByCategory = (projects: ProjectSync[]): AIInsight[] => {
  const insights: AIInsight[] = [];
  
  const projectsWithOutcomes = projects.filter(p => 
    p.outcome && (p.outcome === 'win' || p.outcome === 'loss') && p.tags && p.tags.length > 0
  );
  
  if (projectsWithOutcomes.length < 3) return insights;
  
  // Analyze win/loss by tag
  const tagPerformance: Record<string, { wins: number; losses: number; projects: string[] }> = {};
  
  projectsWithOutcomes.forEach(project => {
    project.tags!.forEach(tag => {
      if (!tagPerformance[tag]) {
        tagPerformance[tag] = { wins: 0, losses: 0, projects: [] };
      }
      
      if (project.outcome === 'win') {
        tagPerformance[tag].wins++;
      } else {
        tagPerformance[tag].losses++;
      }
      
      tagPerformance[tag].projects.push(project.project_name);
    });
  });
  
  // Find underperforming categories
  const underPerforming = Object.entries(tagPerformance)
    .filter(([, stats]) => stats.wins === 0 && stats.losses >= 2)
    .slice(0, 2);
  
  if (underPerforming.length > 0) {
    const categories = underPerforming.map(([tag]) => tag).join(' and ');
    
    insights.push({
      id: 'category-performance',
      type: 'warning',
      title: 'Category Performance Alert',
      description: `⚠️ Your proposals in ${categories} are underperforming (0 wins). Consider re-evaluating positioning, pricing, or partnerships in these sectors.`,
      relatedProjects: underPerforming.flatMap(([, stats]) => stats.projects).slice(0, 3),
      confidence: Math.min(88, 65 + (underPerforming.length * 12)),
      actionable: true
    });
  }
  
  // Find high-performing categories
  const highPerforming = Object.entries(tagPerformance)
    .filter(([, stats]) => stats.wins >= 2 && stats.wins > stats.losses)
    .slice(0, 1);
  
  if (highPerforming.length > 0) {
    const [topCategory, stats] = highPerforming[0];
    const winRate = Math.round((stats.wins / (stats.wins + stats.losses)) * 100);
    
    insights.push({
      id: 'top-category-performance',
      type: 'success',
      title: 'High-Performing Category',
      description: `🏆 Your ${topCategory} proposals have a ${winRate}% win rate. Consider focusing more resources on this high-performing sector.`,
      relatedProjects: stats.projects.slice(0, 3),
      confidence: 85,
      actionable: true
    });
  }
  
  return insights;
};

export const generateNextStepPrompts = (projects: ProjectSync[]): AIInsight[] => {
  const insights: AIInsight[] = [];
  
  if (projects.length === 0) {
    insights.push({
      id: 'first-project-prompt',
      type: 'opportunity',
      title: 'Ready to Start Bidding',
      description: '🛠 Create your first project in ProjectSync to begin tracking opportunities and building your bidding pipeline.',
      relatedProjects: [],
      confidence: 95,
      actionable: true
    });
    return insights;
  }
  
  // Check for recent activity
  const threeDaysAgo = new Date();
  threeDaysAgo.setDate(threeDaysAgo.getDate() - 21);
  
  const recentProjects = projects.filter(p => 
    p.created_at && new Date(p.created_at) >= threeDaysAgo
  );
  
  if (recentProjects.length === 0) {
    // Get top tags for recommendation
    const tagCounts: Record<string, number> = {};
    projects.forEach(project => {
      if (project.tags) {
        project.tags.forEach(tag => {
          tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        });
      }
    });
    
    const topTags = Object.entries(tagCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([tag]) => tag);
    
    const tagText = topTags.length > 0 ? ` tagged in ${topTags.join(', ')}` : '';
    
    insights.push({
      id: 'activity-prompt',
      type: 'opportunity',
      title: 'Time for New Opportunities',
      description: `🛠 You haven't submitted a bid in 3 weeks. Try reviewing SmartMatch opportunities${tagText} to maintain pipeline momentum.`,
      relatedProjects: [],
      confidence: 80,
      actionable: true
    });
  }
  
  // Check for pending deadlines
  const upcomingDeadlines = projects.filter(p => {
    if (!p.submission_deadline || p.bid_status === 'Submitted') return false;
    const deadline = new Date(p.submission_deadline);
    const now = new Date();
    const daysUntil = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntil > 0 && daysUntil <= 7;
  });
  
  if (upcomingDeadlines.length > 0) {
    const projectNames = upcomingDeadlines.map(p => p.project_name).join(', ');
    
    insights.push({
      id: 'deadline-reminder',
      type: 'warning',
      title: 'Upcoming Deadlines',
      description: `⏰ You have ${upcomingDeadlines.length} proposal(s) due within 7 days: ${projectNames}. Focus on completion and quality review.`,
      relatedProjects: upcomingDeadlines.map(p => p.project_name),
      confidence: 95,
      actionable: true
    });
  }
  
  return insights;
};
