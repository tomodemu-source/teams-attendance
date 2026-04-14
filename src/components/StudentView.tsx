import React from 'react';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import { CheckCircle2, XCircle, Clock, CalendarDays } from 'lucide-react';
import { type AttendanceRecord, MOCK_STUDENTS, type AttendanceStatus } from '../types';

interface StudentViewProps {
  studentId: string;
  records: AttendanceRecord[];
  onMarkAttendance: (studentId: string, date: string, status: AttendanceStatus) => void;
}

export const StudentView: React.FC<StudentViewProps> = ({ studentId, records, onMarkAttendance }) => {
  const student = MOCK_STUDENTS.find(s => s.id === studentId);
  const today = format(new Date(), 'yyyy-MM-dd');
  const todayRecord = records.find(r => r.date === today);

  if (!student) return <div className="student-not-found">生徒が見つかりません</div>;

  const handleCheckIn = () => {
    onMarkAttendance(student.id, today, 'present');
  };

  const getStatusIcon = (status: AttendanceStatus) => {
    switch(status) {
      case 'present': return <CheckCircle2 className="icon-present" />;
      case 'absent': return <XCircle className="icon-absent" />;
      case 'late': return <Clock className="icon-late" />;
      default: return <div className="icon-unmarked" />;
    }
  };

  const getStatusText = (status: AttendanceStatus) => {
    switch(status) {
      case 'present': return '出席';
      case 'absent': return '欠席';
      case 'late': return '遅刻';
      case 'excused': return '公休';
      default: return '未打刻';
    }
  };

  return (
    <div className="view-container animate-fade-in">
      
      {/* Header Profile Section */}
      <div className="glass-card profile-header">
        <div className="profile-info">
          <img src={student.avatarUrl} alt={student.name} className="profile-avatar" />
          <div className="profile-details">
            <h2 className="profile-name">{student.name}</h2>
            <p className="profile-id">ID: {student.studentId}</p>
          </div>
        </div>
        
        {/* Today's Action */}
        <div className="profile-action">
          <p className="date-display">{format(new Date(), 'yyyy年M月d日(E)', { locale: ja })}</p>
          {todayRecord ? (
            <div className="status-badge-present">
              <CheckCircle2 size={20} />
              <span>本日の出席を記録しました</span>
            </div>
          ) : (
            <button 
              onClick={handleCheckIn}
              className="btn btn-primary"
            >
              打刻する
            </button>
          )}
        </div>
      </div>

      {/* History Section */}
      <div className="glass-card history-section">
        <div className="section-title">
          <CalendarDays size={24} className="title-icon" />
          <h3>あなたの出欠履歴</h3>
        </div>

        <div className="history-list">
          {records.length === 0 ? (
            <p className="empty-state">過去の出欠記録はありません。</p>
          ) : (
            records.map(record => (
              <div key={record.id} className="history-item">
                <div className="history-date">
                  <div className="date-icon-wrapper">
                    <CalendarDays size={20} />
                  </div>
                  <div>
                    <p className="date-main">{format(new Date(record.date), 'yyyy年M月d日')}</p>
                    <p className="date-sub">{format(new Date(record.date), 'E', { locale: ja })}曜日</p>
                  </div>
                </div>
                
                <div className="history-status">
                  <span className={`status-text text-${record.status}`}>
                    {getStatusText(record.status)}
                  </span>
                  {getStatusIcon(record.status)}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
