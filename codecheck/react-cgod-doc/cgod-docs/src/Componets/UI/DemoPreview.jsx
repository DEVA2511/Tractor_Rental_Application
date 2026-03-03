import React from 'react';

const DemoPreview = ({ children, title, description }) => {
  return (
    <div className="demo-preview mb-8">
      {title && (
        <div className="demo-header mb-4">
          <h3 className="demo-title text-lg font-semibold text-gray-900 mb-1">
            {title}
          </h3>
          {description && (
            <p className="demo-description text-sm text-gray-600">
              {description}
            </p>
          )}
        </div>
      )}
      
      <div className="demo-content border border-gray-200 rounded-lg p-6 bg-white">
        {children}
      </div>
    </div>
  );
};

export default DemoPreview;