export type AssetStatus = 'operational' | 'under_maintenance' | 'faulty' | 'retired';

export interface MaintenanceRecord {
  id: string;
  jobId: string;
  date: string;
  technicianName: string;
  type: 'Preventive' | 'Corrective' | 'Inspection' | 'Emergency';
  summary: string;
  cost?: number;
}

export interface Asset {
  id: string;
  name: string;
  category: string;
  brand: string;
  model: string;
  serialNumber: string;
  status: AssetStatus;
  location: string;
  installationDate: string;
  warrantyExpiry: string;
  lastMaintenance: string;
  nextMaintenance: string;
  qrCode: string;
  imageUrl?: string;
  specification?: { [key: string]: string };
  history: MaintenanceRecord[];
}
