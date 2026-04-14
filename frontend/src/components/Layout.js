import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

function Layout({ currentPage, setCurrentPage, children, user, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-layout">
      <Navbar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(p => !p)} />
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'visible' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onClose={() => setSidebarOpen(false)}
        isOpen={sidebarOpen}
        user={user}
        onLogout={onLogout}
      />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default Layout;
