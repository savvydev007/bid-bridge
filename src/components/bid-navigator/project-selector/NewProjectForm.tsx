
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { LoaderCircle } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface NewProjectFormProps {
  onSuccess: (projectId: string) => void;
}

const NewProjectForm: React.FC<NewProjectFormProps> = ({ onSuccess }) => {
  const [title, setTitle] = useState('');
  const [agency, setAgency] = useState('');
  const [rfpNumber, setRfpNumber] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast.error('Project title is required');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error('Authentication required');
        setIsSubmitting(false);
        return;
      }
      
      const { data, error } = await supabase
        .from('bid_projects')
        .insert({
          user_id: user.id,
          title: title.trim(),
          agency: agency.trim() || null,
          rfp_number: rfpNumber.trim() || null,
          description: description.trim() || null,
          status: 'active'
        })
        .select('id')
        .single();
      
      if (error) throw error;
      
      toast.success('Project created successfully!');
      onSuccess(data.id);
    } catch (error) {
      console.error('Error creating project:', error);
      toast.error('Failed to create project');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 pt-4">
      <div className="space-y-2">
        <Label htmlFor="title">Project Title *</Label>
        <Input
          id="title"
          placeholder="Enter project title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="agency">Agency</Label>
        <Input
          id="agency"
          placeholder="Enter agency name"
          value={agency}
          onChange={(e) => setAgency(e.target.value)}
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="rfpNumber">RFP Number</Label>
        <Input
          id="rfpNumber"
          placeholder="Enter RFP number"
          value={rfpNumber}
          onChange={(e) => setRfpNumber(e.target.value)}
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          placeholder="Enter project description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </div>
      
      <div className="flex justify-end pt-2">
        <Button type="submit" disabled={isSubmitting} className="bg-[#007bff] hover:bg-[#0056b3]">
          {isSubmitting ? (
            <><LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> Creating...</>
          ) : (
            'Create Project'
          )}
        </Button>
      </div>
    </form>
  );
};

export default NewProjectForm;
