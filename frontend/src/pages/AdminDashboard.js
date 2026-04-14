import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/StatCard';

function AdminDashboard({ setCurrentPage }) {
  const { user } = useAuth();
  const [allItems, setAllItems]         = useState([]);
  const [pendingItems, setPendingItems] = useState([]);
  const [pendingClaims, setPendingClaims] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [activeTab, setActiveTab]       = useState('All');
  const [section, setSection]           = useState('items'); // 'items' | 'pending' | 'claims'

  const fetchAll = useCallback(() => {
    setLoading(true);
    Promise.all([
      fetch('/api/items/all').then(r => r.json()),
      fetch('/api/items/pending').then(r => r.json()),
      fetch('/api/claims/pending').then(r => r.json()),
    ]).then(([all, pending, claims]) => {
      setAllItems(all);
      setPendingItems(pending);
      setPendingClaims(claims);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const approveItem  = async (id) => { await fetch(`/api/items/approve/${id}`,  { method: 'PUT' }); fetchAll(); };
  const rejectItem   = async (id) => { await fetch(`/api/items/reject/${id}`,   { method: 'PUT' }); fetchAll(); };
  const approveClaim = async (id) => { await fetch(`/api/claims/approve/${id}`, { method: 'PUT' }); fetchAll(); };
  const rejectClaim  = async (id) => { await fetch(`/api/claims/reject/${id}`,  { method: 'PUT' }); fetchAll(); };

  const stats = {
    totalLost:  allItems.filter(i => i.type === 'LOST').length,
    totalFound: allItems.filter(i => i.type === 'FOUND').length,
    returned:   allItems.filter(i => i.status === 'RETURNED').length,
    total:      allItems.length,
  };

  const filteredItems =
    activeTab === 'All'      ? allItems :
    activeTab === 'RETURNED' ? allItems.filter(i => i.status === 'RETURNED') :
                               allItems.filter(i => i.type === activeTab);

  const statusColor = (s) => ({ APPROVED: 'found', RETURNED: 'returned', REJECTED: 'lost', PENDING_APPROVAL: 'pending', PENDING: 'pending' }[s] || '');

  const btnStyle = (active) => ({
    padding: '8px 18px', borderRadius: '99px', border: '1px solid var(--border)',
    background: active ? 'var(--green)' : 'var(--card)',
    color: active ? '#fff' : 'var(--text-secondary)',
    cursor: 'pointer', fontSize: '13px', fontFamily: 'var(--font-body)',
    fontWeight: active ? 600 : 400, transition: 'all 0.2s ease'
  });

  return (
    <div>
      <div className="page-header">
        <h2>Admin Dashboard 🔐</h2>
        <p>Welcome back, {user?.fullName}. Full campus overview.</p>
      </div>

      <div className="stats-grid">
        <StatCard icon="📦" value={loading ? '...' : stats.totalLost}  label="Total Lost Items" />
        <StatCard icon="✅" value={loading ? '...' : stats.totalFound} label="Total Found Items" />
        <StatCard icon="🔄" value={loading ? '...' : stats.returned}   label="Items Returned" />
        <StatCard icon="📊" value={loading ? '...' : stats.total}      label="Total Reports" />
      </div>

      {/* Section tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <button style={btnStyle(section === 'items')}   onClick={() => setSection('items')}>All Items ({allItems.length})</button>
        <button style={btnStyle(section === 'pending')} onClick={() => setSection('pending')}>Pending Items ({pendingItems.length})</button>
        <button style={btnStyle(section === 'claims')}  onClick={() => setSection('claims')}>Pending Claims ({pendingClaims.length})</button>
      </div>

      {/* ── ALL ITEMS ── */}
      {section === 'items' && (
        <div className="table-card">
          <div className="table-header">
            <h3>All Campus Reports</h3>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{filteredItems.length} records</span>
          </div>
          <div style={{ display: 'flex', gap: '8px', padding: '0 24px 16px', flexWrap: 'wrap' }}>
            {['All', 'LOST', 'FOUND', 'RETURNED'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                padding: '6px 16px', borderRadius: '99px', border: '1px solid var(--border)',
                background: activeTab === tab ? 'var(--green)' : 'var(--card)',
                color: activeTab === tab ? '#fff' : 'var(--text-secondary)',
                cursor: 'pointer', fontSize: '12px', fontFamily: 'var(--font-body)',
                fontWeight: activeTab === tab ? 600 : 400, transition: 'all 0.2s ease'
              }}>{tab}</button>
            ))}
          </div>
          {loading
            ? <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</div>
            : filteredItems.length === 0
              ? <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>No records found</div>
              : (
                <table>
                  <thead><tr><th>Item</th><th>Reported By</th><th>Category</th><th>Location</th><th>Type</th><th>Status</th><th>Date</th></tr></thead>
                  <tbody>
                    {filteredItems.map(item => (
                      <tr key={item.id}>
                        <td style={{ fontWeight: 500 }}>{item.title}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>{item.reportedBy?.fullName || 'Unknown'}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>{item.category}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>{item.location}</td>
                        <td><span className={`status-badge ${item.type === 'LOST' ? 'lost' : 'found'}`}>{item.type}</span></td>
                        <td><span className={`status-badge ${statusColor(item.status)}`}>{item.status}</span></td>
                        <td style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{item.createdAt?.split('T')[0]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
          }
        </div>
      )}

      {/* ── PENDING ITEMS ── */}
      {section === 'pending' && (
        <div className="table-card">
          <div className="table-header">
            <h3>Items Waiting for Approval</h3>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{pendingItems.length} pending</span>
          </div>
          {loading
            ? <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</div>
            : pendingItems.length === 0
              ? <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>No pending items 🎉</div>
              : (
                <table>
                  <thead><tr><th>Item</th><th>Reported By</th><th>Type</th><th>Category</th><th>Location</th><th>Action</th></tr></thead>
                  <tbody>
                    {pendingItems.map(item => (
                      <tr key={item.id}>
                        <td style={{ fontWeight: 500 }}>
                          {item.title}
                          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                            {item.description?.substring(0, 40)}{item.description?.length > 40 ? '...' : ''}
                          </div>
                        </td>
                        <td style={{ color: 'var(--text-secondary)' }}>{item.reportedBy?.fullName}</td>
                        <td><span className={`status-badge ${item.type === 'LOST' ? 'lost' : 'found'}`}>{item.type}</span></td>
                        <td style={{ color: 'var(--text-secondary)' }}>{item.category}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>{item.location}</td>
                        <td>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => approveItem(item.id)} style={{ padding: '5px 12px', background: 'var(--green)', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontFamily: 'var(--font-body)' }}>✓ Approve</button>
                            <button onClick={() => rejectItem(item.id)}  style={{ padding: '5px 12px', background: 'var(--red)',   color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontFamily: 'var(--font-body)' }}>✕ Reject</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
          }
        </div>
      )}

      {/* ── PENDING CLAIMS ── */}
      {section === 'claims' && (
        <div className="table-card">
          <div className="table-header">
            <h3>Claims Waiting for Approval</h3>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{pendingClaims.length} pending</span>
          </div>
          {loading
            ? <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</div>
            : pendingClaims.length === 0
              ? <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>No pending claims 🎉</div>
              : (
                <table>
                  <thead><tr><th>Item</th><th>Claimed By</th><th>Message</th><th>Date</th><th>Action</th></tr></thead>
                  <tbody>
                    {pendingClaims.map(claim => (
                      <tr key={claim.id}>
                        <td style={{ fontWeight: 500 }}>{claim.item?.title}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>
                          {claim.claimedBy?.fullName}
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{claim.claimedBy?.email}</div>
                        </td>
                        <td style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                          {claim.message?.length > 60 ? claim.message.substring(0, 60) + '...' : claim.message}
                        </td>
                        <td style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{claim.createdAt?.split('T')[0]}</td>
                        <td>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => approveClaim(claim.id)} style={{ padding: '5px 12px', background: 'var(--green)', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontFamily: 'var(--font-body)' }}>✓ Approve</button>
                            <button onClick={() => rejectClaim(claim.id)}  style={{ padding: '5px 12px', background: 'var(--red)',   color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontFamily: 'var(--font-body)' }}>✕ Reject</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
          }
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
