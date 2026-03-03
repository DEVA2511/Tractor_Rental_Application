import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../Componets/Home/Hero';


const HomePage = () => {
  return (
    <div className="home-page">
      <Hero />
      {/* <Features />
      <InstallationMethods />
      <ComponentShowcase /> */}
      
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Building?</h2>
            <p className="cta-description">
              Join thousands of developers who are building faster with Cgod CSS.
            </p>
            <div className="cta-actions">
              <Link to="/installation" className="btn btn-primary btn-lg">
                Get Started
              </Link>
              <Link to="/examples" className="btn btn-outline-primary btn-lg">
                View Examples
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;