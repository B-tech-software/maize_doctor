import React, { useState } from 'react';

// src/components/Navbar.jsx
export default function Navbar({ onToggleSidebar }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="navbar"
      style={{
        background: 'linear-gradient(90deg, #11998e, #38ef7d)',
        padding: '0.6rem 1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: '#0b0c10',
        fontWeight: '700',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        flexWrap: 'wrap',
      }}
    >
      {/* Left section: sidebar toggle + app name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        <button
          onClick={onToggleSidebar}
          style={{
            fontSize: '1.6rem',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            color: '#0b0c10',
          }}
          aria-label="Toggle Sidebar"
        >
          ☰
        </button>
        <span style={{ fontSize: '1.2rem' }}>🌽 Maize_Doctor</span>
      </div>

      {/* Mobile menu toggle */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          fontSize: '1.4rem',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#0b0c10',
        }}
      >
        ☰
      </button>

      {/* Right section: links & login/signup */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.8rem',
          flexDirection: 'row',
        }}
        className={`menu-items ${menuOpen ? 'open' : ''}`}
      >
        <a
          href="#how-to-use"
          style={{
            color: '#0b0c10',
            textDecoration: 'none',
            fontWeight: '600',
          }}
        >
          How to Use
        </a>
        <button
          style={{
            background: '#0b0c10',
            color: '#38ef7d',
            border: 'none',
            borderRadius: '6px',
            padding: '0.4rem 0.9rem',
            cursor: 'pointer',
            fontWeight: '700',
          }}
        >
          Login / Signup
        </button>
      </div>

      {/* Responsive CSS */}
      <style jsx>{`
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: block;
          }
          .menu-items {
            display: ${menuOpen ? 'flex' : 'none'};
            flex-direction: column;
            width: 100%;
            margin-top: 0.5rem;
            gap: 0.5rem;
          }
        }
      `}</style>
    </nav>
  );
}
