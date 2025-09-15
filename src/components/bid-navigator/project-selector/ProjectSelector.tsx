import React, { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Trash2
} from "lucide-react";
import { BidProject } from '@/contexts/bid-navigator';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { toast } from 'sonner';
import { useMediaQuery } from '@/hooks/use-media-query';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { truncateText } from '@/lib/utils';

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
  const { 
    removeProject, 
  } = useBidNavigator();
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  // State for confirmation dialog
  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false);
  const [projectToRemove, setProjectToRemove] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Group projects by active, archived and removed
  const activeProjects = projects.filter(p => p.status == 'active');

  // Format options for the select component
  const activeProjectOptions = activeProjects.map(project => ({
    value: project.id,
    label: project.title,
    subLabel: project.agency || 'No agency specified',
    status: project.status
  }));

  // Handle project selection
  const handleProjectChange = (value: string) => {
    onSelectProject(value || null);
  };

  // Handle opening remove confirmation dialog
  const handleRemoveProjectClick = (e: React.MouseEvent, projectId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen(false); // Close the dropdown
    setProjectToRemove(projectId);
    setIsRemoveDialogOpen(true);
  };

  // Handle confirming project removal
  const handleConfirmRemove = async () => {
    if (projectToRemove) {
      try {
        const success = await removeProject(projectToRemove);
        
        if (success) {
          toast.success('Project removed successfully');
          
          // If the removed project was selected, select the first available project
          if (selectedProjectId === projectToRemove) {
            const firstAvailableProject = activeProjectOptions.find(p => p.value !== projectToRemove);
            onSelectProject(firstAvailableProject?.value || null);
          }
        } else {
          toast.error('Failed to remove project');
        }
      } catch (error) {
        console.error('Error removing project:', error);
        toast.error('Failed to remove project');
      }
    }
    setIsRemoveDialogOpen(false);
    setProjectToRemove(null);
  };

  // Find the selected project title for display
  const selectedProject = selectedProjectId 
    ? activeProjectOptions.find(p => p.value === selectedProjectId)
    : null;

  return (
    <div className="w-full">
      <label className="text-sm font-medium text-gray-600 mb-1 block">
        Select Project
      </label>
      <Select
        value={selectedProjectId || ""}
        onValueChange={handleProjectChange}
        open={isOpen}
        onOpenChange={setIsOpen}
      >
        <SelectTrigger
          className={`w-full ${isMobile ? '' : 'max-w-[250px]'} bg-white border-[#007bff]/20 focus:border-[#007bff] focus:ring-[#007bff]/30`}
        >
          <SelectValue placeholder="Select a project">
            {selectedProject?.label || "Select a project"}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="bg-white">
          {projects.length === 0 ? (
            <SelectItem value="no-projects" disabled>No projects available</SelectItem>
          ) : (
            <>
              <SelectGroup>
                <SelectLabel>Active Projects</SelectLabel>
                {activeProjectOptions.length === 0 ? (
                  <SelectItem value="no-active-projects" disabled>No active projects</SelectItem>
                ) : (
                  activeProjectOptions.map(option => (
                    <div key={option.value} className="relative">
                      <SelectItem
                        value={option.value}
                        className="!p-0 !w-full"
                      >
                        <div className="relative w-full px-3 py-2">
                          <div className="truncate pl-4 pr-7">
                            <div className="font-medium truncate">{option.label}</div>
                            {option.subLabel && (
                              <div className="text-xs text-gray-500 truncate">{option.subLabel}</div>
                            )}
                            <div className="text-xs text-gray-500">
                              {option.status === 'finalized' ? 'Finalized' : 'Active'}
                            </div>
                          </div>
                        </div>
                      </SelectItem>
                      <button
                        type="button"
                        onClick={(e) => handleRemoveProjectClick(e, option.value)}
                        className="absolute top-1/2 right-2 -translate-y-1/2 p-1 rounded-full hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-300 z-10"
                        aria-label={`Remove project ${option.label}`}
                        title="Remove project"
                      >
                        <Trash2 className="h-4 w-4 text-red-400 hover:text-red-500" />
                      </button>
                    </div>
                  ))
                )}
              </SelectGroup>
            </>
          )}
        </SelectContent>
      </Select>

      {/* Confirmation Dialog for Project Removal */}
      <AlertDialog open={isRemoveDialogOpen} onOpenChange={setIsRemoveDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove Project</AlertDialogTitle>
            <AlertDialogDescription>
              Do you really want to remove this project? It will be moved to the removed projects section.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmRemove} className="bg-red-600 text-white hover:bg-red-700">
              Yes, Remove Project
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ProjectSelector;
