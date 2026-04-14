import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

function MyReports() {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    fetch(`/api/items/my/${user.id}`)
      .then(r => r.json())
      .then(data => { setReports(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [user.id]);

  const filtered = activeTab === 'All' ? reports : reports.filter(r => r.type === activeTab);

  const statusColor = (s) => ({
    APPROVED:        'found',
    RETURNED:        'returned',
    REJECTED:        'lost',
    PENDING_APPROVAL:'pending',
  }[s] || '');

  return (
    <div>
      <div className="page-header">
        <h2>My Reports</h2>
        <p>Track all the items you've reported as lost or found.</p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {['All', 'LOST', 'FOUND'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: '8px 20px', borderRadius: '99px', border: '1px solid var(--border)',
            background: activeTab === tab ? 'var(--green)' : 'var(--card)',
            color: activeTab === tab ? '#fff' : 'var(--text-secondary)',
            cursor: 'pointer', fontSize: '13px', fontFamily: 'var(--font-body)',
            fontWeight: activeTab === tab ? 600 : 400, transition: 'all 0.2s ease'
          }}>
            {tab === 'All' ? 'All' : tab === 'LOST' ? 'Lost' : 'Found'}
          </button>
        ))}
      </div>

      {loading
        ? <div className="empty-state"><div className="empty-icon">⏳</div><h3>Loading your reports...</h3></div>
        : filtered.length === 0
          ? <div className="empty-state"><div className="empty-icon">📋</div><h3>No reports yet</h3><p>Items you report will appear here</p></div>
          : (
            <div className="table-card">
              <div className="table-header">
                <h3>Your Reports</h3>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{filtered.length} records</span>
              </div>
              <table>
                <thead><tr><th>Item</th><th>Type</th><th>Category</th><th>Location</th><th>Status</th></tr></thead>
                <tbody>
                  {filtered.map(r => (
                    <tr key={r.id}>
                      <td style={{ fontWeight: 500 }}>{r.title}</td>
                      <td><span className={`status-badge ${r.type === 'LOST' ? 'lost' : 'found'}`}>{r.type}</span></td>
                      <td style={{ color: 'var(--text-secondary)' }}>{r.category}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{r.location}</td>
                      <td><span className={`status-badge ${statusColor(r.status)}`}>{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
      }
    </div>
  );
}

export default MyReports;
