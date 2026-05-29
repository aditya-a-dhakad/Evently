// Navbar.jsx
import React from 'react';
import { Home, Map, Bookmark, User } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">Evently</div>
      
      <div className="navbar-nav">
        <a className="nav-link">
          <Home size={18} /> Home
        </a>
        <a className="nav-link">
          <Map size={18} /> Map View
        </a>
        <a className="nav-link">
          <Bookmark size={18} /> Saved
        </a>
        <button className="profile-btn" aria-label="Profile">
          <User size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;