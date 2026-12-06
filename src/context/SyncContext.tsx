import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface SyncLogItem {
  id: string;
  type: 'job' | 'checklist' | 'media' | 'signature' | 'diagnostic';
  title: string;
  timestamp: string;
  status: 'synced' | 'pending' | 'failed';
}

interface SyncContextType {
  lastSyncTime: string;
  pendingCount: number;
  failedCount: number;
  successCount: number;
  isSyncing: boolean;
  syncLogs: SyncLogItem[];
  syncNow: () => Promise<void>;
}

const SyncContext = createContext<SyncContextType | undefined>(undefined);

export const SyncProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [lastSyncTime, setLastSyncTime] = useState<string>('Today, 07:00 AM');
  const [pendingCount, setPendingCount] = useState<number>(2);
  const [failedCount, setFailedCount] = useState<number>(0);
  const [successCount, setSuccessCount] = useState<number>(24);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncLogs, setSyncLogs] = useState<SyncLogItem[]>([
    {
      id: 'LOG-1',
      type: 'job',
      title: 'JOB-2026-004 Generator Load Test Completion',
      timestamp: '07:50 AM',
      status: 'synced',
    },
    {
      id: 'LOG-2',
      type: 'signature',
      title: 'Digital Customer Signature (Sunil Rao)',
      timestamp: '07:50 AM',
      status: 'synced',
    },
    {
      id: 'LOG-3',
      type: 'diagnostic',
      title: 'Chiller FFT Vibration Spectrum Telemetry',
      timestamp: '09:45 AM',
      status: 'synced',
    },
    {
      id: 'LOG-4',
      type: 'media',
      title: 'Photo: Worn mechanical seal casing',
      timestamp: '11:40 AM',
      status: 'pending',
    },
    {
      id: 'LOG-5',
      type: 'checklist',
      title: 'Pump P-101 Checklist item 1-3 progress state',
      timestamp: '11:35 AM',
      status: 'pending',
    },
  ]);

  const syncNow = async () => {
    setIsSyncing(true);
    await new Promise<void>(resolve => setTimeout(() => resolve(), 1800));

    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLastSyncTime(`Today, ${nowStr}`);
    setSuccessCount(prev => prev + pendingCount);
    setPendingCount(0);
    setFailedCount(0);
    setSyncLogs(prev =>
      prev.map(l => ({
        ...l,
        status: 'synced',
      }))
    );
    setIsSyncing(false);
  };

  return (
    <SyncContext.Provider
      value={{
        lastSyncTime,
        pendingCount,
        failedCount,
        successCount,
        isSyncing,
        syncLogs,
        syncNow,
      }}
    >
      {children}
    </SyncContext.Provider>
  );
};

export const useSync = (): SyncContextType => {
  const context = useContext(SyncContext);
  if (!context) {
    throw new Error('useSync must be used within a SyncProvider');
  }
  return context;
};
