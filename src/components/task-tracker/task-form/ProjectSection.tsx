
import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useProjectsQuery } from '@/hooks/use-projects-query';
import { Loader2 } from 'lucide-react';

interface ProjectSectionProps {
  formData: {
    project_id?: string;
  };
  handleChange: (name: string, value: string) => void;
}

const ProjectSection: React.FC<ProjectSectionProps> = ({ formData, handleChange }) => {
  const { projects, isLoading } = useProjectsQuery();

  const handleProjectChange = (value: string) => {
    // Ensure we pass either a valid project ID string or empty string for no project
    const projectId = value === 'no-project' ? '' : value;
    // console.log('ProjectSection - Selected project ID:', projectId);
    handleChange('project_id', projectId);
  };

  // Get the current value, ensuring it's a string
  const currentValue = typeof formData.project_id === 'string' ? formData.project_id : '';
  const selectValue = currentValue || 'no-project';

  // console.log('ProjectSection - Current formData.project_id:', formData.project_id);
  // console.log('ProjectSection - Select value:', selectValue);

  return (
    <div className="space-y-2">
      <Label htmlFor="project">Project (Optional)</Label>
      {isLoading ? (
        <div className="flex items-center justify-center py-2 border rounded-md">
          <Loader2 className="h-4 w-4 animate-spin mr-2" />
          <span className="text-sm">Loading projects...</span>
        </div>
      ) : (
        <Select 
          value={selectValue} 
          onValueChange={handleProjectChange}
        >
          <SelectTrigger id="project">
            <SelectValue placeholder="Select a project (optional)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="no-project">No project</SelectItem>
            {projects?.map(project => (
              <SelectItem key={project.id} value={project.id}>
                {project.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  );
};

export default ProjectSection;
