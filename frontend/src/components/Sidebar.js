import React from 'react';

const navItems = [
  { id: 'dashboard',    label: 'Dashboard',    icon: '⊞' },
  { id: 'browse',       label: 'Browse Items', icon: '◫' },
  { id: 'report-lost',  label: 'Report Lost',  icon: '✕' },
  { id: 'report-found', label: 'Report Found', icon: '✓' },
  { id: 'my-reports',   label: 'My Reports',   icon: '≡' },
  { id: 'claims',       label: 'My Claims',    icon: '◎' },
];

const adminItems = [
  { id: 'dashboard',  label: 'Dashboard',    icon: '⊞' },
  { id: 'browse',     label: 'Browse Items', icon: '◫' },
  { id: 'my-reports', label: 'All Reports',  icon: '≡' },
];

function Sidebar({ currentPage, setCurrentPage, onClose, isOpen, user, onLogout }) {
  const items = user?.role === 'ADMIN' ? adminItems : navItems;

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-brand">
        <h1>Campus<span>Connect</span></h1>
        <p>Lost & Found</p>
      </div>

      <div style={{
        padding: '11px 13px', marginBottom: '6px',
        background: 'rgba(255,255,255,0.05)', borderRadius: '8px',
        border: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div style={{ fontSize: '13px', fontWeight: 500, color: 'rgba(255,255,255,0.85)' }}>
          {user?.fullName}
        </div>
        <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', marginTop: '2px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          {user?.role}
        </div>
      </div>

      <span className="sidebar-section-label">Navigation</span>

      {items.map(item => (
        <button
          key={item.id}
          className={`sidebar-nav-item ${currentPage === item.id ? 'active' : ''}`}
          onClick={() => { setCurrentPage(item.id); if (onClose) onClose(); }}
        >
          <span className="nav-icon">{item.icon}</span>
          {item.label}
        </button>
      ))}

      <div className="sidebar-footer">
        <button
          onClick={onLogout}
          style={{
            background: 'none', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '6px', padding: '8px 14px', fontSize: '13px',
            color: 'rgba(255,255,255,0.4)', cursor: 'pointer',
            fontFamily: 'var(--font-body)', width: '100%', textAlign: 'left',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
        >
          ← Logout
        </button>
        <p style={{ marginTop: '10px', fontSize: '11px' }}>v1.0.0 · CampusConnect</p>
      </div>
    </aside>
  );
}

export default Sidebar;
