
import React from 'react';
import { format } from 'date-fns';
import { Calendar, MapPin, Bookmark, FileText, Briefcase, Info } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ProjectItem } from './ProjectsTable';

interface ProjectDetailsDrawerProps {
  project: ProjectItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProjectDetailsDrawer: React.FC<ProjectDetailsDrawerProps> = ({
  project,
  open,
  onOpenChange,
}) => {
  if (!project) return null;

  const formatDate = (date: Date | undefined) => {
    if (!date) return 'Not specified';
    return format(date, 'MM/dd/yyyy');
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[90%] sm:max-w-md overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-2xl font-bold text-[#004aad]">
            {project.name}
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-6">
          {/* Title Section */}
          {project.title && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-500 flex items-center">
                <Briefcase className="h-4 w-4 mr-2 text-[#007bff]" />
                Title
              </h3>
              <p className="text-base">{project.title}</p>
            </div>
          )}

          {/* Location Section */}
          {project.location && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-500 flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-[#007bff]" />
                Location
              </h3>
              <p className="text-base">{project.location}</p>
            </div>
          )}

          {/* Dates Section */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-500 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-[#007bff]" />
                Start Date
              </h3>
              <p className="text-base">{formatDate(project.start_date)}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-500 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-[#007bff]" />
                End Date
              </h3>
              <p className="text-base">{formatDate(project.end_date)}</p>
            </div>
          </div>

          {/* Roles Section */}
          {project.roles && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-500 flex items-center">
                <Bookmark className="h-4 w-4 mr-2 text-[#007bff]" />
                Roles
              </h3>
              <p className="text-base">{project.roles}</p>
            </div>
          )}

          {/* Duties Section */}
          {project.duties && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-500 flex items-center">
                <FileText className="h-4 w-4 mr-2 text-[#007bff]" />
                Duties & Tasks
              </h3>
              <p className="text-base whitespace-pre-line">{project.duties}</p>
            </div>
          )}

          {/* Notes Section */}
          {project.notes && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-500 flex items-center">
                <Info className="h-4 w-4 mr-2 text-[#007bff]" />
                Notes
              </h3>
              <p className="text-base whitespace-pre-line">{project.notes}</p>
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-center">
          <SheetClose asChild>
            <Button 
              variant="outline"
              className="border-[#007bff] text-[#007bff] hover:bg-[#007bff]/10"
            >
              Close
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default ProjectDetailsDrawer;
