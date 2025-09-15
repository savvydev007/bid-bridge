
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { DatePicker } from '@/components/ui/date-picker';
import { Badge } from '@/components/ui/badge';
import { X, Trophy, XCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

// Loss reason options for multi-select
const lossReasons = [
  { id: 'pricing', label: 'Pricing' },
  { id: 'experience', label: 'Experience' },
  { id: 'compliance', label: 'Compliance' },
  { id: 'technical', label: 'Technical' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'staffing', label: 'Staffing' },
  { id: 'other', label: 'Other' }
];

interface OutcomeData {
  title: string;
  agency: string;
  submissionDate: Date | undefined;
  amount: string;
  outcome: 'win' | 'loss';
  agencyFeedback: string;
  selfEvaluation: string;
  reasonsForLoss: string[];
  debriefingNotes: string;
}

interface AddOutcomeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: OutcomeData) => void;
}

const AddOutcomeModal: React.FC<AddOutcomeModalProps> = ({
  open,
  onOpenChange,
  onSubmit
}) => {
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
    setFormData(prev => ({ ...prev, outcome: value as 'win' | 'loss' }));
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-[#004aad]">Add Outcome or Feedback</DialogTitle>
          <DialogDescription>
            Enter the details about your bid outcome and any feedback received.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 py-2">
          {/* Basic Information */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="title" className="font-medium">Proposal Title*</Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., DOD Training Program"
                className={cn(errors.title && "border-red-500")}
              />
              {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
            </div>
            
            <div>
              <Label htmlFor="agency" className="font-medium">Agency Name*</Label>
              <Input
                id="agency"
                name="agency"
                value={formData.agency}
                onChange={handleInputChange}
                placeholder="e.g., Department of Defense"
                className={cn(errors.agency && "border-red-500")}
              />
              {errors.agency && <p className="text-red-500 text-sm mt-1">{errors.agency}</p>}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="submissionDate" className="font-medium">Submission Date*</Label>
                <div className={cn(errors.submissionDate && "border-red-500 rounded-md")}>
                  <DatePicker
                    selected={formData.submissionDate}
                    onSelect={handleDateChange}
                    placeholder="Select date"
                    className={cn(errors.submissionDate && "border-red-500")}
                  />
                </div>
                {errors.submissionDate && <p className="text-red-500 text-sm mt-1">{errors.submissionDate}</p>}
              </div>
              
              <div>
                <Label htmlFor="amount" className="font-medium">Award Amount*</Label>
                <Input
                  id="amount"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  placeholder="e.g., 250000"
                  className={cn(errors.amount && "border-red-500")}
                />
                {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount}</p>}
              </div>
            </div>
          </div>
          
          {/* Outcome Selection */}
          <div>
            <Label className="font-medium">Outcome*</Label>
            <RadioGroup 
              value={formData.outcome} 
              onValueChange={handleOutcomeChange}
              className="flex gap-4 mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="win" id="win" />
                <Label htmlFor="win" className="flex items-center cursor-pointer">
                  <Trophy className="w-4 h-4 mr-1 text-green-600" />
                  Win
                </Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="loss" id="loss" />
                <Label htmlFor="loss" className="flex items-center cursor-pointer">
                  <XCircle className="w-4 h-4 mr-1 text-red-600" />
                  Loss
                </Label>
              </div>
            </RadioGroup>
          </div>
          
          {/* Feedback Information */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="agencyFeedback" className="font-medium">Agency Feedback (optional)</Label>
              <Textarea
                id="agencyFeedback"
                name="agencyFeedback"
                value={formData.agencyFeedback}
                onChange={handleInputChange}
                placeholder="Enter any feedback received from the agency"
                className="min-h-24"
              />
            </div>
            
            <div>
              <Label htmlFor="selfEvaluation" className="font-medium">Self-Evaluation (optional)</Label>
              <Textarea
                id="selfEvaluation"
                name="selfEvaluation"
                value={formData.selfEvaluation}
                onChange={handleInputChange}
                placeholder="Enter your own thoughts on the bid performance"
                className="min-h-24"
              />
            </div>
          </div>
          
          {/* Reasons for Loss (only show if "Loss" is selected) */}
          {formData.outcome === 'loss' && (
            <div>
              <Label className="font-medium">Reasons for Loss</Label>
              {errors.reasonsForLoss && <p className="text-red-500 text-sm mt-1">{errors.reasonsForLoss}</p>}
              <div className="flex flex-wrap gap-2 mt-2">
                {lossReasons.map(reason => (
                  <Badge
                    key={reason.id}
                    className={cn(
                      "cursor-pointer select-none",
                      formData.reasonsForLoss.includes(reason.id)
                        ? "bg-[#004aad] hover:bg-[#003d94]"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    )}
                    onClick={() => toggleLossReason(reason.id)}
                  >
                    {reason.label}
                    {formData.reasonsForLoss.includes(reason.id) && (
                      <X className="ml-1 h-3 w-3" />
                    )}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          
          {/* Debriefing Notes */}
          <div>
            <Label className="font-medium">Add debriefing notes</Label>
            <p className="text-sm text-gray-600 mt-1 mb-2">
              Copy and paste your debriefing notes in the space provided below.
            </p>
            <Textarea
              name="debriefingNotes"
              value={formData.debriefingNotes}
              onChange={handleInputChange}
              placeholder="Copy and paste your debriefing notes here..."
              className="min-h-32 resize-vertical"
            />
          </div>
          
          <DialogFooter className="pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              className="bg-[#004aad] hover:bg-[#003b8a] text-white"
            >
              Submit
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddOutcomeModal;
