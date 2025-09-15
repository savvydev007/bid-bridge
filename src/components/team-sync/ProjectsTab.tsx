
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Pencil, Trash2, Calendar, Users, Loader2 } from 'lucide-react';
import { useProjectsDB } from '@/hooks/use-projects-db';
import { useTeamMembersDB } from '@/hooks/use-team-members-db';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import ProjectDialog from '@/components/team-sync/projects/ProjectDialog';

const ProjectsTab: React.FC = () => {
  const { projects, isLoadingProjects, deleteProject, isDeleting } = useProjectsDB();
  const { teamMembers } = useTeamMembersDB();
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete project "${name}"? This action cannot be undone.`)) {
      await deleteProject(id);
    }
  };

  const handleCreateProject = () => {
    setEditingProjectId(null);
    setIsProjectDialogOpen(true);
  };

  const handleEditProject = (projectId: string) => {
    setEditingProjectId(projectId);
    setIsProjectDialogOpen(true);
  };

  const handleProjectDialogSuccess = () => {
    setIsProjectDialogOpen(false);
    setEditingProjectId(null);
    // Projects will be automatically refreshed by React Query
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'On Hold':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoadingProjects) {
    return (
      <div className="w-full flex justify-center p-8">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin text-[#007bff]" />
          <span>Loading projects...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-[#004aad]">Projects</h2>
            <p className="text-gray-600">Manage your projects and team assignments</p>
          </div>
          <Button 
            className="bg-[#007bff] hover:bg-[#0056b3] text-white"
            onClick={handleCreateProject}
          >
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>

        {!projects.length ? (
          <Card className="border-dashed border-2">
            <CardContent className="p-6 text-center">
              <h3 className="text-lg font-semibold mb-2">No Projects Created</h3>
              <p className="text-gray-500 mb-4">Create your first project to get started with team assignments.</p>
              <Button 
                className="bg-[#007bff] hover:bg-[#0056b3] text-white"
                onClick={handleCreateProject}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg text-[#004aad] line-clamp-2">
                      {project.name}
                    </CardTitle>
                    <div className="flex space-x-1">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 w-8 p-0"
                        onClick={() => handleEditProject(project.id!)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                        onClick={() => handleDelete(project.id!, project.name)}
                        disabled={isDeleting}
                      >
                        {isDeleting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <Badge className={`w-fit ${getStatusColor(project.status)}`}>
                    {project.status}
                  </Badge>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  {project.description && (
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {project.description}
                    </p>
                  )}
                  
                  {(project.start_date || project.end_date) && (
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>
                        {project.start_date && format(project.start_date, 'MMM dd')}
                        {project.start_date && project.end_date && ' - '}
                        {project.end_date && format(project.end_date, 'MMM dd, yyyy')}
                      </span>
                    </div>
                  )}
                  
                  {project.team_members && project.team_members.length > 0 && (
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="w-4 h-4 mr-2" />
                      <span>{project.team_members.length} team member(s)</span>
                    </div>
                  )}

                  {project.location && (
                    <div className="text-sm text-gray-500">
                      <span className="font-medium">Location:</span> {project.location}
                    </div>
                  )}

                  {project.roles && (
                    <div className="text-sm text-gray-500">
                      <span className="font-medium">Roles:</span> {project.roles}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <ProjectDialog
        open={isProjectDialogOpen}
        onOpenChange={setIsProjectDialogOpen}
        onSuccess={handleProjectDialogSuccess}
        projectId={editingProjectId}
      />
    </>
  );
};

export default ProjectsTab;
