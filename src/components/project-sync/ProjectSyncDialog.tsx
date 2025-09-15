
import React, { useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { projectSyncSchema, ProjectSyncFormValues } from '@/types/project-sync';
import ProjectSyncForm from './ProjectSyncForm';
import { useProjectSyncDB } from '@/hooks/use-project-sync-db';
import { toast } from 'sonner';

interface ProjectSyncDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  projectId?: string | null;
}

const ProjectSyncDialog: React.FC<ProjectSyncDialogProps> = ({ 
  open, 
  onOpenChange,
  onSuccess,
  projectId 
}) => {
  const { projects, createProject, updateProject, isCreating, isUpdating } = useProjectSyncDB();
  
  const form = useForm<ProjectSyncFormValues>({
    resolver: zodResolver(projectSyncSchema),
    defaultValues: {
      project_name: "",
      solicitation_id: "",
      issuing_agency: "",
      bid_type: "RFP",
      estimated_value: "",
      awarded_amount: "",
      funding_source: "",
      client_contact_name: "",
      client_contact_email: "",
      client_contact_phone: "",
      submission_address_portal: "",
      bid_status: "Not Started",
      tags: [],
      notes: "",
      assigned_team_members: [],
      project_lead: "",
      subcontractors: ""
    }
  });

  // Load project data if editing
  useEffect(() => {
    if (projectId && projects.length > 0) {
      const project = projects.find(p => p.id === projectId);
      if (project) {
        form.reset({
          project_name: project.project_name || "",
          solicitation_id: project.solicitation_id || "",
          issuing_agency: project.issuing_agency || "",
          bid_type: project.bid_type || "RFP",
          submission_deadline: project.submission_deadline,
          award_date: project.award_date,
          contract_start_date: project.contract_start_date,
          contract_end_date: project.contract_end_date,
          pre_bid_conference_date: project.pre_bid_conference_date,
          estimated_value: project.estimated_value || "",
          awarded_amount: project.awarded_amount || "",
          funding_source: project.funding_source || "",
          client_contact_name: project.client_contact_name || "",
          client_contact_email: project.client_contact_email || "",
          client_contact_phone: project.client_contact_phone || "",
          submission_address_portal: project.submission_address_portal || "",
          bid_status: project.bid_status || "Not Started",
          tags: project.tags || [],
          notes: project.notes || "",
          assigned_team_members: project.assigned_team_members || [],
          project_lead: project.project_lead || "",
          subcontractors: project.subcontractors || "",
          outcome: project.outcome,
          agency_feedback: project.agency_feedback || "",
          self_evaluation: project.self_evaluation || ""
        });
      }
    } else if (!projectId) {
      // Reset form for new project
      form.reset({
        project_name: "",
        solicitation_id: "",
        issuing_agency: "",
        bid_type: "RFP",
        estimated_value: "",
        awarded_amount: "",
        funding_source: "",
        client_contact_name: "",
        client_contact_email: "",
        client_contact_phone: "",
        submission_address_portal: "",
        bid_status: "Not Started",
        tags: [],
        notes: "",
        assigned_team_members: [],
        project_lead: "",
        subcontractors: ""
      });
    }
  }, [projectId, projects, form]);

  const onSubmit = async (values: ProjectSyncFormValues) => {
    try {
      if (projectId) {
        // Include assigned_team_members in the update
        await updateProject({ id: projectId, ...values });
        toast.success("Project updated successfully!");
      } else {
        await createProject(values);
        toast.success("Project created successfully!");
      }

      onOpenChange(false);
      form.reset();
      onSuccess();
    } catch (error) {
      console.error('Error saving project:', error);
      toast.error(projectId ? "Could not update project" : "Could not create project");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-[#004aad]">
            {projectId ? 'Edit Project' : 'Create New Project'}
          </DialogTitle>
        </DialogHeader>
        
        <ProjectSyncForm 
          form={form} 
          onSubmit={onSubmit} 
          onCancel={() => onOpenChange(false)}
          isSubmitting={isCreating || isUpdating}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ProjectSyncDialog;
