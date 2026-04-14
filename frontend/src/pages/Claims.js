import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

function Claims() {
  const { user } = useAuth();
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/claims/my/${user.id}`)
      .then(r => r.json())
      .then(data => { setClaims(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [user.id]);

  const statusColor = (s) => ({ APPROVED: 'found', REJECTED: 'lost', PENDING: 'pending' }[s] || 'pending');

  return (
    <div>
      <div className="page-header">
        <h2>My Claims</h2>
        <p>Track the status of your submitted claims.</p>
      </div>

      {loading
        ? <div className="empty-state"><div className="empty-icon">⏳</div><h3>Loading claims...</h3></div>
        : claims.length === 0
          ? <div className="empty-state"><div className="empty-icon">◎</div><h3>No claims yet</h3><p>You have not submitted any claims yet</p></div>
          : (
            <div className="table-card">
              <div className="table-header">
                <h3>Your Claims</h3>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{claims.length} total</span>
              </div>
              <table>
                <thead><tr><th>Item</th><th>Message</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {claims.map(c => (
                    <tr key={c.id}>
                      <td style={{ fontWeight: 500 }}>{c.item?.title}</td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                        {c.message?.length > 50 ? c.message.substring(0, 50) + '...' : c.message}
                      </td>
                      <td><span className={`status-badge ${statusColor(c.status)}`}>{c.status}</span></td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{c.createdAt?.split('T')[0]}</td>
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

export default Claims;
