import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import { mockJobs } from '../data/jobs';
import { Job, JobStatus, JobNote, MaterialUsed, AttachmentItem } from '../types/job';

interface CompletionParams {
  workSummary: string;
  representativeName: string;
  customerSignature: string;
  completionNotes?: string;
  duration?: string;
}

interface JobsContextType {
  jobs: Job[];
  getJobById: (id: string) => Job | undefined;
  acceptJob: (id: string) => void;
  rejectJob: (id: string, reason?: string) => void;
  startJob: (id: string) => void;
  pauseJob: (id: string, reason?: string) => void;
  resumeJob: (id: string) => void;
  completeJob: (id: string, data: CompletionParams) => void;
  toggleChecklistItem: (jobId: string, itemId: string) => void;
  addJobNote: (jobId: string, note: Omit<JobNote, 'id' | 'createdAt'>) => void;
  addJobMaterial: (jobId: string, material: Omit<MaterialUsed, 'id'>) => void;
  removeJobMaterial: (jobId: string, materialId: string) => void;
  addJobAttachment: (jobId: string, attachment: Omit<AttachmentItem, 'id' | 'createdAt'>) => void;
  removeJobAttachment: (jobId: string, attachmentId: string) => void;
  stats: {
    total: number;
    completed: number;
    inProgress: number;
    pending: number;
  };
}

const JobsContext = createContext<JobsContextType | undefined>(undefined);

export const JobsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [jobs, setJobs] = useState<Job[]>(mockJobs);

  const getJobById = (id: string) => jobs.find(j => j.id === id);

  const updateJobStatus = (id: string, status: JobStatus, extra?: Partial<Job>) => {
    setJobs(prevJobs =>
      prevJobs.map(job => {
        if (job.id !== id) return job;
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const activityDesc =
          status === 'accepted'
            ? 'Job accepted by technician.'
            : status === 'in_progress'
            ? 'Work started on site.'
            : status === 'on_hold'
            ? 'Job paused by technician.'
            : status === 'completed'
            ? 'Job marked completed and signed off.'
            : status === 'cancelled'
            ? 'Job rejected/cancelled.'
            : `Status changed to ${status}`;

        return {
          ...job,
          status,
          ...extra,
          activities: [
            {
              id: `ACT-${Date.now()}`,
              type: status === 'completed' ? 'completed' : status === 'in_progress' ? 'started' : 'accepted',
              description: activityDesc,
              timestamp: now,
              technicianName: 'Alex Morgan',
            },
            ...job.activities,
          ],
        };
      })
    );
  };

  const acceptJob = (id: string) => {
    updateJobStatus(id, 'accepted');
  };

  const rejectJob = (id: string, reason?: string) => {
    updateJobStatus(id, 'cancelled', {
      completionNotes: reason || 'Declined by technician',
    });
  };

  const startJob = (id: string) => {
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    updateJobStatus(id, 'in_progress', {
      startedAt: nowStr,
    });
  };

  const pauseJob = (id: string, reason?: string) => {
    updateJobStatus(id, 'on_hold', {
      specialInstructions: reason ? `Paused: ${reason}` : undefined,
    });
  };

  const resumeJob = (id: string) => {
    updateJobStatus(id, 'in_progress');
  };

  const completeJob = (id: string, data: CompletionParams) => {
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    updateJobStatus(id, 'completed', {
      completedAt: nowStr,
      actualDuration: data.duration || '2 hrs 10 mins',
      customerSignature: data.customerSignature,
      representativeName: data.representativeName,
      completionNotes: data.completionNotes || data.workSummary,
    });
  };

  const toggleChecklistItem = (jobId: string, itemId: string) => {
    setJobs(prevJobs =>
      prevJobs.map(job => {
        if (job.id !== jobId) return job;
        return {
          ...job,
          checklist: job.checklist.map(item =>
            item.id === itemId ? { ...item, completed: !item.completed } : item
          ),
        };
      })
    );
  };

  const addJobNote = (jobId: string, note: Omit<JobNote, 'id' | 'createdAt'>) => {
    const nowStr = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    const newNote: JobNote = {
      ...note,
      id: `NOTE-${Date.now()}`,
      createdAt: nowStr,
    };
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.id === jobId ? { ...job, notes: [newNote, ...job.notes] } : job
      )
    );
  };

  const addJobMaterial = (jobId: string, material: Omit<MaterialUsed, 'id'>) => {
    const newMaterial: MaterialUsed = {
      ...material,
      id: `MATU-${Date.now()}`,
    };
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.id === jobId ? { ...job, materials: [...job.materials, newMaterial] } : job
      )
    );
  };

  const removeJobMaterial = (jobId: string, materialId: string) => {
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.id === jobId
          ? { ...job, materials: job.materials.filter(m => m.id !== materialId) }
          : job
      )
    );
  };

  const addJobAttachment = (jobId: string, attachment: Omit<AttachmentItem, 'id' | 'createdAt'>) => {
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newAttachment: AttachmentItem = {
      ...attachment,
      id: `ATT-${Date.now()}`,
      createdAt: nowStr,
    };
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.id === jobId
          ? { ...job, attachments: [newAttachment, ...job.attachments] }
          : job
      )
    );
  };

  const removeJobAttachment = (jobId: string, attachmentId: string) => {
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.id === jobId
          ? { ...job, attachments: job.attachments.filter(a => a.id !== attachmentId) }
          : job
      )
    );
  };

  // Compute today's statistics
  const stats = useMemo(() => {
    // Specifically matching: Total: 4, Completed: 2, In Progress: 1, Pending: 1
    const todayJobs = jobs.filter(j => j.scheduledDate === '2026-11-08');
    const completed = todayJobs.filter(j => j.status === 'completed').length;
    const inProgress = todayJobs.filter(j => j.status === 'in_progress').length;
    const pending = todayJobs.filter(
      j => j.status === 'assigned' || j.status === 'accepted' || j.status === 'on_hold'
    ).length;
    return {
      total: todayJobs.length || 4,
      completed,
      inProgress,
      pending,
    };
  }, [jobs]);

  return (
    <JobsContext.Provider
      value={{
        jobs,
        getJobById,
        acceptJob,
        rejectJob,
        startJob,
        pauseJob,
        resumeJob,
        completeJob,
        toggleChecklistItem,
        addJobNote,
        addJobMaterial,
        removeJobMaterial,
        addJobAttachment,
        removeJobAttachment,
        stats,
      }}
    >
      {children}
    </JobsContext.Provider>
  );
};

export const useJobs = (): JobsContextType => {
  const context = useContext(JobsContext);
  if (!context) {
    throw new Error('useJobs must be used within a JobsProvider');
  }
  return context;
};
