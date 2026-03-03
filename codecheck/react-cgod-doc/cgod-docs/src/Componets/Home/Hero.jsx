import React from 'react';
import { Link } from 'react-router-dom';
import CodeBlock from '../UI/CodeBlock';

const Hero = () => {
  const exampleCode = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cgod CSS</title>
    <link rel="stylesheet" href="https://cdn.cgod.dev/cgod.min.css">
</head>
<body class="bg-gray-50">
    <div class="container py-12">
        <h1 class="text-4xl font-bold text-primary">
            Hello, Cgod!
        </h1>
        <p class="text-lg text-gray-600 mt-4">
            Build modern websites faster with utility-first CSS.
        </p>
        <div class="flex gap-4 mt-8">
            <button class="btn btn-primary">
                Get Started
            </button>
            <button class="btn btn-outline-primary">
                Learn More
            </button>
        </div>
    </div>
</body>
</html>`;

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge badge-primary">v1.0.0 Released</span>
          </div>
          <h1 className="hero-title">Build Modern Websites Faster</h1>
          <p className="hero-description">
            Cgod CSS is a utility-first CSS framework packed with classes that can be 
            composed to build any design, directly in your markup.
          </p>
          <div className="hero-actions">
            <Link to="/installation" className="btn btn-primary btn-lg">
              Get Started
            </Link>
            <Link to="/examples" className="btn btn-outline-primary btn-lg">
              View Examples
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">10KB</div>
              <div className="stat-label">Minified & Gzipped</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">150+</div>
              <div className="stat-label">Utility Classes</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">0 JS</div>
              <div className="stat-label">JavaScript Required</div>
            </div>
          </div>
        </div>
        
        <div className="hero-preview">
          <div className="preview-window">
            <div className="preview-header">
              <div className="window-controls">
                <span className="control control-close"></span>
                <span className="control control-minimize"></span>
                <span className="control control-maximize"></span>
              </div>
              <div className="preview-title">index.html</div>
            </div>
            <div className="preview-content">
              <CodeBlock code={exampleCode} language="html" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;