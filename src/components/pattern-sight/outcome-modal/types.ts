
export interface OutcomeData {
  title: string;
  agency: string;
  submissionDate: Date | undefined;
  amount: string;
  outcome: 'win' | 'loss' | 'in-review' | 'cancelled' | 'no-response';
  agencyFeedback: string;
  selfEvaluation: string;
  reasonsForLoss: string[];
  debriefingNotes: string;
}

export interface AddOutcomeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: OutcomeData) => void;
  editingOutcome?: any | null;
}
