
import { Case, CaseStatus, Threat, ThreatLevel, Notification, WantedPerson, User, UserRank } from './types';

export const INITIAL_ADMIN: User = {
  id: 'U-001',
  username: 'admin',
  password: '123',
  displayName: 'عمر',
  rank: UserRank.LIEUTENANT,
  role: 'admin'
};

export const MOCK_CASES: Case[] = [
  {
    id: 'CASE-2025-001',
    title: 'تخريب ممتلكات عامة - شارع باريس',
    description: 'رصد مجموعة تقوم بتخريب كاميرات المراقبة التابعة للبلدية في شارع باريس الرئيسي. تم تحديد الهويات عبر الذكاء الاصطناعي.',
    status: CaseStatus.UNDER_INVESTIGATION,
    createdAt: '2025-12-01T10:00:00Z',
    updatedAt: '2025-12-02T08:00:00Z',
    location: 'وسط البلد - شارع باريس',
    coords: [32.3164, 35.0298],
    source: 'كاميرات المراقبة',
    assignedTo: 'الملازم عمر',
    evidence: [
      { id: 'E1', type: 'image', url: 'https://picsum.photos/seed/tulkarm1/800/600', name: 'لقطة_كاميرا_01.jpg', timestamp: '2025-12-01T10:05:00Z' }
    ],
    linkedWantedIds: ['W-501']
  },
  {
    id: 'CASE-2025-004',
    title: 'ضبط مشتل ممنوعات - ضاحية ارتاح (مكتملة)',
    description: 'بناءً على معلومات استخباراتية، تمت مداهمة موقع في ضاحية ارتاح وضبط مشتل متطور. تم توقيف 4 مشتبه بهم وإحالتهم للنيابة.',
    status: CaseStatus.RESOLVED,
    createdAt: '2025-11-15T08:00:00Z',
    updatedAt: '2025-11-20T14:00:00Z',
    location: 'ضاحية ارتاح - جنوب طولكرم',
    coords: [32.2965, 35.0312],
    source: 'يدوي',
    assignedTo: 'الملازم عمر',
    evidence: []
  },
  {
    id: 'CASE-2025-005',
    title: 'فك لغز سرقة الصراف الآلي - شويكة (مكتملة)',
    description: 'نجاح وحدة المباحث العامة في طولكرم بتحديد هوية منفذي عملية سرقة صراف آلي في شويكة خلال 48 ساعة من وقوع الجادثة.',
    status: CaseStatus.RESOLVED,
    createdAt: '2025-11-25T03:00:00Z',
    updatedAt: '2025-11-27T10:00:00Z',
    location: 'شويكة - الشارع الرئيسي',
    coords: [32.3425, 35.0355],
    source: 'كاميرات المراقبة',
    assignedTo: 'الملازم عمر',
    evidence: []
  }
];

export const MOCK_WANTED: WantedPerson[] = [
  {
    id: 'W-501',
    name: 'سفيان "الظل"',
    alias: 'الظل',
    riskLevel: ThreatLevel.HIGH,
    image: 'https://i.pravatar.cc/150?u=W501',
    description: 'متورط في عمليات تخريب ممتلكات عامة وتجارة ممنوعات. يتردد على منطقة مخيم طولكرم وله ارتباطات خارجية.',
    lastSeen: 'دوار العليمي - 01/12/2025',
    linkedCaseIds: ['CASE-2025-001']
  }
];

export const MOCK_THREATS: Threat[] = [
  {
    id: 'TH-101',
    source: 'رصد لاسلكي',
    content: 'اشارة عن نية تجمهر غير قانوني قرب دوار العليمي بهدف إغلاق الطريق.',
    level: ThreatLevel.HIGH,
    timestamp: '2025-12-02T14:45:00Z',
    location: 'دوار العليمي',
    coords: [32.3208, 35.0263],
    isProcessed: false
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'N1', title: 'تنبيه رادار: نشاط مشبوه قرب دوار العليمي', time: 'الآن', type: 'alert' }
];
