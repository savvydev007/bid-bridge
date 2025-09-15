
import React, { useState } from 'react';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { DatePicker } from '@/components/ui/date-picker';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { UseFormReturn } from 'react-hook-form';
import { projectSchema, TeamMemberFormValues } from './schema';
import { z } from 'zod';
import { Plus, Trash, ChevronDown, ChevronUp, Users, Loader2 } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import TeamMemberEntry from './TeamMemberEntry';

export type ProjectFormValues = z.infer<typeof projectSchema>;

interface ProjectFormProps {
  form: UseFormReturn<ProjectFormValues>;
  onSubmit: (values: ProjectFormValues) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ form, onSubmit, onCancel, isSubmitting = false }) => {
  const [teamMembersOpen, setTeamMembersOpen] = useState(false);
  
  // Get the team members array from form
  const teamMembers = form.watch('teamMembers') || [];
  
  // Add a new team member to the form
  const addTeamMember = () => {
    const currentTeamMembers = form.getValues('teamMembers') || [];
    form.setValue('teamMembers', [
      ...currentTeamMembers,
      { 
        id: `new-${Date.now()}`, 
        name: '', 
        title: '', 
        email: '', 
        phone: '',
        department: '',
        role: '',
        bio: ''
      }
    ]);
    
    // Open the team members section if it's not already open
    if (!teamMembersOpen) {
      setTeamMembersOpen(true);
    }
  };

  // Remove a team member by index
  const removeTeamMember = (index: number) => {
    const currentTeamMembers = form.getValues('teamMembers') || [];
    const updatedMembers = currentTeamMembers.filter((_, i) => i !== index);
    form.setValue('teamMembers', updatedMembers);
  };

  // Update a team member's details
  const updateTeamMember = (index: number, field: keyof TeamMemberFormValues, value: string) => {
    const fieldPath = `teamMembers.${index}.${field}` as const;
    form.setValue(fieldPath, value);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Project Name */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>Project Name *</FormLabel>
                <FormControl>
                  <Input placeholder="Enter project name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          {/* Title */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="Position title" {...field} />
                </FormControl>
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
                  <Input placeholder="Project location" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          {/* Start Date */}
          <FormField
            control={form.control}
            name="start_date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Start Date</FormLabel>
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
          
          {/* End Date */}
          <FormField
            control={form.control}
            name="end_date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>End Date</FormLabel>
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
        
        {/* Roles */}
        <FormField
          control={form.control}
          name="roles"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Roles</FormLabel>
              <FormControl>
                <Input placeholder="Project roles" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {/* Duties & Tasks */}
        <FormField
          control={form.control}
          name="duties"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Duties & Tasks</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Describe duties and tasks" 
                  className="min-h-[100px]" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {/* Notes */}
        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Notes</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Additional notes" 
                  className="min-h-[80px]" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {/* Team Members Section */}
        <div className="mt-6 border rounded-lg">
          <Collapsible 
            open={teamMembersOpen} 
            onOpenChange={setTeamMembersOpen}
            className="w-full"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-t-lg border-b">
              <div className="flex items-center">
                <Users className="w-5 h-5 text-[#004aad] mr-2" />
                <h3 className="text-lg font-medium text-[#004aad]">
                  Team Members {teamMembers.length > 0 && `(${teamMembers.length})`}
                </h3>
              </div>
              <div className="flex items-center space-x-2">
                <Button 
                  type="button" 
                  onClick={addTeamMember} 
                  size="sm"
                  className="bg-[#007bff] hover:bg-[#0056b3] text-white"
                  disabled={isSubmitting}
                >
                  <Plus className="w-4 h-4 mr-1" /> Add Team Member
                </Button>
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm">
                    {teamMembersOpen ? (
                      <ChevronUp className="h-4 w-4 text-gray-500" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-gray-500" />
                    )}
                  </Button>
                </CollapsibleTrigger>
              </div>
            </div>
            
            <CollapsibleContent>
              <div className="p-4 space-y-4">
                {teamMembers.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No team members added yet.</p>
                ) : (
                  teamMembers.map((member, index) => (
                    <TeamMemberEntry
                      key={member.id || index}
                      member={member}
                      index={index}
                      onUpdate={updateTeamMember}
                      onRemove={removeTeamMember}
                    />
                  ))
                )}
                
                {teamMembers.length > 0 && (
                  <div className="flex justify-center pt-2">
                    <Button 
                      type="button" 
                      onClick={addTeamMember} 
                      variant="outline"
                      className="border-[#007bff] text-[#007bff] hover:bg-[#007bff]/10"
                      disabled={isSubmitting}
                    >
                      <Plus className="w-4 h-4 mr-1" /> Add Another Team Member
                    </Button>
                  </div>
                )}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
        
        <div className="flex justify-end gap-4 mt-6">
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
            disabled={isSubmitting}
          >
            {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Save Project
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default ProjectForm;
