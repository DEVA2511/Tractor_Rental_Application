import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Components
import HomePage from './Pages/HomePage';


import InstallationPage from './Pages/InstallationPage';

import Sidebar from './Componets/Layout/Sidebar';
import { ExamplesPage } from './Pages/ExamplesPage';
import Header from './Componets/Layout/Header';
import ComponentsPage from './Pages/ComponentsPage';
import Footer from './Componets/Layout/Footer';

// Pages


function App() {
  const [theme, setTheme] = useState('light');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('cgod-theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('cgod-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Toggle sidebar
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Router>
      <div className="app" data-theme={theme}>
        <Header 
          theme={theme} 
          toggleTheme={toggleTheme} 
          toggleSidebar={toggleSidebar}
        />
        
        <div className="main-layout">
          <Sidebar 
            isOpen={sidebarOpen} 
            closeSidebar={() => setSidebarOpen(false)}
          />
          
          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/installation" element={<InstallationPage />} />
              <Route path="/components" element={<ComponentsPage />} />
              <Route path="/components/:component" element={<ComponentsPage />} />
              {/* <Route path="/utilities" element={<UtilitiesPage />} />
              <Route path="/utilities/:utility" element={<UtilitiesPage />} /> */}
              <Route path="/examples" element={<ExamplesPage />} />
              <Route path="/examples/:example" element={<ExamplesPage />} />
            </Routes>
          </main>
        </div>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;