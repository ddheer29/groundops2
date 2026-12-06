export type ActivityCategory = 
  | 'all'
  | 'job_update'
  | 'status_change'
  | 'checklist'
  | 'note'
  | 'sync'
  | 'profile';

export interface ActivityRecord {
  id: string;
  category: ActivityCategory;
  title: string;
  description: string;
  timestamp: string;
  date: string; // YYYY-MM-DD
  jobId?: string;
  badge?: string;
}
