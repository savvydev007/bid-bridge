
import { Task, TaskFormData } from '../types';

export interface TaskFormProps {
  onSubmit: (task: Task) => void;
  onCancel: () => void;
  task?: Task | null;
  isHorizontal?: boolean;
}

export interface FormSectionProps {
  formData: TaskFormData;
  handleChange: (name: keyof TaskFormData, value: string | string[]) => void;
}

export interface CategorySectionProps extends FormSectionProps {
  toggleCategory: (category: string) => void;
}

export interface AssigneeSectionProps extends FormSectionProps {
  isHorizontal?: boolean;
}

export interface DateSectionProps extends FormSectionProps {
  startDateOpen: boolean;
  setStartDateOpen: (open: boolean) => void;
  dueDateOpen: boolean;
  setDueDateOpen: (open: boolean) => void;
}
