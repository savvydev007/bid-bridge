
import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Task, TaskFormData, TaskStatusType, TaskPriorityType } from '../types';
import { TaskFormProps } from './types';

// Import all form sections
import BasicInfoSection from './BasicInfoSection';
import DateSection from './DateSection';
import AssigneeSection from './AssigneeSection';
import CategorySection from './CategorySection';
import GoalsSection from './GoalsSection';
import ProgressSection from './ProgressSection';
import ProjectSection from './ProjectSection';

const initialFormState: TaskFormData = {
  title: '',
  description: '',
  status: 'Not Started',
  priority: 'Medium',
  startDate: format(new Date(), 'yyyy-MM-dd'),
  dueDate: format(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'),
  assignees: [],
  category: [],
  goals: '',
  dependencies: [],
  project_id: ''
};

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, onCancel, task, isHorizontal = false }) => {
  const [formData, setFormData] = useState<TaskFormData>(initialFormState);
  const [progress, setProgress] = useState(0);
  const [startDateOpen, setStartDateOpen] = useState(false);
  const [dueDateOpen, setDueDateOpen] = useState(false);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || '',
        status: task.status,
        priority: task.priority,
        startDate: task.startDate,
        dueDate: task.dueDate,
        assignees: task.assignees,
        category: task.category || [],
        goals: task.goals || '',
        dependencies: task.dependencies || [],
        project_id: task.project_id || ''
      });
      setProgress(task.progress || 0);
    }
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const submittedTask: Task = {
      id: task?.id || `task-${Date.now()}`,
      ...formData,
      status: formData.status as TaskStatusType,
      priority: formData.priority as TaskPriorityType,
      progress: progress,
      project_id: formData.project_id || undefined,
      createdAt: task?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    onSubmit(submittedTask);
  };

  const handleChange = (name: keyof TaskFormData, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleCategory = (category: string) => {
    setFormData(prev => {
      const newCategories = prev.category.includes(category)
        ? prev.category.filter(c => c !== category)
        : [...prev.category, category];
      
      return { ...prev, category: newCategories };
    });
  };

  if (isHorizontal) {
    return (
      <form onSubmit={handleSubmit} className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* First column - Basic info */}
          <div className="md:col-span-4 space-y-4">
            <BasicInfoSection formData={formData} handleChange={handleChange} />
            <ProjectSection formData={formData} handleChange={handleChange} />
          </div>
          
          {/* Second column - Dates & Assignees */}
          <div className="md:col-span-4 space-y-4">
            <DateSection 
              formData={formData} 
              handleChange={handleChange}
              startDateOpen={startDateOpen}
              setStartDateOpen={setStartDateOpen}
              dueDateOpen={dueDateOpen}
              setDueDateOpen={setDueDateOpen}
            />
            <AssigneeSection 
              formData={formData} 
              handleChange={handleChange} 
              isHorizontal={true}
            />
          </div>
          
          {/* Third column - Categories, Goals, Progress */}
          <div className="md:col-span-4 space-y-4">
            <CategorySection formData={formData} handleChange={handleChange} toggleCategory={toggleCategory} />
            <GoalsSection formData={formData} handleChange={handleChange} />
            <ProgressSection progress={progress} setProgress={setProgress} />
          </div>
        </div>
        
        <div className="flex justify-end gap-2 mt-6 pt-4 border-t">
          <Button variant="outline" type="button" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="bg-[#007bff] hover:bg-[#004aad] text-white">
            <Check className="mr-2 h-4 w-4" />
            {task ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </form>
    );
  }

  // Vertical layout (for mobile)
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <BasicInfoSection formData={formData} handleChange={handleChange} />
      
      <ProjectSection formData={formData} handleChange={handleChange} />
      
      <DateSection 
        formData={formData} 
        handleChange={handleChange} 
        startDateOpen={startDateOpen}
        setStartDateOpen={setStartDateOpen}
        dueDateOpen={dueDateOpen}
        setDueDateOpen={setDueDateOpen}
      />
      
      <AssigneeSection 
        formData={formData} 
        handleChange={handleChange}
        isHorizontal={false}
      />
      
      <CategorySection formData={formData} handleChange={handleChange} toggleCategory={toggleCategory} />
      
      <GoalsSection formData={formData} handleChange={handleChange} />
      
      <ProgressSection progress={progress} setProgress={setProgress} />
      
      <div className="flex justify-between pt-4 border-t">
        <Button variant="outline" type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="bg-[#007bff] hover:bg-[#004aad] text-white">
          <Check className="mr-2 h-4 w-4" />
          {task ? 'Save Changes' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
