
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { OutcomeData } from './types';

export const useOutcomeForm = (
  onSubmit: (data: OutcomeData) => void, 
  onOpenChange: (open: boolean) => void,
  editingOutcome: any | null
) => {
  const [formData, setFormData] = useState<OutcomeData>({
    title: '',
    agency: '',
    submissionDate: undefined,
    amount: '',
    outcome: 'win',
    agencyFeedback: '',
    selfEvaluation: '',
    reasonsForLoss: [],
    debriefingNotes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize form with editing data if available
  useEffect(() => {
    if (editingOutcome) {
      // Get date from string
      const dateObj = editingOutcome.date ? new Date(editingOutcome.date) : undefined;
      
      // Determine loss reasons if available
      let reasonsForLoss: string[] = [];
      if (editingOutcome.feedback?.reasonLost) {
        reasonsForLoss = editingOutcome.feedback.reasonLost
          .split(', ')
          .map((reason: string) => reason.toLowerCase());
      }
      
      setFormData({
        title: editingOutcome.title || '',
        agency: editingOutcome.agency || '',
        submissionDate: dateObj,
        amount: editingOutcome.amount ? editingOutcome.amount.toString() : '',
        outcome: editingOutcome.status || 'win',
        agencyFeedback: editingOutcome.feedback?.agencyFeedback || '',
        selfEvaluation: editingOutcome.feedback?.selfEvaluation || '',
        reasonsForLoss: reasonsForLoss,
        debriefingNotes: editingOutcome.feedback?.debriefingNotes || ''
      });
    }
  }, [editingOutcome]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when field is edited
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  const handleOutcomeChange = (value: string) => {
    setFormData(prev => ({ ...prev, outcome: value as OutcomeData['outcome'] }));
  };
  
  const handleDateChange = (date: Date | undefined) => {
    setFormData(prev => ({ ...prev, submissionDate: date }));
    
    // Clear error when field is edited
    if (errors.submissionDate) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.submissionDate;
        return newErrors;
      });
    }
  };
  
  const toggleLossReason = (reasonId: string) => {
    setFormData(prev => {
      if (prev.reasonsForLoss.includes(reasonId)) {
        return {
          ...prev,
          reasonsForLoss: prev.reasonsForLoss.filter(id => id !== reasonId)
        };
      } else {
        return {
          ...prev,
          reasonsForLoss: [...prev.reasonsForLoss, reasonId]
        };
      }
    });
  };
  
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Proposal title is required';
    }
    
    if (!formData.agency.trim()) {
      newErrors.agency = 'Agency name is required';
    }
    
    if (!formData.submissionDate) {
      newErrors.submissionDate = 'Submission date is required';
    }
    
    if (!formData.amount.trim()) {
      newErrors.amount = 'Award amount is required';
    } else if (isNaN(Number(formData.amount.replace(/[$,]/g, '')))) {
      newErrors.amount = 'Award amount must be a number';
    }
    
    if (formData.outcome === 'loss' && formData.reasonsForLoss.length === 0) {
      newErrors.reasonsForLoss = 'Please select at least one reason for loss';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Format amount before submission
      const formattedAmount = Number(formData.amount.replace(/[$,]/g, ''));
      const dataToSubmit = {
        ...formData,
        amount: formattedAmount.toString()
      };
      
      onSubmit(dataToSubmit);
      onOpenChange(false);
      
      // Reset form
      setFormData({
        title: '',
        agency: '',
        submissionDate: undefined,
        amount: '',
        outcome: 'win',
        agencyFeedback: '',
        selfEvaluation: '',
        reasonsForLoss: [],
        debriefingNotes: ''
      });
    }
  };

  return {
    formData,
    errors,
    handleInputChange,
    handleOutcomeChange,
    handleDateChange,
    toggleLossReason,
    handleSubmit
  };
};
