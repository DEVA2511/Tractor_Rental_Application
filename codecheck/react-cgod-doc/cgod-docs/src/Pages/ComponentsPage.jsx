import React from 'react';
import { useParams, Link } from 'react-router-dom';


import CodeBlock from '../Componets/UI/CodeBlock';
import DemoPreview from '../Componets/UI/DemoPreview';

const ComponentsPage = () => {
  const { component } = useParams();
  
  const components = {
    buttons: {
      title: 'Buttons',
      description: 'Use Cgod CSS\'s custom button styles for actions in forms, dialogs, and more.',
      examples: [
        {
          title: 'Basic Buttons',
          preview: (
            <DemoPreview>
              <button className="btn btn-primary mr-2">Primary</button>
              <button className="btn btn-secondary mr-2">Secondary</button>
              <button className="btn btn-success mr-2">Success</button>
              <button className="btn btn-danger mr-2">Danger</button>
              <button className="btn btn-warning mr-2">Warning</button>
              <button className="btn btn-info">Info</button>
            </DemoPreview>
          ),
          code: `<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-success">Success</button>
<button class="btn btn-danger">Danger</button>
<button class="btn btn-warning">Warning</button>
<button class="btn btn-info">Info</button>`
        },
        {
          title: 'Outline Buttons',
          preview: (
            <DemoPreview>
              <button className="btn btn-outline-primary mr-2">Primary</button>
              <button className="btn btn-outline-secondary mr-2">Secondary</button>
              <button className="btn btn-outline-success">Success</button>
            </DemoPreview>
          ),
          code: `<button class="btn btn-outline-primary">Primary</button>
<button class="btn btn-outline-secondary">Secondary</button>
<button class="btn btn-outline-success">Success</button>`
        }
      ]
    },
    cards: {
      title: 'Cards',
      description: 'Cards provide a flexible and extensible content container with multiple variants and options.',
      examples: [
        {
          title: 'Basic Card',
          preview: (
            <DemoPreview>
              <div className="card" style={{ width: '18rem' }}>
                <div className="card-body">
                  <h5 className="card-title">Card Title</h5>
                  <p className="card-text">
                    Some quick example text to build on the card title and make up the bulk of the card's content.
                  </p>
                  <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
              </div>
            </DemoPreview>
          ),
          code: `<div class="card" style="width: 18rem;">
    <div class="card-body">
        <h5 class="card-title">Card Title</h5>
        <p class="card-text">
            Some quick example text to build on the card title
            and make up the bulk of the card's content.
        </p>
        <a href="#" class="btn btn-primary">Go somewhere</a>
    </div>
</div>`
        }
      ]
    }
  };

  const selectedComponent = component ? components[component] : components.buttons;

  return (
    <div className="components-page">
      <div className="page-header">
        <h1 className="page-title">{selectedComponent.title}</h1>
        <p className="page-description">
          {selectedComponent.description}
        </p>
      </div>

      <div className="container">
        {/* Component Navigation */}
        <nav className="component-nav">
          <ul className="component-nav-list">
            <li>
              <Link 
                to="/components/buttons" 
                className={`component-nav-link ${component === 'buttons' ? 'active' : ''}`}
              >
                Buttons
              </Link>
            </li>
            <li>
              <Link 
                to="/components/cards" 
                className={`component-nav-link ${component === 'cards' ? 'active' : ''}`}
              >
                Cards
              </Link>
            </li>
            <li>
              <Link 
                to="/components/forms" 
                className={`component-nav-link ${component === 'forms' ? 'active' : ''}`}
              >
                Forms
              </Link>
            </li>
            <li>
              <Link 
                to="/components/alerts" 
                className={`component-nav-link ${component === 'alerts' ? 'active' : ''}`}
              >
                Alerts
              </Link>
            </li>
          </ul>
        </nav>

        {/* Component Examples */}
        <div className="component-examples">
          {selectedComponent.examples.map((example, index) => (
            <section key={index} className="component-example">
              <h2 className="example-title">{example.title}</h2>
              {example.preview}
              <CodeBlock code={example.code} language="html" title="HTML" />
            </section>
          ))}
        </div>

        {/* Related Components */}
        <section className="related-components">
          <h2 className="section-title">Related Components</h2>
          <div className="related-grid">
            {Object.entries(components)
              .filter(([key]) => key !== component)
              .map(([key, comp]) => (
                <Link key={key} to={`/components/${key}`} className="related-card">
                  <h3>{comp.title}</h3>
                  <p>{comp.description.substring(0, 100)}...</p>
                  <span className="related-link">View {comp.title} →</span>
                </Link>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ComponentsPage;