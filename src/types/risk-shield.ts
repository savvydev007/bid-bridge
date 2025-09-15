
export type ScenarioType = 'deadline' | 'compliance' | 'budget' | 'staffing' | 'scope' | 'pricing' | 'protest' | 'custom';
export type ScenarioDifficulty = 'beginner' | 'intermediate' | 'expert';
export type ScenarioStatus = 'draft' | 'active' | 'completed' | 'archived';
export type KnowledgeItemType = 'scenario' | 'template' | 'checklist' | 'note' | 'document';
export type SolicitationType = 'RFP' | 'RFQ' | 'IFB' | 'SBIR' | 'GSA' | 'Other';

export interface MitigationPlan {
  riskChallenge?: string;
  impactIfNotAddressed?: string;
  mitigationSteps: string[];
  contingencyPlan?: string;
  ownerResponsiblePerson?: string;
  timelineForExecution?: string;
}

export interface RiskScenario {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  scenario_type: ScenarioType;
  difficulty: ScenarioDifficulty;
  industry_naics?: string;
  solicitation_type?: string;
  issuing_agency?: string;
  challenges: string[];
  expected_outcomes: string[];
  tags: string[];
  reference_docs: any[];
  status: ScenarioStatus;
  is_template: boolean;
  template_category?: string;
  assigned_to_team: boolean;
  created_at: string;
  updated_at: string;
  
  // New fields for extended form
  solicitation_number?: string;
  lead_name?: string;
  lead_title?: string;
  lead_role?: string;
  lead_email?: string;
  submission_deadline?: string;
  contract_value?: string;
  proposal_submitted?: boolean;
  rfp_link?: string;
  
  // New mitigation plan field
  mitigation_plan?: MitigationPlan;
}

export interface TeamSession {
  id: string;
  scenario_id: string;
  created_by: string;
  session_name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface KnowledgeItem {
  id: string;
  user_id: string;
  title: string;
  content?: string;
  item_type: KnowledgeItemType;
  category?: string;
  tags: string[];
  is_bookmarked: boolean;
  rating?: number;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface CreateScenarioData {
  title: string;
  description?: string;
  scenario_type: ScenarioType;
  difficulty: ScenarioDifficulty;
  industry_naics?: string;
  solicitation_type?: string;
  issuing_agency?: string;
  challenges: string[];
  expected_outcomes: string[];
  tags: string[];
  reference_docs: File[];
  
  // New fields for extended form
  solicitation_number?: string;
  lead_name?: string;
  lead_title?: string;
  lead_role?: string;
  lead_email?: string;
  submission_deadline?: string;
  contract_value?: string;
  proposal_submitted?: boolean;
  rfp_link?: string;
  
  // New mitigation plan field
  mitigation_plan?: MitigationPlan;
}
