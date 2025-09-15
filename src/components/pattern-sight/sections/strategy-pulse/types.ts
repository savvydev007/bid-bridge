
import { ProjectSync } from '@/types/project-sync';

export interface StrategyPulseProps {
  outcomes: any[];
  projects: ProjectSync[];
}

export interface LossReasonData {
  name: string;
  value: number;
  count: number;
  color: string;
}

export interface AIInsight {
  id: string;
  type: 'success' | 'warning' | 'opportunity' | 'info';
  title: string;
  description: string;
  relatedProjects: string[];
  confidence: number;
  actionable: boolean;
}

export interface AnalysisData {
  feedbackTags: string[];
  lossReasons: string[];
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  category: 'process' | 'skills' | 'strategy' | 'communication';
  actionItems: string[];
}
