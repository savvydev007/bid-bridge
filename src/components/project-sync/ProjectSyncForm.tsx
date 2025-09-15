
import React, { useState } from 'react';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DatePicker } from '@/components/ui/date-picker';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { UseFormReturn } from 'react-hook-form';
import { ProjectSyncFormValues, BID_TYPES, BID_STATUS_OPTIONS, FUNDING_SOURCES, PROJECT_TAGS } from '@/types/project-sync';
import { useFormValidation } from './validation/useFormValidation';
import ValidatedInput from './components/ValidatedInput';
import ValidatedTextarea from './components/ValidatedTextarea';
import ProjectOutcomeSection from './ProjectOutcomeSection';
import { useTeamMembersDB } from '@/hooks/use-team-members-db';
import { formatCurrency } from '@/utils/currency';
import { X } from 'lucide-react';

interface ProjectSyncFormProps {
  form: UseFormReturn<ProjectSyncFormValues>;
  onSubmit: (values: ProjectSyncFormValues) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

const ProjectSyncForm: React.FC<ProjectSyncFormProps> = ({ 
  form, 
  onSubmit, 
  onCancel, 
  isSubmitting = false 
}) => {
  const { fieldErrors, validateField, validateAllFields } = useFormValidation(form);
  const { teamMembers } = useTeamMembersDB();
  const [selectedTags, setSelectedTags] = useState<string[]>(form.getValues('tags') || []);

  const handleTagToggle = (tag: string) => {
    const newTags = selectedTags.includes(tag) 
      ? selectedTags.filter(t => t !== tag)
      : [...selectedTags, tag];
    
    setSelectedTags(newTags);
    form.setValue('tags', newTags);
  };

  const handleCurrencyChange = (fieldName: 'estimated_value' | 'awarded_amount', value: string) => {
    const formattedValue = formatCurrency(value);
    form.setValue(fieldName, formattedValue);
  };

  const handleRemoveTeamMember = (memberIdToRemove: string) => {
    const currentMembers = form.getValues('assigned_team_members') || [];
    const updatedMembers = currentMembers.filter(id => id !== memberIdToRemove);
    form.setValue('assigned_team_members', updatedMembers);
  };

  const handleClearProjectLead = () => {
    form.setValue('project_lead', '');
  };

  const handleFormSubmit = async (values: ProjectSyncFormValues) => {
    if (validateAllFields()) {
      await onSubmit(values);
    }
  };

  const hasValidationErrors = Object.values(fieldErrors).some(error => error);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
        {hasValidationErrors && (
          <Alert variant="destructive">
            <AlertDescription>
              Please fix the errors below before submitting the form.
            </AlertDescription>
          </Alert>
        )}

        {/* Basic Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-[#004aad]">Basic Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Project Name */}
            <FormField
              control={form.control}
              name="project_name"
              render={({ field }) => (
                <FormItem className="md:col-span-2">
                  <FormLabel>Project Name *</FormLabel>
                  <ValidatedInput
                    value={field.value}
                    onChange={(value) => {
                      field.onChange(value);
                      validateField('project_name', value);
                    }}
                    onBlur={() => validateField('project_name', field.value)}
                    placeholder="Enter project name"
                    error={fieldErrors.project_name}
                    isValid={field.value && !fieldErrors.project_name}
                    maxLength={100}
                  />
                </FormItem>
              )}
            />
            
            {/* Solicitation ID */}
            <FormField
              control={form.control}
              name="solicitation_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Solicitation ID</FormLabel>
                  <ValidatedInput
                    value={field.value || ''}
                    onChange={(value) => {
                      field.onChange(value);
                      validateField('solicitation_id', value);
                    }}
                    onBlur={() => validateField('solicitation_id', field.value)}
                    placeholder="Enter solicitation ID"
                    error={fieldErrors.solicitation_id}
                    isValid={field.value && !fieldErrors.solicitation_id}
                  />
                </FormItem>
              )}
            />
            
            {/* Issuing Agency */}
            <FormField
              control={form.control}
              name="issuing_agency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Issuing Agency</FormLabel>
                  <ValidatedInput
                    value={field.value || ''}
                    onChange={(value) => {
                      field.onChange(value);
                      validateField('issuing_agency', value);
                    }}
                    onBlur={() => validateField('issuing_agency', field.value)}
                    placeholder="Enter issuing agency"
                    error={fieldErrors.issuing_agency}
                    isValid={field.value && !fieldErrors.issuing_agency}
                  />
                </FormItem>
              )}
            />
            
            {/* Bid Type */}
            <FormField
              control={form.control}
              name="bid_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bid Type *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select bid type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {BID_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {/* Project Status */}
            <FormField
              control={form.control}
              name="bid_status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Status *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {BID_STATUS_OPTIONS.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {/* Location */}
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter location" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-[#004aad]">Timeline</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="submission_deadline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Submission Deadline</FormLabel>
                  <FormControl>
                    <DatePicker
                      selected={field.value}
                      onSelect={field.onChange}
                      placeholder="Select deadline"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="pre_bid_conference_date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pre-Bid Conference Date</FormLabel>
                  <FormControl>
                    <DatePicker
                      selected={field.value}
                      onSelect={field.onChange}
                      placeholder="Select date"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="award_date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Award Date</FormLabel>
                  <FormControl>
                    <DatePicker
                      selected={field.value}
                      onSelect={field.onChange}
                      placeholder="Select award date"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="contract_start_date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contract Start Date</FormLabel>
                  <FormControl>
                    <DatePicker
                      selected={field.value}
                      onSelect={field.onChange}
                      placeholder="Select start date"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="contract_end_date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contract End Date</FormLabel>
                  <FormControl>
                    <DatePicker
                      selected={field.value}
                      onSelect={field.onChange}
                      placeholder="Select end date"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Financial Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-[#004aad]">Financial Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="estimated_value"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Estimated Value</FormLabel>
                  <ValidatedInput
                    value={field.value || ''}
                    onChange={(value) => {
                      handleCurrencyChange('estimated_value', value);
                      validateField('estimated_value', value);
                    }}
                    onBlur={() => validateField('estimated_value', field.value)}
                    placeholder="Enter estimated value"
                    error={fieldErrors.estimated_value}
                    isValid={field.value && !fieldErrors.estimated_value}
                  />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="awarded_amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Awarded Amount</FormLabel>
                  <ValidatedInput
                    value={field.value || ''}
                    onChange={(value) => {
                      handleCurrencyChange('awarded_amount', value);
                      validateField('awarded_amount', value);
                    }}
                    onBlur={() => validateField('awarded_amount', field.value)}
                    placeholder="Enter awarded amount"
                    error={fieldErrors.awarded_amount}
                    isValid={field.value && !fieldErrors.awarded_amount}
                  />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="funding_source"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Funding Source</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select funding source" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {FUNDING_SOURCES.map((source) => (
                        <SelectItem key={source} value={source}>
                          {source}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Contact Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-[#004aad]">Contact Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="client_contact_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Client Contact Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter contact name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="client_contact_email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Client Contact Email</FormLabel>
                  <ValidatedInput
                    value={field.value || ''}
                    onChange={(value) => {
                      field.onChange(value);
                      validateField('client_contact_email', value);
                    }}
                    onBlur={() => validateField('client_contact_email', field.value)}
                    placeholder="Enter email address"
                    error={fieldErrors.client_contact_email}
                    isValid={field.value && !fieldErrors.client_contact_email}
                    type="email"
                  />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="client_contact_phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Client Contact Phone</FormLabel>
                  <ValidatedInput
                    value={field.value || ''}
                    onChange={(value) => {
                      field.onChange(value);
                      validateField('client_contact_phone', value);
                    }}
                    onBlur={() => validateField('client_contact_phone', field.value)}
                    placeholder="Enter phone number"
                    error={fieldErrors.client_contact_phone}
                    isValid={field.value && !fieldErrors.client_contact_phone}
                    type="tel"
                  />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="submission_address_portal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Submission Address/Portal</FormLabel>
                  <ValidatedInput
                    value={field.value || ''}
                    onChange={(value) => {
                      field.onChange(value);
                      validateField('submission_address_portal', value);
                    }}
                    onBlur={() => validateField('submission_address_portal', field.value)}
                    placeholder="Enter submission portal URL"
                    error={fieldErrors.submission_address_portal}
                    isValid={field.value && !fieldErrors.submission_address_portal}
                  />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Team Assignment */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-[#004aad]">Team Assignment</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Project Lead */}
            <FormField
              control={form.control}
              name="project_lead"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Lead / PI</FormLabel>
                  <div className="relative">
                    <Select onValueChange={field.onChange} value={field.value || ''}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select project lead" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {teamMembers.map((member) => (
                          <SelectItem key={member.id} value={member.id}>
                            {member.full_name} - {member.role}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {field.value && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-8 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                        onClick={handleClearProjectLead}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {/* Assigned Team Members */}
            <FormField
              control={form.control}
              name="assigned_team_members"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Assigned Team Members</FormLabel>
                  <Select 
                    onValueChange={(value) => {
                      const currentMembers = field.value || [];
                      if (!currentMembers.includes(value)) {
                        field.onChange([...currentMembers, value]);
                      }
                    }}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select team members" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {teamMembers
                        .filter(member => !field.value?.includes(member.id))
                        .map((member) => (
                          <SelectItem key={member.id} value={member.id}>
                            {member.full_name} - {member.role}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                  
                  {field.value && field.value.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {field.value.map((memberId) => {
                        const member = teamMembers.find(m => m.id === memberId);
                        return member ? (
                          <Badge key={memberId} variant="secondary" className="flex items-center gap-1">
                            {member.full_name}
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-4 w-4 p-0 hover:bg-transparent"
                              onClick={() => handleRemoveTeamMember(memberId)}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="subcontractors"
              render={({ field }) => (
                <FormItem className="md:col-span-2">
                  <FormLabel>Subcontractors</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter subcontractor information" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Tags/Categories */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-[#004aad]">Tags / Categories</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {PROJECT_TAGS.map((tag) => (
              <div key={tag} className="flex items-center space-x-2">
                <Checkbox
                  id={tag}
                  checked={selectedTags.includes(tag)}
                  onCheckedChange={() => handleTagToggle(tag)}
                />
                <label htmlFor={tag} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {tag}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Notes</FormLabel>
              <ValidatedTextarea
                value={field.value || ''}
                onChange={(value) => {
                  field.onChange(value);
                  validateField('notes', value);
                }}
                onBlur={() => validateField('notes', field.value)}
                placeholder="Enter any additional notes or comments"
                error={fieldErrors.notes}
                isValid={field.value && !fieldErrors.notes}
                maxLength={1000}
                minHeight="120px"
              />
            </FormItem>
          )}
        />

        {/* Outcome Section */}
        <ProjectOutcomeSection form={form} />

        {/* Form Actions */}
        <div className="flex justify-end gap-4 pt-6 border-t">
          <Button 
            type="button" 
            variant="outline" 
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            className="bg-[#007bff] hover:bg-[#004aad] text-white"
            disabled={isSubmitting || hasValidationErrors}
          >
            {isSubmitting ? 'Saving...' : 'Save Project'}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default ProjectSyncForm;
