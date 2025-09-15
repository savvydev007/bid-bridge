
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'Not Started' | 'In Progress' | 'Under Review' | 'Completed';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  startDate: string;
  dueDate: string;
  assignees: string[];
  category?: string[];
  goals?: string;
  progress?: number;
  dependencies?: string[];
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  project_id?: string; // Added project association
}

export interface TaskFormData {
  title: string;
  description: string;
  status: string;
  priority: string;
  startDate: string;
  dueDate: string;
  assignees: string[];
  category: string[];
  goals: string;
  dependencies: string[];
  project_id?: string; // Added project association
}

export interface TaskFormValues {
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate: string;
  project_id?: string;
  assignees: string[];
  goals: string;
}

export type TaskStatusType = 'Not Started' | 'In Progress' | 'Under Review' | 'Completed';
export type TaskPriorityType = 'Low' | 'Medium' | 'High' | 'Urgent';
