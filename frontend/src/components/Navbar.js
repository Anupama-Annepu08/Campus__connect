import React from 'react';

function Navbar({ isOpen, onToggle }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">CampusConnect</div>
      <button className="navbar-toggle" onClick={onToggle}>
        {isOpen ? '✕' : '☰'}
      </button>
    </nav>
  );
}

export default Navbar;
