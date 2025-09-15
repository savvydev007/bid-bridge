
import { Question } from './types';
import { executiveSummaryQuestions } from './executiveSummaryQuestions';
import { technicalProposalQuestions } from './technicalProposalQuestions';
import { costProposalQuestions } from './costProposalQuestions';
import { teamRolesQuestions } from './teamRolesQuestions';

export type { Question };

export const getQuestionsForProposalType = (proposalType: string): Question[] => {
  const questionFlows: Record<string, Question[]> = {
    executiveSummary: executiveSummaryQuestions,
    technicalProposal: technicalProposalQuestions,
    costProposal: costProposalQuestions,
    teamRoles: teamRolesQuestions
  };

  return questionFlows[proposalType] || [];
};
