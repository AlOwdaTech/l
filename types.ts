
export enum CaseStatus {
  OPEN = 'مفتوحة',
  UNDER_INVESTIGATION = 'قيد التحقيق',
  RESOLVED = 'مكتملة',
  COLD = 'قضية باردة'
}

export enum ThreatLevel {
  HIGH = 'مرتفع',
  MEDIUM = 'متوسط',
  LOW = 'منخفض'
}

export enum UserRank {
  LIEUTENANT = 'ملازم',
  CAPTAIN = 'نقيب',
  MAJOR = 'رائد',
  LT_COLONEL = 'مقدم',
  COLONEL = 'عقيد'
}

export interface User {
  id: string;
  username: string;
  password?: string;
  displayName: string;
  rank: UserRank;
  role: 'admin' | 'user';
}

export interface SocialConnection {
  platform: 'facebook' | 'telegram';
  isConnected: boolean;
  accountName?: string;
  lastSync?: string;
  threatsCount: number;
}

export interface Case {
  id: string;
  title: string;
  description: string;
  status: CaseStatus;
  createdAt: string;
  updatedAt: string;
  location: string;
  coords: [number, number];
  source: 'يدوي' | 'OSINT' | 'كاميرات المراقبة' | 'فيسبوك' | 'تليغرام';
  assignedTo: string;
  evidence: Evidence[];
  aiSummary?: string;
  linkedWantedIds?: string[];
}

export interface WantedPerson {
  id: string;
  name: string;
  alias: string;
  riskLevel: ThreatLevel;
  image: string;
  description: string;
  lastSeen: string;
  linkedCaseIds: string[];
  familyDetails?: {
    father?: string;
    mother?: string;
    siblings?: string[];
    tribe?: string;
    inLaws?: string[];
  };
  presenceLocations?: string[];
  fullIntelligenceDossier?: string;
}

export interface Evidence {
  id: string;
  type: 'image' | 'video' | 'document' | 'audio';
  url: string;
  name: string;
  aiAnalysis?: string;
  timestamp: string;
}

export interface Threat {
  id: string;
  source: 'رصد لاسلكي' | 'فيسبوك' | 'تليغرام' | 'OSINT';
  content: string;
  level: ThreatLevel;
  timestamp: string;
  location: string;
  coords: [number, number];
  isProcessed: boolean;
  platformDetails?: {
    author?: string;
    link?: string;
    category?: string; // تحريض، تهديد، إلخ
    confidence?: number;
  };
}

export interface Notification {
  id: string;
  title: string;
  time: string;
  type: 'info' | 'alert' | 'success';
}

export interface AppState {
  cases: Case[];
  threats: Threat[];
  wanted: WantedPerson[];
  notifications: Notification[];
  activeNotifications: number;
  users: User[];
  currentUser: User | null;
  socialConnections: SocialConnection[];
  sensitivity: 'normal' | 'advanced' | 'strict';
}
