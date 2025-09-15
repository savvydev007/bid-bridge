
import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Edit, Trash2, MoreVertical, Eye } from 'lucide-react';
import { format } from 'date-fns';
import { Task } from '../types';
import { useTeamMembersDB } from '@/hooks/use-team-members-db';
import TaskPreviewDialog from '../TaskPreviewDialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TaskTableViewProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onStatusChange: (taskId: string, newStatus: string) => void;
}

const TaskTableView: React.FC<TaskTableViewProps> = ({ tasks, onEdit, onDelete, onStatusChange }) => {
  const { teamMembers } = useTeamMembersDB();
  const [previewTask, setPreviewTask] = useState<Task | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  // console.log('TaskTableView - tasks:', tasks);
  // console.log('TaskTableView - team members:', teamMembers);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Urgent': return 'bg-red-500 text-white';
      case 'High': return 'bg-orange-500 text-white';
      case 'Medium': return 'bg-yellow-500 text-black';
      case 'Low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getAssigneeNames = (assigneeIds: string[]): string => {
    if (!assigneeIds || assigneeIds.length === 0) return '-';
    
    // console.log('Getting names for assignee IDs:', assigneeIds);
    const names = assigneeIds.map(id => {
      const member = teamMembers.find(m => m.id === id);
      // console.log(`Looking for ID ${id}, found:`, member);
      return member ? member.full_name : 'Unknown';
    });
    return names.join(', ');
  };

  const handlePreview = (task: Task) => {
    setPreviewTask(task);
    setPreviewOpen(true);
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-50">
              <th className="border border-gray-200 px-4 py-2 text-left font-medium text-gray-700">Task</th>
              <th className="border border-gray-200 px-4 py-2 text-left font-medium text-gray-700">Status</th>
              <th className="border border-gray-200 px-4 py-2 text-left font-medium text-gray-700">Priority</th>
              <th className="border border-gray-200 px-4 py-2 text-left font-medium text-gray-700">Due Date</th>
              <th className="border border-gray-200 px-4 py-2 text-left font-medium text-gray-700">Assignees</th>
              <th className="border border-gray-200 px-4 py-2 text-left font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-gray-50">
                <td className="border border-gray-200 px-4 py-2">
                  <div>
                    <div className="font-medium text-gray-900">{task.title}</div>
                    {task.description && (
                      <div className="text-sm text-gray-600 mt-1">{task.description}</div>
                    )}
                  </div>
                </td>
                <td className="border border-gray-200 px-4 py-2">
                  <Select value={task.status} onValueChange={(value) => onStatusChange(task.id, value)}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Not Started">Not Started</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Under Review">Under Review</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </td>
                <td className="border border-gray-200 px-4 py-2">
                  <Badge className={getPriorityColor(task.priority)}>
                    {task.priority}
                  </Badge>
                </td>
                <td className="border border-gray-200 px-4 py-2 text-sm text-gray-600">
                  {format(new Date(task.dueDate), 'M/d/yyyy')}
                </td>
                <td className="border border-gray-200 px-4 py-2 text-sm text-gray-600">
                  {getAssigneeNames(task.assignees)}
                </td>
                <td className="border border-gray-200 px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => handlePreview(task)}
                      className="text-gray-500 hover:text-[#007bff]"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => onEdit(task)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => onDelete(task.id)} className="text-red-600">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <TaskPreviewDialog
        task={previewTask}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        teamMembers={teamMembers}
      />
    </>
  );
};

export default TaskTableView;
