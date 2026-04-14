import React, { useState } from 'react';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import { CheckCircle2, XCircle, Clock, Download, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { type AttendanceRecord, MOCK_STUDENTS, type AttendanceStatus } from '../types';

interface TeacherDashboardProps {
  records: AttendanceRecord[];
  onMarkAttendance: (studentId: string, date: string, status: AttendanceStatus) => void;
  onExportCSV: (date: string) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ records, onMarkAttendance, onExportCSV }) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const dateStr = format(selectedDate, 'yyyy-MM-dd');

  const handlePrevDay = () => {
    const prev = new Date(selectedDate);
    prev.setDate(prev.getDate() - 1);
    setSelectedDate(prev);
  };

  const handleNextDay = () => {
    const next = new Date(selectedDate);
    next.setDate(next.getDate() + 1);
    setSelectedDate(next);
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
      
      {/* Dashboard Top Header */}
      <div className="glass-card dashboard-header">
        <div className="dashboard-title-area">
          <div className="icon-wrapper">
            <Users size={24} />
          </div>
          <div>
            <h2 className="dashboard-title">クラス名簿と出欠管理</h2>
            <p className="dashboard-subtitle">日々の出欠状況の管理と記録</p>
          </div>
        </div>

        <button onClick={() => onExportCSV(dateStr)} className="btn btn-outline download-btn">
          <Download size={16} />
          <span>名簿CSVをダウンロード</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="glass-card roster-section">
        {/* Date Selector Header */}
        <div className="date-selector">
          <button onClick={handlePrevDay} className="icon-btn">
            <ChevronLeft size={20} />
          </button>
          
          <div className="date-info">
            <h3 className="date-title">{format(selectedDate, 'yyyy年M月d日')}</h3>
            <span className="date-subtitle">{format(selectedDate, 'E', { locale: ja })}曜日</span>
          </div>

          <button 
            onClick={handleNextDay} 
            className="icon-btn" 
            disabled={dateStr === format(new Date(), 'yyyy-MM-dd')}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Students List */}
        <div className="table-container">
          <table className="roster-table">
            <thead>
              <tr>
                <th>生徒</th>
                <th>ステータス</th>
                <th className="text-center">操作</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_STUDENTS.map(student => {
                const record = records.find(r => r.studentId === student.id && r.date === dateStr);
                const status = record?.status || 'unmarked';

                return (
                  <tr key={student.id}>
                    <td>
                      <div className="student-cell">
                        <img src={student.avatarUrl} alt={student.name} className="table-avatar" />
                        <div>
                          <p className="student-name">{student.name}</p>
                          <p className="student-id">{student.studentId}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="status-cell">
                        {getStatusIcon(status)}
                        <span className={`status-label text-${status}`}>{getStatusText(status)}</span>
                      </div>
                    </td>
                    <td>
                      <div className="actions-cell">
                        <button 
                          onClick={() => onMarkAttendance(student.id, dateStr, 'present')}
                          className={`action-btn btn-present ${status === 'present' ? 'active' : ''}`}
                        >
                          出席
                        </button>
                        <button 
                          onClick={() => onMarkAttendance(student.id, dateStr, 'absent')}
                          className={`action-btn btn-absent ${status === 'absent' ? 'active' : ''}`}
                        >
                          欠席
                        </button>
                        <button 
                          onClick={() => onMarkAttendance(student.id, dateStr, 'late')}
                          className={`action-btn btn-late ${status === 'late' ? 'active' : ''}`}
                        >
                          遅刻
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
