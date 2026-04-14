import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/StatCard';

function Dashboard({ setCurrentPage }) {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalLost: 0, totalFound: 0, returned: 0, pending: 0 });
  const [recentItems, setRecentItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/items/approved')
      .then(r => r.json())
      .then(data => {
        setStats(p => ({
          ...p,
          totalLost: data.filter(i => i.type === 'LOST').length,
          totalFound: data.filter(i => i.type === 'FOUND').length,
          returned: data.filter(i => i.status === 'RETURNED').length,
        }));
        setRecentItems(data.slice(0, 5));
        setLoading(false);
      })
      .catch(() => setLoading(false));

    fetch('/api/claims/pending')
      .then(r => r.json())
      .then(data => setStats(p => ({ ...p, pending: data.length })))
      .catch(() => {});
  }, []);

  const quickActions = [
    { label: '📦 Report a Lost Item', page: 'report-lost' },
    { label: '✅ Report a Found Item', page: 'report-found' },
    { label: '🔍 Browse All Items',    page: 'browse' },
    { label: '📋 View My Reports',     page: 'my-reports' },
  ];

  return (
    <div>
      <div className="page-header">
        <h2>Good morning, {user?.fullName} 👋</h2>
        <p>Here's what's happening on campus today.</p>
      </div>

      <div className="stats-grid">
        <StatCard icon="📦" value={loading ? '...' : stats.totalLost}  label="Total Lost Items" />
        <StatCard icon="✅" value={loading ? '...' : stats.totalFound} label="Found Items" />
        <StatCard icon="🔄" value={loading ? '...' : stats.returned}   label="Returned Items" />
        <StatCard icon="⏳" value={loading ? '...' : stats.pending}    label="Pending Claims" />
      </div>

      <div className="dashboard-grid">
        <div className="table-card">
          <div className="table-header">
            <h3>Recent Items</h3>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Latest approved</span>
          </div>
          {recentItems.length === 0
            ? <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px' }}>No items yet — be the first to report one!</div>
            : (
              <table><thead><tr><th>Item</th><th>Location</th><th>Type</th></tr></thead>
                <tbody>
                  {recentItems.map(item => (
                    <tr key={item.id}>
                      <td>
                        <div style={{ fontWeight: 500 }}>{item.title}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.category}</div>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>{item.location}</td>
                      <td><span className={`status-badge ${item.type === 'LOST' ? 'lost' : 'found'}`}>{item.type}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          }
        </div>

        <div className="table-card">
          <div className="table-header"><h3>Quick Actions</h3></div>
          <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>What would you like to do today?</div>
            {/* FIX: setCurrentPage is now properly passed and called */}
            {quickActions.map(action => (
              <div
                key={action.page}
                onClick={() => setCurrentPage && setCurrentPage(action.page)}
                style={{
                  padding: '12px 16px', background: 'var(--bg)', borderRadius: '8px',
                  border: '1.5px solid var(--border-light)', cursor: 'pointer',
                  fontSize: '14px', color: 'var(--text-primary)', transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--green)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-light)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                {action.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
