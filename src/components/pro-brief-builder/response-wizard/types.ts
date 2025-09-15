
export interface ProposalConfig {
  proposalSections: Record<string, boolean>;
  documentStyle?: 'elegant' | 'professional' | 'standard' | 'basic';
  tableOfContents?: boolean;
  projectTitle?: string;
  companyName?: string;
  coverPage?: boolean;
}

export interface ProposalStatus {
  started: boolean;
  completed: boolean;
  currentStep: number;
  totalSteps: number;
  responses: Record<string, any>;
}

export type ProposalTypeStatus = Record<string, ProposalStatus>;

export type ProposalStatuses = Record<string, ProposalStatus>;
