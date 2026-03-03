import React from 'react';

const InstallationMethods = () => {
  const methods = [
    {
      id: 1,
      title: 'CDN',
      description: 'Quickest way to get started. Add our CDN link to your HTML file.',
      code: '<link rel="stylesheet" href="https://cdn.cgodcss.com/cgod.min.css">',
      icon: '🌐'
    },
    {
      id: 2,
      title: 'NPM',
      description: 'Install via package manager for better control and versioning.',
      code: 'npm install cgod-css',
      icon: '📦'
    },
    {
      id: 3,
      title: 'GitHub',
      description: 'Clone the repository for customization and development.',
      code: 'git clone https://github.com/cgodcss/cgod-css.git',
      icon: '🐙'
    }
  ];

  return (
    <section className="installation-methods section-padding">
      <div className="container">
        <div className="section-header text-center mb-12">
          <h2 className="section-title">Installation Methods</h2>
          <p className="section-subtitle">Choose the method that fits your workflow</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {methods.map((method) => (
            <div key={method.id} className="card card-hover">
              <div className="card-header">
                <span className="text-3xl mb-4">{method.icon}</span>
                <h3 className="card-title">{method.title}</h3>
              </div>
              <div className="card-body">
                <p className="text-gray-600 mb-4">{method.description}</p>
                <pre className="bg-gray-50 p-4 rounded-lg overflow-x-auto">
                  <code className="text-sm">{method.code}</code>
                </pre>
              </div>
              <div className="card-footer">
                <button className="btn btn-outline-primary w-full">
                  Copy Code
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstallationMethods;