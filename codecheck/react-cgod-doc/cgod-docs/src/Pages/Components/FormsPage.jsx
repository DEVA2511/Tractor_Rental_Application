import React from 'react';
import CodeBlock from '../../components/UI/CodeBlock';

const FormsPage = () => {
  const basicFormCode = `<form class="space-y-6">
  <div class="form-group">
    <label for="email" class="form-label">Email Address</label>
    <input type="email" id="email" class="form-control" placeholder="Enter your email">
  </div>
  
  <div class="form-group">
    <label for="password" class="form-label">Password</label>
    <input type="password" id="password" class="form-control" placeholder="Enter your password">
  </div>
  
  <div class="form-group">
    <label class="checkbox-label">
      <input type="checkbox" class="form-checkbox">
      <span>Remember me</span>
    </label>
  </div>
  
  <button type="submit" class="btn btn-primary w-full">Sign In</button>
</form>`;

  const selectFormCode = `<div class="form-group">
  <label for="country" class="form-label">Country</label>
  <select id="country" class="form-select">
    <option value="">Select a country</option>
    <option value="us">United States</option>
    <option value="ca">Canada</option>
    <option value="uk">United Kingdom</option>
  </select>
</div>`;

  const textareaCode = `<div class="form-group">
  <label for="message" class="form-label">Message</label>
  <textarea id="message" class="form-textarea" rows="4" placeholder="Enter your message"></textarea>
</div>`;

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Forms</h1>
        <p className="text-gray-600">
          Beautifully designed form elements with validation states.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-6">Basic Form</h2>
          <form className="space-y-6 p-6 bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input type="email" id="email" className="form-control" placeholder="Enter your email" />
            </div>
            
            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input type="password" id="password" className="form-control" placeholder="Enter your password" />
            </div>
            
            <div className="form-group">
              <label className="checkbox-label">
                <input type="checkbox" className="form-checkbox" />
                <span>Remember me</span>
              </label>
            </div>
            
            <button type="submit" className="btn btn-primary w-full">Sign In</button>
          </form>
          
          <CodeBlock code={basicFormCode} title="Basic Form" />
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Select & Textarea</h2>
          
          <div className="space-y-6 p-6 bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="form-group">
              <label htmlFor="country" className="form-label">Country</label>
              <select id="country" className="form-select">
                <option value="">Select a country</option>
                <option value="us">United States</option>
                <option value="ca">Canada</option>
                <option value="uk">United Kingdom</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea id="message" className="form-textarea" rows="4" placeholder="Enter your message"></textarea>
            </div>
          </div>
          
          <div className="mt-6 space-y-6">
            <CodeBlock code={selectFormCode} title="Select Dropdown" />
            <CodeBlock code={textareaCode} title="Textarea" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormsPage;