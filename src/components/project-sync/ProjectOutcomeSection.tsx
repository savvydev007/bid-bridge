
import React from 'react';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { UseFormReturn } from 'react-hook-form';
import { ProjectSyncFormValues, OUTCOME_OPTIONS } from '@/types/project-sync';
import { Trophy, XCircle, Clock, Ban, HelpCircle } from 'lucide-react';

interface ProjectOutcomeSectionProps {
  form: UseFormReturn<ProjectSyncFormValues>;
}

const getOutcomeIcon = (outcome: string) => {
  switch (outcome) {
    case 'win':
      return <Trophy className="h-4 w-4 text-green-600" />;
    case 'loss':
      return <XCircle className="h-4 w-4 text-red-600" />;
    case 'in-review':
      return <Clock className="h-4 w-4 text-blue-600" />;
    case 'cancelled':
      return <Ban className="h-4 w-4 text-gray-600" />;
    case 'never-responded':
      return <HelpCircle className="h-4 w-4 text-orange-600" />;
    default:
      return null;
  }
};

const ProjectOutcomeSection: React.FC<ProjectOutcomeSectionProps> = ({ form }) => {
  const selectedOutcome = form.watch('outcome');
  
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-[#004aad]">Outcome Tracking (Optional)</h3>
      
      {/* Outcome */}
      <FormField
        control={form.control}
        name="outcome"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Project Outcome</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select outcome (optional)" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {OUTCOME_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      {getOutcomeIcon(option.value)}
                      {option.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Agency Feedback */}
      <FormField
        control={form.control}
        name="agency_feedback"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Agency Feedback</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="What feedback did the agency provide? (optional)" 
                className="min-h-[100px]" 
                {...field} 
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Self Evaluation */}
      <FormField
        control={form.control}
        name="self_evaluation"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Self Evaluation</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="What went well? What could be improved? (optional)" 
                className="min-h-[100px]" 
                {...field} 
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Debriefing Notes */}
      <FormField
        control={form.control}
        name="debriefing_notes"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Debriefing Notes</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="Add any additional debriefing notes, lessons learned, or follow-up actions (optional)" 
                className="min-h-[100px]" 
                {...field} 
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};

export default ProjectOutcomeSection;
