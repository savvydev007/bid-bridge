
import { useState } from 'react';
import { FeedbackEntry } from '../PatternSight';

// Mock data for feedback entries only (outcomes now come from ProjectSync)
const initialFeedback: FeedbackEntry[] = [
  {
    id: 2,
    bidTitle: 'IT Infrastructure Upgrade',
    agencyFeedback: 'Proposal was strong technically but lacked competitive pricing.',
    selfEvaluation: 'We need to improve our cost estimates for federal contracts.',
    reasonLost: 'Pricing, Experience'
  },
  {
    id: 3,
    bidTitle: 'Healthcare Software Implementation',
    agencyFeedback: 'Excellent technical solution and competitive pricing.',
    selfEvaluation: 'Our healthcare domain expertise gave us an edge.',
    reasonLost: null
  }
];

export interface EditingOutcome {
  id: string; // Changed from number to string to match BidOutcome.id
  title: string;
  agency: string;
  status: 'win' | 'loss' | 'pending';
  amount: number;
  date: string;
  feedback: FeedbackEntry | null;
}

export const usePatternSightData = () => {
  const [feedbackEntries, setFeedbackEntries] = useState<FeedbackEntry[]>(initialFeedback);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingOutcome, setEditingOutcome] = useState<EditingOutcome | null>(null);
  
  return {
    feedbackEntries,
    modalOpen,
    setModalOpen,
    setFeedbackEntries,
    editingOutcome,
    setEditingOutcome
  };
};
