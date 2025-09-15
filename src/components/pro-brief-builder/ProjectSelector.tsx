import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BidProject } from '@/contexts/bid-navigator/types';
import { Badge } from '@/components/ui/badge';
interface ProjectSelectorProps {
  projects: BidProject[];
  selectedProjectId: string | null;
  onSelectProject: (projectId: string | null) => void;
}
const ProjectSelector: React.FC<ProjectSelectorProps> = ({
  projects,
  selectedProjectId,
  onSelectProject
}) => {
  const activeProjects = projects.filter(p => p.status === 'active');
  const selectedProject = selectedProjectId ? activeProjects.find(p => p.id === selectedProjectId) : null;
  return <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Select Bid Project
        </label>
        <Select value={selectedProjectId || ""} onValueChange={value => onSelectProject(value || null)}>
          <SelectTrigger className="w-full bg-white border-[#007bff]/20 focus:border-[#007bff] focus:ring-[#007bff]/30">
            <SelectValue placeholder="Choose a bid project to extract proposal requirements">
              {selectedProject ? <div className="flex items-center gap-2">
                  <span className="font-medium">{selectedProject.title}</span>
                  <Badge variant="outline" className="text-xs">
                    {selectedProject.agency || 'No agency'}
                  </Badge>
                </div> : "Choose a bid project to extract proposal requirements"}
            </SelectValue>
          </SelectTrigger>
          <SelectContent className="bg-white">
            {activeProjects.length === 0 ? <SelectItem value="no-projects" disabled>
                No active projects available
              </SelectItem> : activeProjects.map(project => <SelectItem key={project.id} value={project.id}>
                  <div className="flex flex-col items-start">
                    <span className="font-medium">{project.title}</span>
                    <span className="text-xs text-gray-500">
                      {project.agency || 'No agency specified'}
                    </span>
                  </div>
                </SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {selectedProject && <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-medium text-[#004aad] mb-2">Selected Project Details</h3>
          <div className="space-y-1 text-sm">
            <div><span className="font-medium">Title:</span> {selectedProject.title}</div>
            
            <div><span className="font-medium">Status:</span> 
              <Badge variant="secondary" className="ml-2">
                {selectedProject.status}
              </Badge>
            </div>
          </div>
        </div>}
    </div>;
};
export default ProjectSelector;