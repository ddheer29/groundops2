import { ServiceReportData } from '../types/report';

export const mockServiceReports: { [jobId: string]: ServiceReportData } = {
  'JOB-2026-003': {
    reportId: 'RPT-2026-003',
    jobId: 'JOB-2026-003',
    generatedDate: '08 Nov 2026, 09:48 AM',
    company: {
      name: 'GroundOps Technical Facility Solutions Inc.',
      address: 'Suite 500, Cyber Hub Towers, DLF Phase 2, Gurugram, HR 122002',
      phone: '+91 (124) 499-1000',
      email: 'ops@groundops.internal',
      license: 'ISO 9001:2015 & OSHA-O&M-IND-778',
    },
    technician: {
      name: 'Alex Morgan',
      id: 'TECH-1042',
      designation: 'Senior Field Technician (HVAC & Critical Systems)',
    },
    customer: {
      name: 'One Horizon Center Facility Management',
      company: 'Horizon Properties Global Ltd.',
      address: 'One Horizon Center, Golf Course Road, Sector 43, Gurugram',
      contactPerson: 'Vikram Seth',
      phone: '+91 99100 23456',
    },
    equipment: {
      name: 'Centrifugal Water Chiller CH-01',
      model: 'York Titan YK-600-MAXE',
      serialNumber: 'YK-991204-Q',
      assetId: 'EQ-CHL-201',
    },
    workSummary: 'Conducted comprehensive monthly diagnostic sweep on 600-ton centrifugal chiller unit. Performed tri-axial vibration FFT analysis on motor drive and non-drive end bearings. Extracted a 250ml mid-sump oil sample for spectrochemical wear particle analysis. Verified microprocessor control telemetry, oil sump pressure differential, and evaporator approach temperature.',
    checklistSummary: {
      total: 3,
      completed: 3,
      items: [
        { title: 'Bearing Vibration Accelerometer Readings', completed: true },
        { title: 'Extract Mid-Sump Oil Sample', completed: true },
        { title: 'Record Microprocessor Chiller Logs', completed: true },
      ],
    },
    materialsUsed: [
      {
        name: 'Synthetic Polyolester Lubricant (POE-68)',
        quantity: 1,
        unit: 'gallons',
      },
    ],
    duration: '1 hr 45 mins',
    representativeSignatureName: 'Vikram Seth',
    signatureDate: '08 Nov 2026, 09:45 AM',
  },
  'JOB-2026-004': {
    reportId: 'RPT-2026-004',
    jobId: 'JOB-2026-004',
    generatedDate: '08 Nov 2026, 07:55 AM',
    company: {
      name: 'GroundOps Technical Facility Solutions Inc.',
      address: 'Suite 500, Cyber Hub Towers, DLF Phase 2, Gurugram, HR 122002',
      phone: '+91 (124) 499-1000',
      email: 'ops@groundops.internal',
      license: 'ISO 9001:2015 & OSHA-O&M-IND-778',
    },
    technician: {
      name: 'Alex Morgan',
      id: 'TECH-1042',
      designation: 'Senior Field Technician (HVAC & Critical Systems)',
    },
    customer: {
      name: 'Leisure Valley Complex Administration',
      company: 'Haryana Urban Development Authority',
      address: 'Leisure Valley Complex, Sector 29, Gurugram',
      contactPerson: 'Sunil Rao',
      phone: '+91 98101 55678',
    },
    equipment: {
      name: 'Emergency Backup Generator DG-1',
      model: 'Cummins C1000D5',
      serialNumber: 'CP-448291-K',
      assetId: 'EQ-GEN-401',
    },
    workSummary: 'Conducted mandatory monthly 30-minute full synchronized load transfer test on 1000kVA Cummins generator. Checked engine lube oil level, jacket water coolant concentration, 24V starting battery specific gravity, and automatic transfer switch (ATS) changeover cycle latency.',
    checklistSummary: {
      total: 3,
      completed: 3,
      items: [
        { title: 'Check Engine Fluid Levels (Oil & Coolant)', completed: true },
        { title: 'Inspect 24V Starting Battery Bank', completed: true },
        { title: 'Run 30-Minute Synchronized Load Test', completed: true },
      ],
    },
    materialsUsed: [],
    duration: '1 hr 20 mins',
    representativeSignatureName: 'Sunil Rao',
    signatureDate: '08 Nov 2026, 07:50 AM',
  },
};
