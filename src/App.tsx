import { useState, useEffect } from 'react';
import { app } from '@microsoft/teams-js';
import { TeacherDashboard } from './components/TeacherDashboard';
import { StudentView } from './components/StudentView';
import { useAttendance } from './hooks/useAttendance';
import { MOCK_STUDENTS } from './types';
import './index.css';

function App() {
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [currentUser, setCurrentUser] = useState(MOCK_STUDENTS[0]);
  const { records, markAttendance, exportToCSV, getAttendanceForStudent } = useAttendance();

  useEffect(() => {
    app.initialize().then(() => {
      console.log("Teams App Initialized");
    }).catch(err => console.log("Running outside of Teams (Dev Mode):", err));
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <div className="brand">
            <div className="brand-icon">T</div>
            <h1 className="brand-title">Teams出欠管理</h1>
          </div>
          
          <div className="role-switcher">
            <button 
              onClick={() => setRole('student')}
              className={`role-btn ${role === 'student' ? 'active' : ''}`}
            >
              生徒用画面
            </button>
            <button 
              onClick={() => setRole('teacher')}
              className={`role-btn ${role === 'teacher' ? 'active' : ''}`}
            >
              教師用画面
            </button>
          </div>
          
          {role === 'student' && (
            <select 
              className="user-select"
              value={currentUser.id}
              onChange={(e) => setCurrentUser(MOCK_STUDENTS.find(s => s.id === e.target.value)!)}
            >
              {MOCK_STUDENTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          )}
        </div>
      </header>

      <main className="app-main">
        {role === 'student' ? (
          <StudentView 
            studentId={currentUser.id} 
            records={getAttendanceForStudent(currentUser.id)}
            onMarkAttendance={markAttendance}
          />
        ) : (
          <TeacherDashboard 
            records={records}
            onMarkAttendance={markAttendance}
            onExportCSV={exportToCSV}
          />
        )}
      </main>
    </div>
  );
}

export default App;
