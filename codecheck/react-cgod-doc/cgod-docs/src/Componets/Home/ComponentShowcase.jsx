import React from 'react';
import { Link } from 'react-router-dom';

const ComponentShowcase = () => {
  const components = [
    {
      name: 'Buttons',
      description: 'Various button styles with different states',
      icon: '🔘',
      link: '/components/buttons'
    },
    {
      name: 'Cards',
      description: 'Flexible card components for content display',
      icon: '🃏',
      link: '/components/cards'
    },
    {
      name: 'Forms',
      description: 'Form elements with validation styles',
      icon: '📝',
      link: '/components/forms'
    },
    {
      name: 'Navigation',
      description: 'Navbars, menus and navigation components',
      icon: '🧭',
      link: '/components/navigation'
    },
    {
      name: 'Alerts',
      description: 'Notification and alert components',
      icon: '⚠️',
      link: '/components/alerts'
    },
    {
      name: 'Grid System',
      description: 'Responsive grid and layout utilities',
      icon: '📐',
      link: '/utilities/layout'
    }
  ];

  return (
    <section className="component-showcase section-padding bg-gray-50">
      <div className="container">
        <div className="section-header text-center mb-12">
          <h2 className="section-title">Components & Utilities</h2>
          <p className="section-subtitle">Browse our collection of ready-to-use components</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {components.map((component, index) => (
            <Link 
              key={index} 
              to={component.link}
              className="group block p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 hover:border-primary-100"
            >
              <div className="flex items-start space-x-4">
                <span className="text-2xl">{component.icon}</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 mb-2">
                    {component.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {component.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/components" className="btn btn-primary">
            View All Components
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ComponentShowcase;