import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ theme, toggleTheme, toggleSidebar }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Mobile menu button */}
          <button 
            className="btn btn-icon md:hidden"
            onClick={toggleSidebar}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo */}
          <Link to="/" className="header-logo">
            <span className="logo-text">Cgod CSS</span>
            <span className="logo-version">v1.0.0</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="header-nav hidden md:flex">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/installation" className="nav-link">Installation</Link>
            <Link to="/components" className="nav-link">Components</Link>
            <Link to="/examples" className="nav-link">Examples</Link>
            <div className="nav-dropdown">
              <button className="nav-link">Utilities</button>
              <div className="dropdown-menu">
                <Link to="/utilities/spacing" className="dropdown-item">Spacing</Link>
                <Link to="/utilities/layout" className="dropdown-item">Layout</Link>
                <Link to="/utilities/typography" className="dropdown-item">Typography</Link>
              </div>
            </div>
          </nav>

          {/* Theme toggle and GitHub */}
          <div className="header-actions">
            <button 
              onClick={toggleTheme}
              className="btn btn-icon"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>

            <a 
              href="https://github.com/cgodcss/cgod-css" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-icon"
              aria-label="GitHub repository"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;