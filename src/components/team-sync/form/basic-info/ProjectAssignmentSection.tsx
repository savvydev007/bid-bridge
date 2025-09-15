
import React from 'react';
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { UseFormReturn } from 'react-hook-form';
import { TeamMemberFormValues } from '@/types/team-sync';
import { useProjectsDB } from '@/hooks/use-projects-db';
import { Plus, X, ExternalLink } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useNavigate } from 'react-router-dom';

interface ProjectAssignmentSectionProps {
  form: UseFormReturn<TeamMemberFormValues>;
}

const ProjectAssignmentSection: React.FC<ProjectAssignmentSectionProps> = ({ form }) => {
  const { projects, isLoadingProjects } = useProjectsDB();
  const navigate = useNavigate();
  
  const assignedProjects = form.watch('assigned_projects') || [];

  const addProject = () => {
    const currentProjects = form.getValues('assigned_projects') || [];
    form.setValue('assigned_projects', [...currentProjects, '']);
  };

  const removeProject = (index: number) => {
    const currentProjects = form.getValues('assigned_projects') || [];
    const updatedProjects = currentProjects.filter((_, i) => i !== index);
    form.setValue('assigned_projects', updatedProjects);
  };

  const updateProject = (index: number, projectId: string) => {
    const currentProjects = form.getValues('assigned_projects') || [];
    const updatedProjects = [...currentProjects];
    updatedProjects[index] = projectId;
    form.setValue('assigned_projects', updatedProjects);
  };

  const handleProjectNameClick = (projectId: string) => {
    // Navigate to project sync page with the specific project selected
    navigate('/project-sync', { state: { selectedProjectId: projectId } });
  };

  if (isLoadingProjects) {
    return (
      <Card>
        <CardContent className="p-4">
          <div className="text-center text-gray-500">Loading projects...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#004aad]">Project Assignments</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addProject}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Assign Project
          </Button>
        </div>

        {assignedProjects.length === 0 ? (
          <div className="text-center py-6 text-gray-500">
            <p>No projects assigned yet.</p>
            <p className="text-sm">Click "Assign Project" to add project assignments.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {assignedProjects.map((projectId, index) => {
              const project = projects.find(p => p.id === projectId);
              return (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <Select
                      value={projectId}
                      onValueChange={(value) => updateProject(index, value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a project" />
                      </SelectTrigger>
                      <SelectContent>
                        {projects.map((project) => (
                          <SelectItem key={project.id} value={project.id}>
                            {project.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {project && (
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleProjectNameClick(project.id)}
                          className="text-sm text-[#007bff] hover:text-[#0056b3] hover:underline flex items-center gap-1"
                        >
                          View "{project.name}" in Project Sync
                          <ExternalLink className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeProject(index)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              );
            })}
          </div>
        )}

        <FormDescription>
          Assign this team member to specific projects from Project Sync they will be working on.
        </FormDescription>
      </CardContent>
    </Card>
  );
};

export default ProjectAssignmentSection;
