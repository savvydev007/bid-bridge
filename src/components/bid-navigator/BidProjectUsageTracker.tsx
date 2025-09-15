
import React, { useState } from 'react';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BidProject, SubscriptionLimits } from '@/contexts/bid-navigator/types';
import { Trash2, Plus, Check, FileText, Calendar, Info, AlertTriangle, Archive, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import ProjectSelector from './project-selector/ProjectSelector';
import { useIsMobile } from '@/hooks/use-mobile';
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

interface BidProjectUsageTrackerProps {
  subscriptionLimits: SubscriptionLimits | null;
  bidProjects: BidProject[];
  selectedProjectId: string | null;
  selectProject: (id: string | null) => void;
  deleteProject: (id: string) => Promise<boolean>;
  refreshProjects: () => void;
  removeProject?: (id: string) => Promise<boolean>;
  restoreProject?: (id: string) => Promise<boolean>;
}

const BidProjectUsageTracker: React.FC<BidProjectUsageTrackerProps> = ({
  subscriptionLimits,
  bidProjects,
  selectedProjectId,
  selectProject,
  deleteProject,
  refreshProjects,
  removeProject,
  restoreProject,
}) => {
  const [showProjectsDialog, setShowProjectsDialog] = useState(false);
  const [projectToRemove, setProjectToRemove] = useState<string | null>(null);
  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false);
  const isMobile = useIsMobile();
  
  const usagePercentage = subscriptionLimits
    ? Math.min(100, Math.round((subscriptionLimits.projectsUsed / subscriptionLimits.projectsLimit) * 100))
    : 0;
  
  // Filter projects by status
  const activeProjects = bidProjects.filter(p => p.status !== 'archived' && p.status !== 'removed');
  const archivedProjects = bidProjects.filter(p => p.status === 'archived');
  const removedProjects = bidProjects.filter(p => p.status === 'removed');
  
  const handleSelectProject = (projectId: string | null) => {
    selectProject(projectId);
    setShowProjectsDialog(false);
  };
  
  const handleDeleteProject = async (projectId: string) => {
    if (window.confirm('Are you sure you want to delete this project? This cannot be undone.')) {
      const success = await deleteProject(projectId);
      if (success) {
        toast.success('Project deleted successfully');
        refreshProjects();
      } else {
        toast.error('Failed to delete project');
      }
    }
  };

  // Handle opening remove confirmation dialog
  const handleRemoveProjectClick = (projectId: string) => {
    // console.log("clicked");
    setProjectToRemove(projectId);
    setIsRemoveDialogOpen(true);
  };

  // Handle confirming project removal
  const handleConfirmRemove = async () => {
    // console.log("confirm remove");

    if (projectToRemove && removeProject) {
      const success = await removeProject(projectToRemove);
      if (success) {
        toast.success('Project removed successfully');
        refreshProjects();
        // If removed project was selected, clear selection
        if (selectedProjectId === projectToRemove) {
          selectProject(null);
        }
      } else {
        toast.error('Failed to remove project');
      }
    }
    setIsRemoveDialogOpen(false);
    setProjectToRemove(null);
  };

  // Handle restoring a project
  const handleRestoreProject = async (projectId: string) => {
    if (restoreProject) {
      const success = await restoreProject(projectId);
      if (success) {
        toast.success('Project restored successfully');
        refreshProjects();
      } else {
        toast.error('Failed to restore project');
      }
    }
  };

  return (
    <div>
      <Card className="p-4 border border-gray-200 mb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1 space-y-1">
            <h3 className="text-lg font-medium text-[#004aad]">Bid Projects Log</h3>
            <p className="text-sm text-gray-500">Select a project to analyze or create a new one</p>
          </div>
          
          <div className="flex items-center gap-2">
            {isMobile ? (
              <Button 
                onClick={() => setShowProjectsDialog(true)}
                className="bg-[#004aad] hover:bg-[#003a8d] text-white"
              >
                View Projects
              </Button>
            ) : (
              <ProjectSelector
                projects={bidProjects}
                selectedProjectId={selectedProjectId}
                onSelectProject={handleSelectProject}
              />
            )}
          </div>
        </div>
        
        {subscriptionLimits && (
          <div className="mt-4">
            <div className="flex justify-between items-center mb-1 text-sm">
              <span className="text-gray-600">BID Projects Balance: {subscriptionLimits.projectsUsed} of {subscriptionLimits.projectsLimit}</span>
              <span className="text-[#004aad] font-medium">{usagePercentage}%</span>
            </div>
            <Progress value={usagePercentage} className="h-2" />
          </div>
        )}
      </Card>
      
      {/* Mobile dialog for project selection */}
      <Dialog open={showProjectsDialog} onOpenChange={setShowProjectsDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogTitle>Select a Bid Project</DialogTitle>
          <DialogDescription>
            Choose a project to analyze for Goal Action Plan generation.
          </DialogDescription>
          
          <div className="my-4 max-h-[60vh] overflow-y-auto">
            {bidProjects.length === 0 ? (
              <div className="text-center p-4 bg-gray-50 rounded-md">
                <AlertTriangle className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                <p className="text-gray-600">No bid projects found</p>
                <p className="text-sm text-gray-500 mt-1">Create a project from the document upload page</p>
              </div>
            ) : (
              <>
                {/* Active Projects */}
                {activeProjects.length > 0 && (
                  <>
                    <h4 className="font-medium text-sm text-gray-500 mb-2">Active Projects</h4>
                    {activeProjects.map((project) => (
                      <div 
                        key={project.id} 
                        className={`p-3 mb-2 rounded-md border cursor-pointer transition-colors
                          ${selectedProjectId === project.id 
                            ? 'border-[#007bff] bg-[#f0f7ff]' 
                            : 'border-gray-200 hover:border-[#007bff]/50 hover:bg-blue-50'}`}
                        onClick={() => handleSelectProject(project.id)}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex items-start">
                            <FileText className={`h-5 w-5 mr-2 mt-0.5 flex-shrink-0 ${
                              selectedProjectId === project.id ? 'text-[#007bff]' : 'text-gray-400'
                            }`} />
                            <div>
                              <p className="font-medium text-gray-800">{project.title}</p>
                              {project.agency && (
                                <p className="text-xs text-gray-500 mt-1">{project.agency}</p>
                              )}
                              {project.deadline && (
                                <p className="text-xs text-gray-500 mt-1 flex items-center">
                                  <Calendar className="h-3 w-3 mr-1" />
                                  {new Date(project.deadline).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center">
                            {selectedProjectId === project.id && (
                              <Check className="h-5 w-5 text-[#007bff] mr-1" />
                            )}
                            <div className="flex space-x-1">
                              <button
                                onClick={(e) => {
                                  // e.stopPropagation();
                                  handleRemoveProjectClick(project.id);
                                }}
                                className="p-1 rounded-full hover:bg-red-100 text-gray-400 hover:text-red-500"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center mt-2">
                          <Badge variant={project.status === "finalized" ? "default" : "outline"} className={
                            project.status === "finalized" 
                              ? "bg-green-100 text-green-800 hover:bg-green-100" 
                              : "border-yellow-300 text-yellow-800"
                          }>
                            {project.status === "finalized" ? "Finalized" : "In Progress"}
                          </Badge>
                          
                          {project.rfp_number && (
                            <span className="ml-2 text-xs text-gray-500">
                              RFP# {project.rfp_number}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </>
            )}
          </div>
          
          <div className="flex justify-between">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
      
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

export default BidProjectUsageTracker;
