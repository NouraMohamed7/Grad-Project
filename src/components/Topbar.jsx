// src/components/Topbar.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/home':      'Dashboard',
  '/products':  'Products',
  '/orders':    'Orders',
  '/promos':    'Discount & Promos',
  '/requests':  'Custom Requests',
  '/chat':      'Chat',
  '/settings':  'Account Settings',
  '/analytics': 'Analytics',
};

export default function Topbar({ onMenuToggle }) {
  const location = useLocation();

  // TODO: the page title is computed but not shown in the topbar yet
  // eslint-disable-next-line no-unused-vars
  const currentTitle = Object.entries(pageTitles).find(([path]) => location.pathname.startsWith(path))?.[1] || 'Dashboard';

  return (
    <header className="topbar">
      {/* Mobile menu toggle */}
      <button className="menu-toggle" onClick={onMenuToggle} aria-label="Toggle menu">
        <i className="bi bi-list" />
      </button>

      {/* Search */}
      <div className="search-bar">
        <i className="bi bi-search search-icon" />
        <input type="text" placeholder="Search orders, products, or customers..." />
      </div>

      {/* Actions */}
    
    </header>
  );
}