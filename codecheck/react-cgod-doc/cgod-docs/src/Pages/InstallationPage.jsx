import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CodeBlock from '../Componets/UI/CodeBlock';


const InstallationPage = () => {
  const [activeTab, setActiveTab] = useState('cdn');

  const tabs = [
    { id: 'cdn', label: 'CDN', icon: '🌐' },
    { id: 'npm', label: 'npm', icon: '📦' },
    { id: 'yarn', label: 'Yarn', icon: '🧶' },
    { id: 'vite', label: 'Vite', icon: '⚡' },
  ];

  const tabContent = {
    cdn: {
      code: `<!-- Production -->
<link rel="stylesheet" 
      href="https://cdn.jsdelivr.net/npm/cgod-css@latest/dist/cgod.min.css">

<!-- Development -->
<link rel="stylesheet" 
      href="https://cdn.jsdelivr.net/npm/cgod-css@latest/dist/cgod.css">`,
      description: 'The fastest way to get started. Add the CDN link to your HTML file and start using Cgod CSS classes immediately.'
    },
    npm: {
      code: `npm install cgod-css`,
      description: 'Install via npm for projects using build tools like Webpack, Rollup, or Parcel.'
    },
    yarn: {
      code: `yarn add cgod-css`,
      description: 'Install via Yarn for projects using the Yarn package manager.'
    },
    vite: {
      code: `# Create Vite project
npm create vite@latest my-app -- --template vanilla
cd my-app

# Install Cgod CSS
npm install cgod-css

# Import in main.js
import 'cgod-css/dist/cgod.css';`,
      description: 'Complete setup guide for Vite projects with automatic hot reload.'
    }
  };

  return (
    <div className="installation-page">
      <div className="page-header">
        <h1 className="page-title">Installation</h1>
        <p className="page-description">
          Get started with Cgod CSS in your project. Choose your preferred installation method.
        </p>
      </div>

      <div className="container">
        {/* Installation Methods */}
        <section className="installation-section">
          <h2 className="section-title">Choose Your Method</h2>
          
          <div className="tab-container">
            <div className="tab-buttons">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="tab-icon">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
            
            <div className="tab-content">
              {Object.entries(tabContent).map(([id, content]) => (
                <div 
                  key={id} 
                  className={`tab-pane ${activeTab === id ? 'active' : ''}`}
                >
                  <CodeBlock code={content.code} language={id === 'vite' ? 'bash' : 'html'} />
                  <p className="tab-description">{content.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Start */}
        <section className="quickstart-section">
          <h2 className="section-title">Quick Start</h2>
          
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Create HTML File</h3>
                <p>Create a new <code>index.html</code> file in your project directory.</p>
                <CodeBlock 
                  code="touch index.html" 
                  language="bash" 
                  title="Terminal"
                />
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Add Cgod CSS</h3>
                <p>Include Cgod CSS using the CDN link in the <code>&lt;head&gt;</code> section.</p>
                <CodeBlock 
                  code={`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Cgod Page</title>
    <link rel="stylesheet" 
          href="https://cdn.jsdelivr.net/npm/cgod-css@latest/dist/cgod.min.css">
</head>
<body>
    <!-- Your content here -->
</body>
</html>`}
                  language="html"
                  title="HTML"
                />
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Add Content with Cgod Classes</h3>
                <p>Use Cgod CSS utility classes to style your content.</p>
                <CodeBlock 
                  code={`<body class="bg-gray-50">
    <div class="container mx-auto py-12">
        <h1 class="text-4xl font-bold text-primary mb-4">
            Hello, Cgod CSS!
        </h1>
        <p class="text-lg text-gray-600 mb-8">
            You've successfully installed Cgod CSS. 
            Start building amazing interfaces!
        </p>
        <div class="flex gap-4">
            <button class="btn btn-primary">
                Get Started
            </button>
            <button class="btn btn-outline-primary">
                Learn More
            </button>
        </div>
    </div>
</body>`}
                  language="html"
                  title="HTML"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Framework Integration */}
        <section className="frameworks-section">
          <h2 className="section-title">Framework Integration</h2>
          
          <div className="frameworks-grid">
            <div className="framework-card">
              <div className="framework-icon">⚛️</div>
              <h3>React</h3>
              <p>Install with npm and import in your React app.</p>
              <CodeBlock 
                code={`npm install cgod-css

// In your main entry file
import 'cgod-css/dist/cgod.min.css';`}
                language="bash"
                title="React"
              />
              <Link to="/examples/react" className="btn btn-sm btn-outline-primary mt-3">
                View React Examples →
              </Link>
            </div>
            
            <div className="framework-card">
              <div className="framework-icon">🅰️</div>
              <h3>Angular</h3>
              <p>Add to angular.json or import directly.</p>
              <CodeBlock 
                code={`npm install cgod-css

// In angular.json
"styles": [
  "node_modules/cgod-css/dist/cgod.min.css"
]`}
                language="json"
                title="Angular"
              />
              <Link to="/examples/angular" className="btn btn-sm btn-outline-primary mt-3">
                View Angular Examples →
              </Link>
            </div>
            
            <div className="framework-card">
              <div className="framework-icon">✨</div>
              <h3>Vue.js</h3>
              <p>Import in your main.js file.</p>
              <CodeBlock 
                code={`npm install cgod-css

// In main.js
import 'cgod-css/dist/cgod.min.css';
import { createApp } from 'vue';`}
                language="javascript"
                title="Vue.js"
              />
              <Link to="/examples/vue" className="btn btn-sm btn-outline-primary mt-3">
                View Vue Examples →
              </Link>
            </div>
          </div>
        </section>

        {/* Next Steps */}
        <section className="next-steps-section">
          <h2 className="section-title">What's Next?</h2>
          
          <div className="next-steps-grid">
            <Link to="/components" className="next-step-card">
              <div className="next-step-icon">🎨</div>
              <h3>Learn Components</h3>
              <p>Explore pre-built components like buttons, cards, and forms.</p>
              <span className="next-step-link">
                Get Started →
              </span>
            </Link>
            
            <Link to="/utilities" className="next-step-card">
              <div className="next-step-icon">🛠️</div>
              <h3>Master Utilities</h3>
              <p>Learn how to use spacing, colors, layout, and typography utilities.</p>
              <span className="next-step-link">
                Learn More →
              </span>
            </Link>
            
            <Link to="/examples" className="next-step-card">
              <div className="next-step-icon">💻</div>
              <h3>View Examples</h3>
              <p>See complete examples of landing pages, dashboards, and more.</p>
              <span className="next-step-link">
                View Examples →
              </span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default InstallationPage;