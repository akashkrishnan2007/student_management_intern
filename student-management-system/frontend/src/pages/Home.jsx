import { useState, useEffect } from 'react';
import { Users, UserCheck, Building2, Venus } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import studentService from '../services/studentService';
import '../styles/dashboard.css';

function Home() {
  const [stats, setStats] = useState(null);
  const [recentStudents, setRecentStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [statsRes, studentsRes] = await Promise.all([
        studentService.getStats(),
        studentService.getAllStudents(),
      ]);
      setStats(statsRes.data);
      const sorted = [...studentsRes.data].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setRecentStudents(sorted.slice(0, 5));
    } catch (err) {
      setError('Failed to load dashboard data. Is the backend running?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-state"><p>Loading dashboard...</p></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="loading-state"><p style={{ color: 'red' }}>{error}</p></div>
      </div>
    );
  }

  const departments = Object.keys(stats.studentsByDepartment || {});

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome to Student Management System</p>
      </div>

      <div className="dashboard-grid">
        <DashboardCard
          icon={Users}
          title="Total Students"
          value={stats.totalStudents}
          subtitle="All registered students"
          color="#8b5cf6"
        />
        <DashboardCard
          icon={UserCheck}
          title="Male Students"
          value={stats.maleStudents}
          subtitle="Male enrolled"
          color="#10b981"
        />
        <DashboardCard
          icon={Venus}
          title="Female Students"
          value={stats.femaleStudents}
          subtitle="Female enrolled"
          color="#ec4899"
        />
        <DashboardCard
          icon={Building2}
          title="Departments"
          value={stats.totalDepartments}
          subtitle="Academic departments"
          color="#3b82f6"
        />
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2 className="section-title">Department Statistics</h2>
          <div className="stats-cards">
            {departments.length === 0 ? (
              <p className="empty-message">No department data yet</p>
            ) : (
              departments.map((dept) => (
                <div key={dept} className="stat-card">
                  <div className="stat-label">{dept}</div>
                  <div className="stat-value">{stats.studentsByDepartment[dept]}</div>
                  <div className="stat-bar">
                    <div
                      className="stat-bar-fill"
                      style={{
                        width: `${(stats.studentsByDepartment[dept] / stats.totalStudents) * 100}%`,
                        backgroundColor: '#8b5cf6',
                      }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="dashboard-section">
          <h2 className="section-title">Recently Added Students</h2>
          <div className="recent-students">
            {recentStudents.length === 0 ? (
              <p className="empty-message">No students added yet</p>
            ) : (
              <div className="recent-list">
                {recentStudents.map((student) => (
                  <div key={student.id} className="recent-item">
                    <div className="recent-avatar">
                      {student.fullName.charAt(0).toUpperCase()}
                    </div>
                    <div className="recent-info">
                      <div className="recent-name">{student.fullName}</div>
                      <div className="recent-details">
                        {student.rollNumber} • {student.department} • Year {student.year}
                      </div>
                    </div>
                    <div className="recent-date">
                      {student.createdAt
                        ? new Date(student.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })
                        : '—'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
