import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-section bg-gradient-to-r from-primary-500 to-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Build Beautiful Websites Faster</h1>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            A modern CSS framework with ready-to-use components and utilities
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/installation" className="btn btn-white btn-lg">
              Get Started
            </Link>
            <Link to="/components" className="btn btn-outline-white btn-lg">
              View Components
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Cgod CSS?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to build modern, responsive websites
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="card-body">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="card-title">Fast Development</h3>
                <p className="text-gray-600">
                  Pre-built components that help you ship features faster
                </p>
              </div>
            </div>

            <div className="card text-center">
              <div className="card-body">
                <div className="text-4xl mb-4">🎨</div>
                <h3 className="card-title">Customizable</h3>
                <p className="text-gray-600">
                  Easy to customize with CSS variables and utility classes
                </p>
              </div>
            </div>

            <div className="card text-center">
              <div className="card-body">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="card-title">Responsive</h3>
                <p className="text-gray-600">
                  Mobile-first approach that works on all screen sizes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Join thousands of developers who are building better websites faster with Cgod CSS
          </p>
          <Link to="/installation" className="btn btn-primary btn-lg">
            Start Building Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;