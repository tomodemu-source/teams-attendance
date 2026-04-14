import { useState, useEffect, useCallback } from 'react';
import { format } from 'date-fns';
import { type AttendanceRecord, type AttendanceStatus, MOCK_STUDENTS } from '../types';

const STORAGE_KEY = 'teams-attendance-data';

export const useAttendance = () => {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);

  // Load from local storage on init
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setRecords(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse attendance records", e);
      }
    } else {
      // Mock some historical data if empty
      const mockHistory: AttendanceRecord[] = [];
      const today = new Date();
      for (let i = 1; i <= 5; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const dateStr = format(d, 'yyyy-MM-dd');
        
        MOCK_STUDENTS.forEach(s => {
          mockHistory.push({
            id: `${s.id}-${dateStr}`,
            studentId: s.id,
            date: dateStr,
            status: Math.random() > 0.8 ? 'absent' : 'present',
            timestamp: new Date(d.setHours(8, 30, 0)).toISOString()
          });
        });
      }
      setRecords(mockHistory);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockHistory));
    }
  }, []);

  const markAttendance = useCallback((studentId: string, date: string, status: AttendanceStatus) => {
    setRecords(prev => {
      const existing = prev.find(r => r.studentId === studentId && r.date === date);
      let updated: AttendanceRecord[];

      if (existing) {
        updated = prev.map(r => 
          r.id === existing.id 
            ? { ...r, status, timestamp: new Date().toISOString() } 
            : r
        );
      } else {
        const newRecord: AttendanceRecord = {
          id: `${studentId}-${date}-${Date.now()}`,
          studentId,
          date,
          status,
          timestamp: new Date().toISOString()
        };
        updated = [...prev, newRecord];
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const getAttendanceForDate = useCallback((date: string) => {
    return records.filter(r => r.date === date);
  }, [records]);

  const getAttendanceForStudent = useCallback((studentId: string) => {
    return records.filter(r => r.studentId === studentId)
                 .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [records]);

  // Export to CSV Function
  const exportToCSV = useCallback((date: string) => {
    const dayRecords = getAttendanceForDate(date);
    
    // Create header
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF"; // Added BOM for UTF-8 Excel compatibility
    csvContent += "学籍番号,氏名,日付,出欠状況,打刻時間\n";

    MOCK_STUDENTS.forEach(student => {
      const record = dayRecords.find(r => r.studentId === student.id);
      let statusText = '未打刻';
      if (record) {
        switch(record.status) {
          case 'present': statusText = '出席'; break;
          case 'absent': statusText = '欠席'; break;
          case 'late': statusText = '遅刻'; break;
          case 'excused': statusText = '公休'; break;
        }
      }
      const time = record ? format(new Date(record.timestamp), 'HH:mm:ss') : '-';
      
      const row = `"${student.studentId}","${student.name}","${date}","${statusText}","${time}"`;
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `出欠記録_${date}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [getAttendanceForDate]);

  return {
    records,
    markAttendance,
    getAttendanceForDate,
    getAttendanceForStudent,
    exportToCSV
  };
};
