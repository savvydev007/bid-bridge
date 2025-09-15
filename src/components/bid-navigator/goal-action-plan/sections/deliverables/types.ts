
export interface DeliverableItem {
  id: number;
  title: string;
  description: string;
  category?: string;
  deadline?: string;
  priority?: 'high' | 'medium' | 'low';
  type?: string;
  section?: string;
}
