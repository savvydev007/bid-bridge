
export interface SubmissionDeadlineItem {
  id: number;
  event: string;
  date: string;
  milestone?: boolean;
  importance?: 'high' | 'medium' | 'low';
}
