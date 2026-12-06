export type NotificationType = 
  | 'job_assigned' 
  | 'job_updated' 
  | 'schedule_change' 
  | 'emergency' 
  | 'system';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  timestamp: string;
  isRead: boolean;
  relatedJobId?: string;
  priority?: 'low' | 'normal' | 'high' | 'critical';
}
