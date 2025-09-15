import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Pencil, Trash2, Calendar, Users, Loader2, Building, DollarSign, FileText, Tag, Eye, Trophy, XCircle, Clock, Ban, HelpCircle } from 'lucide-react';
import { useProjectSyncDB } from '@/hooks/use-project-sync-db';
import { useTeamMembersDB } from '@/hooks/use-team-members-db';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import ProjectSyncDialog from './ProjectSyncDialog';
import ProjectPreviewCard from './ProjectPreviewCard';

const PROJECTS_PER_PAGE = 10;
const MAX_PROJECTS = 100;

const ProjectSyncTab: React.FC = () => {
  const {
    projects,
    isLoadingProjects,
    deleteProject,
    isDeleting
  } = useProjectSyncDB();
  const {
    teamMembers
  } = useTeamMembersDB();
  const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [previewProjectId, setPreviewProjectId] = useState<string | null>(null);

  // Limit projects to maximum of 100 and apply pagination
  const limitedProjects = projects.slice(0, MAX_PROJECTS);
  const totalProjects = limitedProjects.length;
  const totalPages = Math.ceil(totalProjects / PROJECTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const endIndex = startIndex + PROJECTS_PER_PAGE;
  const currentProjects = limitedProjects.slice(startIndex, endIndex);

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
  };

  const handlePreviewProject = (projectId: string) => {
    setPreviewProjectId(projectId);
  };

  const handleClosePreview = () => {
    setPreviewProjectId(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Awarded':
        return 'bg-yellow-100 text-yellow-700';
      case 'Won':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Submitted':
        return 'bg-purple-100 text-purple-800';
      case 'Lost':
        return 'bg-red-100 text-red-800';
      case 'Cancelled':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getOutcomeDisplay = (outcome: string | undefined) => {
    if (!outcome) return null;

    const outcomeConfig = {
      'win': { label: 'Won', icon: Trophy, color: 'bg-green-100 text-green-800' },
      'loss': { label: 'Loss', icon: XCircle, color: 'bg-red-100 text-red-800' },
      'in-review': { label: 'In Review', icon: Clock, color: 'bg-yellow-100 text-yellow-800' },
      'cancelled': { label: 'Cancelled', icon: Ban, color: 'bg-gray-100 text-gray-800' },
      'never-responded': { label: 'Never Responded', icon: HelpCircle, color: 'bg-gray-100 text-gray-800' }
    };

    const config = outcomeConfig[outcome as keyof typeof outcomeConfig];
    if (!config) return null;

    const IconComponent = config.icon;

    return (
      <Badge className={`${config.color} font-medium flex items-center gap-1 text-xs`}>
        <IconComponent className="w-3 h-3" />
        {config.label}
      </Badge>
    );
  };

  const formatCurrency = (value: string | undefined) => {
    if (!value) return '';
    const numericValue = parseFloat(value.replace(/[^0-9.-]+/g, ''));
    if (isNaN(numericValue)) return value;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(numericValue);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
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

  const previewProject = previewProjectId ? projects.find(p => p.id === previewProjectId) : null;

  return (
    <>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-[#004aad]">ProjectSync</h2>
            <p className="text-gray-600">Manage your bid projects and track opportunities</p>
          </div>
          <Button className="bg-[#007bff] hover:bg-[#0056b3] text-white" onClick={handleCreateProject}>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>

        {!projects.length ? (
          <Card className="border-dashed border-2">
            <CardContent className="p-6 text-center">
              <h3 className="text-lg font-semibold mb-2">No Projects Created</h3>
              <p className="mb-4 text-zinc-950">Project Sync is a lightweight CRM feature that helps users track and manage projects. It allows businesses to store key project details—such as client contacts, contract dates, awarded amounts, team members, and project status—in one centralized place. This module is ideal for keeping past wins organized and accessible for reporting, team collaboration, and future proposal preparation.</p>
              <Button className="bg-[#007bff] hover:bg-[#0056b3] text-white" onClick={handleCreateProject}>
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="flex gap-6">
              {/* Projects Table */}
              <div className={`transition-all duration-300 ${previewProject ? 'w-1/2' : 'w-full'}`}>
                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[280px] px-4">Project Details</TableHead>
                          <TableHead className="w-[140px] px-4">Status & Type</TableHead>
                          <TableHead className="w-[120px] px-4">Financial</TableHead>
                          <TableHead className="w-[120px] px-4">Timeline</TableHead>
                          <TableHead className="w-[140px] px-4">Team & Tags</TableHead>
                          <TableHead className="w-[100px] px-4 text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {currentProjects.map((project) => (
                          <TableRow 
                            key={project.id} 
                            className={`hover:bg-gray-50 cursor-pointer ${previewProjectId === project.id ? 'bg-blue-50' : ''}`}
                            onClick={() => handlePreviewProject(project.id!)}
                          >
                            <TableCell className="w-[280px] px-4">
                              <div className="space-y-1">
                                <h3 className="font-semibold text-[#004aad]">{project.project_name}</h3>
                                {project.solicitation_id && (
                                  <div className="flex items-center text-sm text-gray-600">
                                    <FileText className="w-3 h-3 mr-1" />
                                    <span>Sol.#: {project.solicitation_id}</span>
                                  </div>
                                )}
                                {project.issuing_agency && (
                                  <div className="flex items-center text-sm text-gray-600">
                                    <Building className="w-3 h-3 mr-1" />
                                    <span className="truncate max-w-[200px]">{project.issuing_agency}</span>
                                  </div>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="w-[140px] px-4">
                              <div className="space-y-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.bid_status)}`}>
                                  {project.bid_status}
                                </span>
                                <div className="space-y-1">
                                  <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs block w-fit">
                                    {project.bid_type}
                                  </span>
                                  {project.outcome && (
                                    <div className="w-fit">
                                      {getOutcomeDisplay(project.outcome)}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="w-[120px] px-4">
                              {(project.estimated_value || project.awarded_amount) && (
                                <div className="flex items-center text-sm">
                                  <DollarSign className="w-3 h-3 mr-1 text-green-600" />
                                  <div>
                                    <div className="font-medium text-green-600">
                                      {formatCurrency(project.awarded_amount || project.estimated_value)}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                      {project.awarded_amount ? 'Awarded' : 'Estimated'}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </TableCell>
                            <TableCell className="w-[120px] px-4">
                              {project.submission_deadline && (
                                <div className="flex items-center text-sm text-gray-600">
                                  <Calendar className="w-3 h-3 mr-1" />
                                  <div>
                                    <div>{format(project.submission_deadline, 'MMM dd, yyyy')}</div>
                                    <div className="text-xs text-gray-500">Due Date</div>
                                  </div>
                                </div>
                              )}
                            </TableCell>
                            <TableCell className="w-[140px] px-4">
                              <div className="space-y-1">
                                {project.assigned_team_members && project.assigned_team_members.length > 0 && (
                                  <div className="flex items-center text-sm text-gray-600">
                                    <Users className="w-3 h-3 mr-1" />
                                    <span>{project.assigned_team_members.length} member(s)</span>
                                  </div>
                                )}
                                {project.tags && project.tags.length > 0 && (
                                  <div className="flex flex-wrap gap-1">
                                    {project.tags.slice(0, 2).map((tag, index) => (
                                      <Badge key={index} variant="secondary" className="text-xs">
                                        {tag}
                                      </Badge>
                                    ))}
                                    {project.tags.length > 2 && (
                                      <Badge variant="secondary" className="text-xs">
                                        +{project.tags.length - 2}
                                      </Badge>
                                    )}
                                  </div>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="w-[100px] px-4 text-right">
                              <div className="flex justify-end space-x-1">
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="h-8 w-8 p-0 hover:text-blue-600" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handlePreviewProject(project.id!);
                                  }}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="h-8 w-8 p-0 hover:text-blue-600" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEditProject(project.id!);
                                  }}
                                >
                                  <Pencil className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="h-8 w-8 p-0 hover:text-red-600" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDelete(project.id!, project.project_name);
                                  }} 
                                  disabled={isDeleting}
                                >
                                  {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>

              {/* Preview Panel */}
              {previewProject && (
                <div className="w-1/2 sticky top-0">
                  <ProjectPreviewCard 
                    project={previewProject} 
                    onClose={handleClosePreview}
                  />
                </div>
              )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-8">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious 
                        onClick={() => handlePageChange(Math.max(1, currentPage - 1))} 
                        className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'} 
                      />
                    </PaginationItem>
                    
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <PaginationItem key={page}>
                        <PaginationLink 
                          onClick={() => handlePageChange(page)} 
                          isActive={currentPage === page} 
                          className="cursor-pointer"
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                    
                    <PaginationItem>
                      <PaginationNext 
                        onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))} 
                        className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'} 
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}

            {/* Show pagination info */}
            <div className="text-center text-sm text-gray-500 mt-4">
              Showing {startIndex + 1} to {Math.min(endIndex, totalProjects)} of {totalProjects} projects
              {projects.length > MAX_PROJECTS && (
                <span className="text-orange-600"> (Limited to first {MAX_PROJECTS} projects)</span>
              )}
            </div>
          </>
        )}
      </div>

      <ProjectSyncDialog 
        open={isProjectDialogOpen} 
        onOpenChange={setIsProjectDialogOpen} 
        onSuccess={handleProjectDialogSuccess} 
        projectId={editingProjectId} 
      />
    </>
  );
};

export default ProjectSyncTab;
