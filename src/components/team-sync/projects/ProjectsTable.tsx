
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Edit, Eye } from 'lucide-react';
import { format } from 'date-fns';

export interface ProjectItem {
  id: string;
  name: string;
  start_date?: Date;
  end_date?: Date;
  location?: string;
  title?: string;
  roles?: string[];
  duties?: string;
  notes?: string;
}

interface ProjectsTableProps {
  projects: ProjectItem[];
  onEdit: (id: string) => void;
}

export const ProjectsTable: React.FC<ProjectsTableProps> = ({ projects, onEdit }) => {
  const formatDate = (date?: Date) => {
    if (!date) return 'N/A';
    return format(date, 'MMM d, yyyy');
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[250px]">Project Name</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Start Date</TableHead>
          <TableHead>End Date</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projects.map((project) => (
          <TableRow key={project.id}>
            <TableCell className="font-medium">{project.name}</TableCell>
            <TableCell>{project.location || 'N/A'}</TableCell>
            <TableCell>{formatDate(project.start_date)}</TableCell>
            <TableCell>{formatDate(project.end_date)}</TableCell>
            <TableCell className="text-right">
              <div className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={() => onEdit(project.id)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
