export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused' | 'unmarked';

export interface Student {
  id: string;
  name: string;
  studentId: string;
  avatarUrl: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  timestamp: string; // ISO String
}

export const MOCK_STUDENTS: Student[] = [
  { id: 'usr-1', name: '佐藤 健太', studentId: 'S-2026-001', avatarUrl: 'https://i.pravatar.cc/150?u=1' },
  { id: 'usr-2', name: '鈴木 さくら', studentId: 'S-2026-002', avatarUrl: 'https://i.pravatar.cc/150?u=2' },
  { id: 'usr-3', name: '高橋 涼', studentId: 'S-2026-003', avatarUrl: 'https://i.pravatar.cc/150?u=3' },
  { id: 'usr-4', name: '田中 美咲', studentId: 'S-2026-004', avatarUrl: 'https://i.pravatar.cc/150?u=4' },
  { id: 'usr-5', name: '伊藤 翔太', studentId: 'S-2026-005', avatarUrl: 'https://i.pravatar.cc/150?u=5' },
];
