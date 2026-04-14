import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

function BrowseItems() {
  const { user } = useAuth();
  const [items, setItems]               = useState([]);
  const [search, setSearch]             = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [loading, setLoading]           = useState(true);
  const [claimItem, setClaimItem]       = useState(null);
  const [claimMessage, setClaimMessage] = useState('');
  const [claimLoading, setClaimLoading] = useState(false);
  const [claimSuccess, setClaimSuccess] = useState(false);

  const fetchItems = () => {
    fetch('/api/items/approved')
      .then(r => r.json())
      .then(data => { setItems(data.filter(i => i.status !== 'RETURNED')); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchItems(); }, []);

  const handleClaim = async () => {
    if (!claimMessage.trim()) return;
    setClaimLoading(true);
    try {
      const res = await fetch(
        `/api/claims/submit?itemId=${claimItem.id}&userId=${user.id}&message=${encodeURIComponent(claimMessage)}`,
        { method: 'POST' }
      );
      if (res.ok) {
        setClaimSuccess(true);
        setClaimMessage('');
        setTimeout(() => { setClaimItem(null); setClaimSuccess(false); fetchItems(); }, 2000);
      }
    } catch {
      console.error('Claim error');
    } finally {
      setClaimLoading(false);
    }
  };

  const filtered = items.filter(i => {
    const matchSearch = i.title.toLowerCase().includes(search.toLowerCase()) ||
                        (i.location || '').toLowerCase().includes(search.toLowerCase());
    return matchSearch
      && (statusFilter === 'All' || i.type === statusFilter)
      && (categoryFilter === 'All' || i.category === categoryFilter);
  });

  return (
    <div>
      <div className="page-header">
        <h2>Browse Items</h2>
        <p>{loading ? 'Loading...' : `${filtered.length} active items on campus`}</p>
      </div>

      <div className="browse-controls">
        <input className="search-input" placeholder="Search by name or location..." value={search} onChange={e => setSearch(e.target.value)} />
        <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="All">All Types</option>
          <option value="LOST">Lost</option>
          <option value="FOUND">Found</option>
        </select>
        <select className="filter-select" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
          <option value="All">All Categories</option>
          {['Electronics','Accessories','Documents','Books','Keys','Clothing','Other'].map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {loading
        ? <div className="empty-state"><div className="empty-icon">⏳</div><h3>Loading items...</h3></div>
        : filtered.length === 0
          ? <div className="empty-state"><div className="empty-icon">🔍</div><h3>No items found</h3><p>Try adjusting your filters</p></div>
          : (
            <div className="items-grid">
              {filtered.map(item => (
                <div key={item.id} className="item-card">
                  <div className="item-card-image">{item.imagePath ? '🖼️' : '📦'}</div>
                  <div className="item-card-body">
                    <div className="item-card-title">{item.title}</div>
                    <div className="item-card-location"><span>📍</span>{item.location}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {item.description?.length > 60 ? item.description.substring(0, 60) + '...' : item.description}
                    </div>
                    <div className="item-card-footer">
                      <span className={`status-badge ${item.type === 'LOST' ? 'lost' : 'found'}`}>{item.type}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.category}</span>
                    </div>
                    {item.reportedBy?.id !== user.id
                      ? <button className="btn-primary" style={{ width: '100%', marginTop: '12px', padding: '9px' }}
                          onClick={() => { setClaimItem(item); setClaimMessage(''); setClaimSuccess(false); }}>
                          Claim This Item
                        </button>
                      : <div style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', padding: '6px', background: 'var(--bg)', borderRadius: '6px' }}>
                          📌 You reported this
                        </div>
                    }
                  </div>
                </div>
              ))}
            </div>
          )
      }

      {/* Claim modal */}
      {claimItem && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999, padding: '24px', backdropFilter: 'blur(4px)' }}>
          <div style={{ background: 'var(--card)', borderRadius: '20px', padding: '32px', width: '100%', maxWidth: '480px' }}>
            {claimSuccess ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
                <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Claim Submitted!</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Your claim for <strong>{claimItem.title}</strong> is pending admin approval.</p>
              </div>
            ) : (
              <>
                <h3 style={{ fontSize: '18px', marginBottom: '6px' }}>Claim: {claimItem.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>Explain why this item belongs to you. Be specific.</p>
                <div className="form-group">
                  <label className="form-label">Your Message *</label>
                  <textarea className="form-textarea" value={claimMessage} onChange={e => setClaimMessage(e.target.value)} placeholder="e.g. This is my laptop, it has a sticker of a cat on the back..." style={{ minHeight: '110px' }} />
                </div>
                <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                  <button className="btn-primary" style={{ flex: 1 }} onClick={handleClaim} disabled={claimLoading || !claimMessage.trim()}>
                    {claimLoading ? 'Submitting...' : 'Submit Claim'}
                  </button>
                  <button className="btn-secondary" onClick={() => setClaimItem(null)}>Cancel</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default BrowseItems;
