export interface ServiceReportData {
  reportId: string;
  jobId: string;
  generatedDate: string;
  company: {
    name: string;
    address: string;
    phone: string;
    email: string;
    license: string;
  };
  technician: {
    name: string;
    id: string;
    designation: string;
  };
  customer: {
    name: string;
    company: string;
    address: string;
    contactPerson: string;
    phone: string;
  };
  equipment: {
    name: string;
    model: string;
    serialNumber: string;
    assetId: string;
  };
  workSummary: string;
  checklistSummary: {
    total: number;
    completed: number;
    items: { title: string; completed: boolean }[];
  };
  materialsUsed: {
    name: string;
    quantity: number;
    unit: string;
  }[];
  duration: string;
  representativeSignatureName: string;
  signatureDate: string;
}
