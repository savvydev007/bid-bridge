
import React, { useState, useEffect } from 'react';
import { Check, CalendarIcon, X, ArrowDown, Goal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { Task, TaskFormData, TaskStatusType, TaskPriorityType } from './types';
import { mockTeamMembers, taskCategories } from './mock-data';

interface TaskFormProps {
  onSubmit: (task: Task) => void;
  onCancel: () => void;
  task?: Task | null;
}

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
  dependencies: []
};

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, onCancel, task }) => {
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
        dependencies: task.dependencies || []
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
      createdAt: task?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    onSubmit(submittedTask);
  };

  const handleChange = (name: keyof TaskFormData, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleAssignee = (userId: string) => {
    setFormData(prev => {
      const newAssignees = prev.assignees.includes(userId)
        ? prev.assignees.filter(id => id !== userId)
        : [...prev.assignees, userId];
      
      return { ...prev, assignees: newAssignees };
    });
  };

  const toggleCategory = (category: string) => {
    setFormData(prev => {
      const newCategories = prev.category.includes(category)
        ? prev.category.filter(c => c !== category)
        : [...prev.category, category];
      
      return { ...prev, category: newCategories };
    });
  };

  return (
    <Card className="z-10">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>{task ? 'Edit Task' : 'Create New Task'}</CardTitle>
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-5 overflow-y-auto max-h-[70vh]">
          <div className="space-y-2">
            <Label htmlFor="title">Task Title*</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Enter task title"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Enter task description"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="priority">Priority*</Label>
              <Select 
                value={formData.priority} 
                onValueChange={(value) => handleChange('priority', value)}
              >
                <SelectTrigger id="priority">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="status">Status*</Label>
              <Select 
                value={formData.status} 
                onValueChange={(value) => handleChange('status', value)}
              >
                <SelectTrigger id="status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Not Started">Not Started</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Under Review">Under Review</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Start Date*</Label>
              <Popover open={startDateOpen} onOpenChange={setStartDateOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.startDate ? format(new Date(formData.startDate), 'PPP') : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={new Date(formData.startDate)}
                    onSelect={(date) => {
                      if (date) {
                        handleChange('startDate', format(date, 'yyyy-MM-dd'));
                        setStartDateOpen(false);
                      }
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            <div className="space-y-2">
              <Label>Due Date*</Label>
              <Popover open={dueDateOpen} onOpenChange={setDueDateOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.dueDate ? format(new Date(formData.dueDate), 'PPP') : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={new Date(formData.dueDate)}
                    onSelect={(date) => {
                      if (date) {
                        handleChange('dueDate', format(date, 'yyyy-MM-dd'));
                        setDueDateOpen(false);
                      }
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Assignees*</Label>
            <div className="border rounded-md p-3 space-y-3">
              {formData.assignees.length > 0 ? (
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.assignees.map(assigneeId => {
                    const member = mockTeamMembers.find(m => m.id === assigneeId);
                    return member ? (
                      <Badge 
                        key={member.id} 
                        className="bg-[#007bff] hover:bg-[#0056b3] cursor-pointer"
                        onClick={() => toggleAssignee(member.id)}
                      >
                        {member.name} <X className="ml-1 h-3 w-3" />
                      </Badge>
                    ) : null;
                  })}
                </div>
              ) : (
                <div className="text-sm text-gray-500 mb-3">No assignees selected</div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {mockTeamMembers.filter(member => !formData.assignees.includes(member.id)).map(member => (
                  <Button
                    key={member.id}
                    type="button"
                    variant="outline"
                    className="justify-start text-left"
                    onClick={() => toggleAssignee(member.id)}
                  >
                    <div className="h-6 w-6 rounded-full bg-[#007bff]/10 mr-2 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-medium text-[#007bff]">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <span className="truncate">{member.name}</span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Categories</Label>
            <div className="border rounded-md p-3">
              <div className="flex flex-wrap gap-2">
                {taskCategories.map(category => (
                  <Badge 
                    key={category} 
                    variant={formData.category.includes(category) ? "default" : "outline"}
                    className={formData.category.includes(category) ? "bg-[#007bff] cursor-pointer" : "cursor-pointer"}
                    onClick={() => toggleCategory(category)}
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="goals">Task Goals</Label>
            <div className="flex items-center mb-2 text-sm text-gray-600">
              <Goal className="h-4 w-4 mr-1 text-gray-500" />
              Define what needs to be accomplished with this task
            </div>
            <Textarea
              id="goals"
              value={formData.goals}
              onChange={(e) => handleChange('goals', e.target.value)}
              placeholder="Enter task goals or objectives"
              rows={2}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="progress">Progress ({progress}%)</Label>
            <div className="flex items-center space-x-2">
              <Input
                id="progress"
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(parseInt(e.target.value))}
                className="w-full"
              />
              <span className="w-12 text-center">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardContent>
        
        <CardFooter className="flex justify-between pt-5 border-t">
          <Button variant="outline" type="button" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="bg-[#007bff] hover:bg-[#004aad] text-white">
            <Check className="mr-2 h-4 w-4" />
            {task ? 'Save Changes' : 'Create Task'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default TaskForm;
