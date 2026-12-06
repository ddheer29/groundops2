import { Priority } from './job';

export interface ScheduleItem {
  id: string;
  jobId: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string;
  estimatedDuration: string;
  location: string;
  address: string;
  priority: Priority;
  technicianId: string;
  distanceKm: number;
  travelTimeMins: number;
}
