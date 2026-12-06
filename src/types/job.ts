export type Priority = 'low' | 'medium' | 'high' | 'critical';

export type JobStatus = 
  | 'assigned' 
  | 'accepted' 
  | 'in_progress' 
  | 'on_hold' 
  | 'completed' 
  | 'cancelled';

export interface ChecklistItemType {
  id: string;
  title: string;
  instruction?: string;
  isMandatory: boolean;
  completed: boolean;
  notes?: string;
  photoUri?: string;
}

export interface JobNote {
  id: string;
  category: 'general' | 'technical_issue' | 'repair_performed' | 'additional_observation';
  text: string;
  author: string;
  createdAt: string;
  attachmentUri?: string;
}

export interface MaterialUsed {
  id: string;
  materialId: string;
  name: string;
  partNumber: string;
  quantity: number;
  unit: string;
  unitCost: number;
}

export interface AttachmentItem {
  id: string;
  type: 'image' | 'document';
  uri: string;
  caption?: string;
  size?: string;
  createdAt: string;
}

export interface JobActivity {
  id: string;
  type: 'assigned' | 'accepted' | 'started' | 'paused' | 'resumed' | 'note_added' | 'checklist_completed' | 'completed' | 'cancelled';
  description: string;
  timestamp: string;
  technicianName: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  equipmentId: string;
  equipmentName: string;
  equipmentModel: string;
  equipmentSerial: string;
  priority: Priority;
  status: JobStatus;
  scheduledDate: string;
  scheduledTime: string;
  estimatedDuration: string;
  actualDuration?: string;
  location: string;
  address: string;
  contactPerson: string;
  contactPhone: string;
  specialInstructions?: string;
  startedAt?: string;
  completedAt?: string;
  checklist: ChecklistItemType[];
  notes: JobNote[];
  materials: MaterialUsed[];
  attachments: AttachmentItem[];
  activities: JobActivity[];
  beforePhoto?: string;
  afterPhoto?: string;
  customerSignature?: string;
  representativeName?: string;
  completionNotes?: string;
}
