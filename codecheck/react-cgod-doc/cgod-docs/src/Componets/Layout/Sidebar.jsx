import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const location = useLocation();

  const menuItems = [
    {
      title: 'Getting Started',
      items: [
        { name: 'Home', path: '/' },
        { name: 'Installation', path: '/installation' },
      ]
    },
    {
      title: 'Components',
      items: [
        { name: 'All Components', path: '/components' },
        { name: 'Buttons', path: '/components/buttons' },
        { name: 'Cards', path: '/components/cards' },
        { name: 'Forms', path: '/components/forms' },
        { name: 'Navigation', path: '/components/navigation' },
        { name: 'Alerts', path: '/components/alerts' },
        { name: 'Modals', path: '/components/modals' },
      ]
    },
    {
      title: 'Utilities',
      items: [
        { name: 'Layout', path: '/utilities/layout' },
        { name: 'Spacing', path: '/utilities/spacing' },
        { name: 'Typography', path: '/utilities/typography' },
        { name: 'Colors', path: '/utilities/colors' },
        { name: 'Borders', path: '/utilities/borders' },
      ]
    },
    {
      title: 'Examples',
      items: [
        { name: 'Landing Page', path: '/examples/landing' },
        { name: 'Dashboard', path: '/examples/dashboard' },
        { name: 'Login Page', path: '/examples/login' },
      ]
    }
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-title">Documentation</h2>
          <button 
            onClick={closeSidebar}
            className="btn btn-icon sidebar-close"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((section, index) => (
            <div key={index} className="sidebar-section">
              <h3 className="sidebar-section-title">{section.title}</h3>
              <ul className="sidebar-menu">
                {section.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <Link
                      to={item.path}
                      className={`sidebar-link ${
                        location.pathname === item.path ? 'active' : ''
                      }`}
                      onClick={closeSidebar}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="text-sm text-gray-500">v1.0.0</div>
          <a 
            href="https://github.com/cgodcss/cgod-css" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-primary-600 hover:text-primary-800"
          >
            GitHub
          </a>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;