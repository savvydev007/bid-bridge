
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { BasicInfoSection } from './BasicInfoSection';
import { OutcomeSelector } from './OutcomeSelector';
import { FeedbackSection } from './FeedbackSection';
import { LossReasonSelector } from './LossReasonSelector';
import { DocumentUploader } from './DocumentUploader';
import { useOutcomeForm } from './useOutcomeForm';
import { AddOutcomeModalProps } from './types';

const AddOutcomeModal: React.FC<AddOutcomeModalProps> = ({
  open,
  onOpenChange,
  onSubmit,
  editingOutcome
}) => {
  const {
    formData,
    errors,
    handleInputChange,
    handleOutcomeChange,
    handleDateChange,
    toggleLossReason,
    handleSubmit
  } = useOutcomeForm(onSubmit, onOpenChange, editingOutcome);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-[#004aad]">
            {editingOutcome ? 'Edit Outcome or Feedback' : 'Add Outcome or Feedback'}
          </DialogTitle>
          <DialogDescription>
            Enter the details about your bid outcome and any feedback received.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 py-2">
          {/* Basic Information */}
          <BasicInfoSection
            title={formData.title}
            agency={formData.agency}
            submissionDate={formData.submissionDate}
            amount={formData.amount}
            errors={errors}
            handleInputChange={handleInputChange}
            handleDateChange={handleDateChange}
          />
          
          {/* Outcome Selection */}
          <OutcomeSelector
            outcome={formData.outcome}
            handleOutcomeChange={handleOutcomeChange}
          />
          
          {/* Feedback Information */}
          <FeedbackSection
            agencyFeedback={formData.agencyFeedback}
            selfEvaluation={formData.selfEvaluation}
            handleInputChange={handleInputChange}
          />
          
          {/* Reasons for Loss (only show if "Loss" is selected) */}
          {formData.outcome === 'loss' && (
            <LossReasonSelector
              reasonsForLoss={formData.reasonsForLoss}
              toggleLossReason={toggleLossReason}
              error={errors.reasonsForLoss}
            />
          )}
          
          {/* Debriefing Notes */}
          <DocumentUploader
            value={formData.debriefingNotes || ''}
            onChange={(value) => handleInputChange({ target: { name: 'debriefingNotes', value } } as any)}
          />
          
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
              {editingOutcome ? 'Update' : 'Submit'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddOutcomeModal;
