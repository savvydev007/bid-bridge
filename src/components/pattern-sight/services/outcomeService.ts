
import { BidOutcome, FeedbackEntry } from '../PatternSight';

// Add a new outcome and optional feedback
export const addOutcome = (
  data: any,
  setBidOutcomes: React.Dispatch<React.SetStateAction<BidOutcome[]>>,
  setFeedbackEntries: React.Dispatch<React.SetStateAction<FeedbackEntry[]>>
) => {
  // Generate a new ID as string (to match BidOutcome.id type)
  const newId = Date.now().toString();
  
  // Create the bid outcome
  const newOutcome: BidOutcome = {
    id: newId,
    title: data.title,
    agency: data.agency,
    status: data.status,
    amount: parseFloat(data.amount),
    date: data.date
  };
  
  // Add the bid outcome
  setBidOutcomes(prev => [...prev, newOutcome]);
  
  // If there's feedback, add that too
  if (data.agencyFeedback || data.selfEvaluation || data.reasonLost) {
    const newFeedback: FeedbackEntry = {
      id: parseInt(newId),
      bidTitle: data.title,
      agencyFeedback: data.agencyFeedback || null,
      selfEvaluation: data.selfEvaluation || null,
      reasonLost: data.status === 'loss' ? data.reasonLost || null : null
    };
    
    setFeedbackEntries(prev => [...prev, newFeedback]);
  }
};

// Edit an existing outcome and feedback
export const editOutcome = (
  id: string,
  data: any,
  setBidOutcomes: React.Dispatch<React.SetStateAction<BidOutcome[]>>,
  setFeedbackEntries: React.Dispatch<React.SetStateAction<FeedbackEntry[]>>
) => {
  // Update the bid outcome
  setBidOutcomes(prev => prev.map(outcome => {
    if (outcome.id === id) {
      return {
        ...outcome,
        title: data.title,
        agency: data.agency,
        status: data.status,
        amount: parseFloat(data.amount),
        date: data.date
      };
    }
    return outcome;
  }));
  
  // Update or add feedback
  const feedbackId = parseInt(id);
  setFeedbackEntries(prev => {
    const exists = prev.some(entry => entry.id === feedbackId);
    
    if (exists) {
      // Update existing feedback
      return prev.map(entry => {
        if (entry.id === feedbackId) {
          return {
            ...entry,
            bidTitle: data.title,
            agencyFeedback: data.agencyFeedback || null,
            selfEvaluation: data.selfEvaluation || null,
            reasonLost: data.status === 'loss' ? data.reasonLost || null : null
          };
        }
        return entry;
      });
    } else if (data.agencyFeedback || data.selfEvaluation || data.reasonLost) {
      // Add new feedback
      const newFeedback: FeedbackEntry = {
        id: feedbackId,
        bidTitle: data.title,
        agencyFeedback: data.agencyFeedback || null,
        selfEvaluation: data.selfEvaluation || null,
        reasonLost: data.status === 'loss' ? data.reasonLost || null : null
      };
      return [...prev, newFeedback];
    }
    
    return prev;
  });
};

// Delete an outcome and its feedback
export const deleteOutcome = (
  id: string,
  setBidOutcomes: React.Dispatch<React.SetStateAction<BidOutcome[]>>,
  setFeedbackEntries: React.Dispatch<React.SetStateAction<FeedbackEntry[]>>
) => {
  // Remove the outcome
  setBidOutcomes(prev => prev.filter(outcome => outcome.id !== id));
  
  // Remove any associated feedback
  const feedbackId = parseInt(id);
  setFeedbackEntries(prev => prev.filter(entry => entry.id !== feedbackId));
};
