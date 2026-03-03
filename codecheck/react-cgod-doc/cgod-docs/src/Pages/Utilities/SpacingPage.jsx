import React from 'react';
import CodeBlock from '../../components/UI/CodeBlock';

const SpacingPage = () => {
  const marginPaddingCode = `<div class="m-4">Margin 4 on all sides</div>
<div class="mx-4">Margin 4 on left and right</div>
<div class="my-4">Margin 4 on top and bottom</div>
<div class="p-4">Padding 4 on all sides</div>
<div class="px-4">Padding 4 on left and right</div>
<div class="py-4">Padding 4 on top and bottom</div>`;

  const spacingScaleCode = `/* Spacing scale */
.m-0 { margin: 0; }
.m-1 { margin: 0.25rem; }
.m-2 { margin: 0.5rem; }
.m-3 { margin: 0.75rem; }
.m-4 { margin: 1rem; }
.m-6 { margin: 1.5rem; }
.m-8 { margin: 2rem; }
.m-12 { margin: 3rem; }
.m-16 { margin: 4rem; }
.m-24 { margin: 6rem; }`;

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Spacing Utilities</h1>
        <p className="text-gray-600">
          Consistent spacing utilities for margins and padding.
        </p>
      </div>

      <div className="space-y-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-2xl font-semibold mb-4">Margin & Padding Examples</h2>
          
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200">
              <div className="m-4 bg-blue-100 p-4 rounded">m-4 (Margin all sides)</div>
            </div>
            
            <div className="p-4 bg-green-50 border border-green-200">
              <div className="mx-4 my-2 bg-green-100 p-4 rounded">mx-4 my-2 (Margin X & Y)</div>
            </div>
            
            <div className="p-4 bg-purple-50 border border-purple-200">
              <div className="p-6 bg-purple-100 rounded">p-6 (Padding all sides)</div>
            </div>
            
            <div className="p-4 bg-yellow-50 border border-yellow-200">
              <div className="px-8 py-4 bg-yellow-100 rounded">px-8 py-4 (Padding X & Y)</div>
            </div>
          </div>
        </div>

        <CodeBlock code={marginPaddingCode} title="Margin & Padding Classes" />
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-2xl font-semibold mb-4">Spacing Scale</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[0, 1, 2, 3, 4, 6, 8, 12].map((size) => (
              <div key={size} className="text-center">
                <div className={`m-${size} p-4 bg-gray-100 rounded`}>
                  <div className="font-mono text-sm">m-{size}</div>
                  <div className="text-xs text-gray-600">{size * 0.25}rem</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <CodeBlock code={spacingScaleCode} title="Spacing Scale CSS" />
      </div>
    </div>
  );
};

export default SpacingPage;