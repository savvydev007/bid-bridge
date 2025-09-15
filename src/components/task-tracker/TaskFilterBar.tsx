
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, RotateCcw } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useTeamMembersDB } from '@/hooks/use-team-members-db';
import { useProjectsQuery } from '@/hooks/use-projects-query';

interface TaskFilterBarProps {
  filters: {
    priority: string;
    status: string;
    assignee: string;
    dueDate: Date | null;
    project: string;
  };
  setFilters: (filters: any) => void;
}

const TaskFilterBar: React.FC<TaskFilterBarProps> = ({ filters, setFilters }) => {
  const { teamMembers } = useTeamMembersDB();
  const { projects } = useProjectsQuery();

  const resetFilters = () => {
    setFilters({
      priority: '',
      status: '',
      assignee: '',
      dueDate: null,
      project: ''
    });
  };

  const hasActiveFilters = Object.values(filters).some(value => 
    value !== '' && value !== null
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        {/* Priority Filter */}
        <Select value={filters.priority || 'all'} onValueChange={(value) => setFilters({...filters, priority: value === 'all' ? '' : value})}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            <SelectItem value="Low">Low</SelectItem>
            <SelectItem value="Medium">Medium</SelectItem>
            <SelectItem value="High">High</SelectItem>
            <SelectItem value="Urgent">Urgent</SelectItem>
          </SelectContent>
        </Select>

        {/* Status Filter */}
        <Select value={filters.status || 'all'} onValueChange={(value) => setFilters({...filters, status: value === 'all' ? '' : value})}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="Not Started">Not Started</SelectItem>
            <SelectItem value="In Progress">In Progress</SelectItem>
            <SelectItem value="Under Review">Under Review</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
          </SelectContent>
        </Select>

        {/* Assignee Filter */}
        <Select value={filters.assignee || 'all'} onValueChange={(value) => setFilters({...filters, assignee: value === 'all' ? '' : value})}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Assignee" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Assignees</SelectItem>
            {teamMembers.map((member) => (
              <SelectItem key={member.id} value={member.id}>
                {member.full_name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Project Filter */}
        <Select value={filters.project || 'all'} onValueChange={(value) => setFilters({...filters, project: value === 'all' ? '' : value})}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            <SelectItem value="no-project">No Project</SelectItem>
            {projects.map((project) => (
              <SelectItem key={project.id} value={project.id}>
                {project.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Due Date Filter */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-[140px] justify-start text-left font-normal",
                !filters.dueDate && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {filters.dueDate ? format(filters.dueDate, "PPP") : "Due Date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={filters.dueDate || undefined}
              onSelect={(date) => setFilters({...filters, dueDate: date || null})}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Reset Filters Button */}
      {hasActiveFilters && (
        <div className="flex justify-start">
          <Button
            variant="outline"
            size="sm"
            onClick={resetFilters}
            className="text-gray-600 hover:text-gray-800"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default TaskFilterBar;
