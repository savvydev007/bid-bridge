
import React, { useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { projectSchema } from './schema';
import { z } from 'zod';
import ProjectForm from './ProjectForm';
import { useProjectsDB } from '@/hooks/use-projects-db';
import { toast } from 'sonner';

export type ProjectFormValues = z.infer<typeof projectSchema>;

interface ProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  projectId?: string | null;
}

const ProjectDialog: React.FC<ProjectDialogProps> = ({ 
  open, 
  onOpenChange,
  onSuccess,
  projectId 
}) => {
  const { projects, createProject, updateProject, isCreating, isUpdating } = useProjectsDB();
  
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: "",
      location: "",
      title: "",
      roles: "",
      duties: "",
      notes: "",
      teamMembers: []
    }
  });

  // Load project data if editing
  useEffect(() => {
    if (projectId && projects.length > 0) {
      const project = projects.find(p => p.id === projectId);
      if (project) {
        form.reset({
          name: project.name || "",
          location: project.location || "",
          title: project.title || "",
          roles: project.roles || "",
          duties: project.duties || "",
          notes: project.notes || "",
          start_date: project.start_date,
          end_date: project.end_date,
          teamMembers: [] // TODO: Load team member assignments
        });
      }
    } else if (!projectId) {
      // Reset form for new project
      form.reset({
        name: "",
        location: "",
        title: "",
        roles: "",
        duties: "",
        notes: "",
        teamMembers: []
      });
    }
  }, [projectId, projects, form]);

  const onSubmit = async (values: ProjectFormValues) => {
    try {
      const projectData = {
        name: values.name,
        description: "", // Could add description field to form
        status: 'Not Started' as const,
        location: values.location,
        title: values.title,
        roles: values.roles,
        duties: values.duties,
        notes: values.notes,
        start_date: values.start_date,
        end_date: values.end_date,
      };

      if (projectId) {
        await updateProject({ id: projectId, ...projectData });
        toast.success("Project updated successfully!");
      } else {
        await createProject(projectData);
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
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-[#004aad]">
            {projectId ? 'Edit Project' : 'Create New Project'}
          </DialogTitle>
        </DialogHeader>
        
        <ProjectForm 
          form={form} 
          onSubmit={onSubmit} 
          onCancel={() => onOpenChange(false)}
          isSubmitting={isCreating || isUpdating}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDialog;
