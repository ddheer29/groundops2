export interface SkillCertification {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Expert' | 'Certified';
  issuingAuthority: string;
  issueDate: string;
  expiryDate: string;
  certificateNumber: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  category: 'certificate' | 'manual' | 'employment' | 'safety';
  size: string;
  updatedAt: string;
  url?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  employeeId: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
  team: string;
  location: string;
  avatarUrl: string;
  joinDate: string;
  skills: SkillCertification[];
  documents: DocumentItem[];
}
