
import React, { useEffect } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useForm } from 'react-hook-form';
import { TrophyIcon, XCircleIcon } from 'lucide-react';
import { format } from 'date-fns';
import { EditingOutcome } from '../hooks/usePatternSightData';

interface AddOutcomeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: any) => void;
  editingOutcome: EditingOutcome | null;
}

const AddOutcomeModal: React.FC<AddOutcomeModalProps> = ({
  open,
  onOpenChange,
  onSubmit,
  editingOutcome
}) => {
  const form = useForm({
    defaultValues: {
      title: '',
      agency: '',
      status: 'win',
      amount: '',
      date: format(new Date(), 'yyyy-MM-dd'),
      agencyFeedback: '',
      selfEvaluation: '',
      reasonLost: '',
    }
  });

  // Update form when editing an outcome
  useEffect(() => {
    if (editingOutcome) {
      form.reset({
        title: editingOutcome.title,
        agency: editingOutcome.agency,
        status: editingOutcome.status,
        amount: String(editingOutcome.amount),
        date: editingOutcome.date,
        agencyFeedback: editingOutcome.feedback?.agencyFeedback || '',
        selfEvaluation: editingOutcome.feedback?.selfEvaluation || '',
        reasonLost: editingOutcome.feedback?.reasonLost || '',
      });
    } else {
      form.reset({
        title: '',
        agency: '',
        status: 'win',
        amount: '',
        date: format(new Date(), 'yyyy-MM-dd'),
        agencyFeedback: '',
        selfEvaluation: '',
        reasonLost: '',
      });
    }
  }, [editingOutcome, form]);

  const submitHandler = (data: any) => {
    onSubmit(data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {editingOutcome ? 'Edit Bid Outcome' : 'Add New Bid Outcome'}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(submitHandler)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bid Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter bid title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="agency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Agency/Client</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter agency or client name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Bid Outcome</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      value={field.value}
                      className="flex flex-wrap gap-6"
                    >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="win" id="win" />
                        </FormControl>
                        <FormLabel htmlFor="win" className="flex items-center cursor-pointer">
                          <TrophyIcon className="mr-2 h-4 w-4 text-[#004aad]" />
                          Win
                        </FormLabel>
                      </FormItem>
                      
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="loss" id="loss" />
                        </FormControl>
                        <FormLabel htmlFor="loss" className="flex items-center cursor-pointer">
                          <XCircleIcon className="mr-2 h-4 w-4 text-[#8B5CF6]" />
                          Loss
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contract Value ($)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        placeholder="Enter dollar amount" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date</FormLabel>
                    <FormControl>
                      <Input 
                        type="date" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="agencyFeedback"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Agency Feedback (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="What feedback did you receive from the agency?"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="selfEvaluation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Self-Evaluation (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="What did your team learn from this bid experience?"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {form.watch('status') === 'loss' && (
              <FormField
                control={form.control}
                name="reasonLost"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Reason(s) Lost (Optional)</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="e.g. Pricing, Experience, Timeline"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage className="text-xs">
                      Separate multiple reasons with commas (e.g. "Pricing, Experience")
                    </FormMessage>
                  </FormItem>
                )}
              />
            )}

            <DialogFooter>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => onOpenChange(false)}
                className="mr-2"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-[#004aad] text-white border border-black hover:bg-[#007bff]"
              >
                {editingOutcome ? 'Update Outcome' : 'Add Outcome'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default AddOutcomeModal;
