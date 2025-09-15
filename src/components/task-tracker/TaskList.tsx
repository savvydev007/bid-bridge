
import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Task } from './types';
import TaskTableView from './task-list/TaskTableView';
import TaskCard from './TaskCard';
import { useTeamMembers } from '@/hooks/team-members';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onStatusChange: (taskId: string, newStatus: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onEdit, onDelete, onStatusChange }) => {
  const { teamMembers } = useTeamMembers();

  return (
    <div>
      {/* Desktop view */}
      <div className="hidden md:block">
        <TaskTableView 
          tasks={tasks} 
          onEdit={onEdit} 
          onDelete={onDelete} 
          onStatusChange={onStatusChange} 
        />
      </div>

      {/* Mobile view */}
      <div className="md:hidden">
        <div className="space-y-4 p-4">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onEdit={onEdit} 
                onDelete={onDelete}
                onStatusChange={onStatusChange}
                teamMembers={teamMembers}
              />
            ))
          ) : (
            <div className="text-center py-10 text-gray-500 border rounded-lg">
              <div className="flex flex-col items-center">
                <AlertCircle className="h-10 w-10 mb-2 text-gray-400" />
                <p>No tasks found</p>
                <p className="text-sm">Create a new task to get started</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskList;
