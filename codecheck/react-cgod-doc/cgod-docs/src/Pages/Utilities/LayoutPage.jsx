import React from 'react';
import CodeBlock from '../../components/UI/CodeBlock';

const LayoutPage = () => {
  const gridCode = `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div class="p-4 bg-blue-100">Column 1</div>
  <div class="p-4 bg-blue-200">Column 2</div>
  <div class="p-4 bg-blue-300">Column 3</div>
</div>`;

  const flexCode = `<div class="flex flex-col md:flex-row gap-4">
  <div class="p-4 bg-green-100 flex-1">Flex Item 1</div>
  <div class="p-4 bg-green-200 flex-1">Flex Item 2</div>
  <div class="p-4 bg-green-300 flex-1">Flex Item 3</div>
</div>`;

  const containerCode = `<div class="container">
  <!-- Content goes here -->
</div>

<div class="container-fluid">
  <!-- Full width content -->
</div>`;

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Layout Utilities</h1>
        <p className="text-gray-600">
          Powerful layout utilities for creating responsive designs.
        </p>
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-semibold mb-6">Grid System</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-semibold mb-2">Column 1</h3>
              <p className="text-sm text-gray-600">Responsive grid column</p>
            </div>
            <div className="p-6 bg-blue-100 border border-blue-300 rounded-lg">
              <h3 className="font-semibold mb-2">Column 2</h3>
              <p className="text-sm text-gray-600">Responsive grid column</p>
            </div>
            <div className="p-6 bg-blue-200 border border-blue-400 rounded-lg">
              <h3 className="font-semibold mb-2">Column 3</h3>
              <p className="text-sm text-gray-600">Responsive grid column</p>
            </div>
          </div>
          <CodeBlock code={gridCode} title="Grid Layout" />
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6">Flexbox Utilities</h2>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="p-6 bg-green-50 border border-green-200 rounded-lg flex-1">
              <h3 className="font-semibold mb-2">Flex Item 1</h3>
              <p className="text-sm text-gray-600">Flexible width item</p>
            </div>
            <div className="p-6 bg-green-100 border border-green-300 rounded-lg flex-1">
              <h3 className="font-semibold mb-2">Flex Item 2</h3>
              <p className="text-sm text-gray-600">Flexible width item</p>
            </div>
            <div className="p-6 bg-green-200 border border-green-400 rounded-lg flex-1">
              <h3 className="font-semibold mb-2">Flex Item 3</h3>
              <p className="text-sm text-gray-600">Flexible width item</p>
            </div>
          </div>
          <CodeBlock code={flexCode} title="Flexbox Layout" />
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6">Containers</h2>
          <div className="space-y-4 mb-6">
            <div className="container mx-auto p-6 bg-gray-50 border border-gray-200 rounded-lg">
              <h3 className="font-semibold mb-2">Container (centered)</h3>
              <p className="text-sm text-gray-600">Max-width container with auto margins</p>
            </div>
            <div className="p-6 bg-gray-100 border border-gray-300 rounded-lg">
              <h3 className="font-semibold mb-2">Full Width Container</h3>
              <p className="text-sm text-gray-600">Takes full available width</p>
            </div>
          </div>
          <CodeBlock code={containerCode} title="Container Classes" />
        </section>
      </div>
    </div>
  );
};

export default LayoutPage;