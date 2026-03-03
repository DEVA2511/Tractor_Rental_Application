const fs = require('fs');
const path = require('path');

const projectStructure = {
  // Root files
  '.gitignore': `node_modules/
dist/
coverage/
*.log
.DS_Store
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
npm-debug.log*
yarn-debug.log*
yarn-error.log*
/.pnp
.pnp.js
# Vercel
.vercel
# Netlify
.netlify
`,
  
  'LICENSE': `MIT License

Copyright (c) 2023 Cgod CSS Framework

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`,
  
  'CONTRIBUTING.md': `# Contributing to Cgod CSS

Thank you for your interest in contributing to Cgod CSS! This document provides guidelines and steps for contributing.

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Getting Started

### Prerequisites

- Node.js 16 or higher
- npm 7 or higher (or yarn/pnpm)
- Git

### Setup Development Environment

1. Fork the repository
2. Clone your fork:
   \`\`\`bash
   git clone https://github.com/YOUR_USERNAME/cgod.git
   cd cgod
   \`\`\`
3. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
4. Create a new branch:
   \`\`\`bash
   git checkout -b feature/your-feature-name
   \`\`\`
5. Start development server:
   \`\`\`bash
   npm run dev
   \`\`\`

## Development Workflow

### 1. Making Changes

- Follow the existing code style
- Write meaningful commit messages
- Update documentation if needed
- Add tests for new features

### 2. Testing

Run tests before submitting:

\`\`\`bash
# Run all tests
npm test

# Run specific test file
npm test -- tests/component.test.js

# Test in browser
npm run test:browser
\`\`\`

### 3. Building

Build the project to ensure everything compiles:

\`\`\`bash
npm run build
\`\`\`

### 4. Linting

Check code quality:

\`\`\`bash
npm run lint
\`\`\`

### 5. Formatting

Format your code:

\`\`\`bash
npm run format
\`\`\`

## Pull Request Process

1. Ensure all tests pass
2. Update documentation if necessary
3. Add a descriptive PR title
4. Provide a clear description of changes
5. Reference any related issues
6. Request review from maintainers

## Project Structure

\`\`\`
src/
├── base/              # Reset, typography, base elements
├── utilities/         # Utility classes
│   ├── spacing.scss
│   ├── layout.scss
│   └── colors.scss
├── components/        # Components
│   ├── buttons.scss
│   ├── cards.scss
│   └── forms.scss
├── themes/           # Theme configurations
└── cgod.scss         # Main entry point

tests/               # Test files
docs/                # Documentation
examples/            # Example projects
\`\`\`

## Coding Standards

### CSS/SCSS Guidelines

- Use CSS custom properties for theming
- Follow BEM naming for components
- Keep utility classes atomic
- Mobile-first responsive design
- Use meaningful variable names
- Comment complex code sections

### JavaScript Guidelines

- Use ES6+ features
- Follow functional programming principles
- Write pure functions when possible
- Add JSDoc comments for public APIs

### Git Commit Messages

Use conventional commit format:

\`\`\`
type(scope): description

[optional body]

[optional footer]
\`\`\`

Types:
- feat: New feature
- fix: Bug fix
- docs: Documentation
- style: Formatting
- refactor: Code restructuring
- test: Adding tests
- chore: Maintenance

## Adding New Features

### New Utility Classes

1. Add to appropriate file in \`src/utilities/\`
2. Update documentation
3. Add tests
4. Update changelog

### New Components

1. Create component file in \`src/components/\`
2. Import in main SCSS file
3. Add examples to documentation
4. Write comprehensive tests

### Theme Variables

1. Add to \`:root\` in main SCSS
2. Provide documentation
3. Consider dark mode support

## Reporting Issues

When reporting issues, include:

1. Clear description of the issue
2. Steps to reproduce
3. Expected vs actual behavior
4. Browser/OS information
5. Screenshots if applicable

## Documentation

- Keep README.md updated
- Add JSDoc comments for APIs
- Include usage examples
- Update CHANGELOG.md

## Release Process

1. Update version in package.json
2. Update CHANGELOG.md
3. Create release branch
4. Run full test suite
5. Build production assets
6. Create GitHub release
7. Publish to npm

## Questions?

- Check existing issues and discussions
- Join our community chat
- Email: team@cgodcss.com

Thank you for contributing! 🎉`,
  
  // cgod-framework/src/base/_reset.scss
  'cgod-framework/src/base/_reset.scss': `/* CSS Reset - Normalize browser defaults */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  line-height: 1.15;
  -webkit-text-size-adjust: 100%;
  -webkit-tap-highlight-color: transparent;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  color: #212529;
  background-color: #fff;
}`,
  
  // cgod-framework/src/base/_typography.scss
  'cgod-framework/src/base/_typography.scss': `/* Typography System */
:root {
  --font-family-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-family-monospace: SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --font-family-serif: Georgia, "Times New Roman", serif;
  
  --font-size-xs: 0.75rem;   /* 12px */
  --font-size-sm: 0.875rem;  /* 14px */
  --font-size-base: 1rem;    /* 16px */
  --font-size-lg: 1.125rem;  /* 18px */
  --font-size-xl: 1.25rem;   /* 20px */
  --font-size-2xl: 1.5rem;   /* 24px */
  --font-size-3xl: 1.875rem; /* 30px */
  --font-size-4xl: 2.25rem;  /* 36px */
  --font-size-5xl: 3rem;     /* 48px */
  --font-size-6xl: 3.75rem;  /* 60px */
}`,
  
  // cgod-framework/src/utilities/_spacing.scss
  'cgod-framework/src/utilities/_spacing.scss': `/* Spacing System */
:root {
  --spacing-unit: 0.25rem; /* 4px base unit */
  
  --spacing-0: 0;
  --spacing-1: calc(var(--spacing-unit) * 1);   /* 4px */
  --spacing-2: calc(var(--spacing-unit) * 2);   /* 8px */
  --spacing-3: calc(var(--spacing-unit) * 3);   /* 12px */
  --spacing-4: calc(var(--spacing-unit) * 4);   /* 16px */
  --spacing-5: calc(var(--spacing-unit) * 5);   /* 20px */
  --spacing-6: calc(var(--spacing-unit) * 6);   /* 24px */
}`,
  
  // cgod-framework/src/utilities/_layout.scss
  'cgod-framework/src/utilities/_layout.scss': `/* Layout System */
:root {
  --container-padding: 1rem;
  --container-max-width-xs: 100%;
  --container-max-width-sm: 640px;
  --container-max-width-md: 768px;
  --container-max-width-lg: 1024px;
  --container-max-width-xl: 1280px;
  --container-max-width-2xl: 1536px;
}

/* Container */
.container {
  width: 100%;
  margin-right: auto;
  margin-left: auto;
  padding-right: var(--container-padding);
  padding-left: var(--container-padding);
}`,
  
  // cgod-framework/src/components/_buttons.scss
  'cgod-framework/src/components/_buttons.scss': `/* Button Component System */
:root {
  --btn-padding-y: 0.5rem;
  --btn-padding-x: 1rem;
  --btn-font-size: 1rem;
  --btn-line-height: 1.5;
  --btn-border-width: 1px;
  --btn-border-radius: 0.375rem;
  --btn-transition: all 0.15s ease-in-out;
}

/* Base Button */
.btn {
  display: inline-block;
  font-weight: 400;
  text-align: center;
  white-space: nowrap;
  vertical-align: middle;
  user-select: none;
  border: var(--btn-border-width) solid transparent;
  padding: var(--btn-padding-y) var(--btn-padding-x);
  font-size: var(--btn-font-size);
  line-height: var(--btn-line-height);
  border-radius: var(--btn-border-radius);
  transition: var(--btn-transition);
  cursor: pointer;
  text-decoration: none;
}`,
  
  // cgod-framework/src/cgod.scss
  'cgod-framework/src/cgod.scss': `/* 
 * Cgod CSS Framework v1.0.0
 * A modern utility-first CSS framework
 * https://cgodcss.com
 */

/* CSS Variables */
:root {
  /* Color System */
  --color-primary: #4f46e5;
  --color-primary-rgb: 79, 70, 229;
  --color-secondary: #7c3aed;
  --color-secondary-rgb: 124, 58, 237;
  --color-success: #10b981;
  --color-success-rgb: 16, 185, 129;
  --color-danger: #ef4444;
  --color-danger-rgb: 239, 68, 68;
  
  /* Typography */
  --font-family-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  
  /* Spacing */
  --spacing-unit: 0.25rem;
  
  /* Border */
  --border-radius: 0.375rem;
  --border-width: 1px;
  
  /* Shadow */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
}

/* Import Base */
@import 'base/reset';
@import 'base/typography';

/* Import Utilities */
@import 'utilities/spacing';
@import 'utilities/layout';

/* Import Components */
@import 'components/buttons';`,
  
  // cgod-framework/package.json
  'cgod-framework/package.json': `{
  "name": "cgod-css",
  "version": "1.0.0",
  "description": "A modern utility-first CSS framework for rapid UI development",
  "main": "dist/cgod.css",
  "style": "dist/cgod.css",
  "sass": "src/cgod.scss",
  "files": [
    "dist",
    "src",
    "LICENSE",
    "README.md"
  ],
  "scripts": {
    "clean": "rimraf dist",
    "build:sass": "sass src/cgod.scss dist/cgod.css --style expanded --no-source-map",
    "build:autoprefixer": "postcss dist/cgod.css -o dist/cgod.css",
    "build:minify": "csso dist/cgod.css -o dist/cgod.min.css",
    "build:copy": "copyfiles -u 1 src/**/*.scss dist/src",
    "build": "npm run clean && npm run build:sass && npm run build:autoprefixer && npm run build:minify && npm run build:copy",
    "dev": "sass src/cgod.scss dist/cgod.css --style expanded --watch",
    "test": "jest",
    "prepublishOnly": "npm run build && npm run test"
  },
  "keywords": [
    "css",
    "framework",
    "utility-first",
    "responsive",
    "frontend",
    "ui",
    "design-system"
  ],
  "author": "Cgod Team <hello@cgodcss.com>",
  "license": "MIT",
  "devDependencies": {
    "sass": "^1.69.0",
    "postcss": "^8.4.31",
    "postcss-cli": "^11.0.0",
    "autoprefixer": "^10.4.16",
    "csso-cli": "^4.0.1",
    "rimraf": "^5.0.5",
    "copyfiles": "^2.4.1",
    "jest": "^29.7.0"
  },
  "browserslist": [
    "> 0.5%",
    "last 2 versions",
    "Firefox ESR",
    "not dead",
    "not IE 11"
  ]
}`,
  
  // cgod-framework/postcss.config.js
  'cgod-framework/postcss.config.js': `module.exports = {
  plugins: [
    require('autoprefixer')({
      grid: true,
      flexbox: true,
      overrideBrowserslist: [
        '> 0.5%',
        'last 2 versions',
        'Firefox ESR',
        'not dead',
        'not IE 11'
      ]
    })
  ]
}`,
  
  // cgod-framework/.stylelintrc.json
  'cgod-framework/.stylelintrc.json': `{
  "extends": "stylelint-config-standard-scss",
  "rules": {
    "selector-class-pattern": null,
    "scss/at-rule-no-unknown": [
      true,
      {
        "ignoreAtRules": ["tailwind", "apply", "layer", "config"]
      }
    ]
  }
}`,
  
  // cgod-framework/.prettierrc.json
  'cgod-framework/.prettierrc.json': `{
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "bracketSpacing": true,
  "arrowParens": "avoid"
}`,
  
  // cgod-framework/jest.config.js
  'cgod-framework/jest.config.js': `module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js'],
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  verbose: true
}`,
  
  // cgod-framework/tests/browser.test.js
  'cgod-framework/tests/browser.test.js': `const fs = require('fs');
const path = require('path');

describe('Cgod CSS Framework', () => {
  test('CSS files exist', () => {
    const files = [
      'src/cgod.scss',
      'src/base/reset.scss',
      'src/base/typography.scss',
      'src/utilities/spacing.scss',
      'src/utilities/layout.scss',
      'src/components/buttons.scss'
    ];
    
    files.forEach(file => {
      const filePath = path.join(__dirname, '..', file);
      expect(fs.existsSync(filePath)).toBe(true);
    });
  });
  
  test('Package.json has required fields', () => {
    const packageJson = JSON.parse(
      fs.readFileSync(
        path.join(__dirname, '..', 'package.json'),
        'utf8'
      )
    );
    
    expect(packageJson.name).toBe('cgod-css');
    expect(packageJson.version).toBe('1.0.0');
    expect(packageJson.main).toBe('dist/cgod.css');
    expect(packageJson.scripts.build).toBeDefined();
    expect(packageJson.scripts.test).toBeDefined();
  });
});`,
  
  // cgod-framework/tests/test.html
  'cgod-framework/tests/test.html': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cgod CSS Test</title>
    <link rel="stylesheet" href="../dist/cgod.css">
    <style>
        .test-container {
            padding: 2rem;
        }
    </style>
</head>
<body class="test-container">
    <div class="container">
        <h1 class="text-4xl font-bold text-primary mb-4">Cgod CSS Framework</h1>
        <p class="text-lg text-gray-700 mb-6">Test page for Cgod CSS Framework</p>
        
        <div class="mb-8">
            <button class="btn btn-primary">Primary Button</button>
            <button class="btn btn-secondary ml-2">Secondary Button</button>
        </div>
        
        <div class="grid grid-cols-3 gap-4 mb-8">
            <div class="p-4 bg-gray-100">Grid Item 1</div>
            <div class="p-4 bg-gray-100">Grid Item 2</div>
            <div class="p-4 bg-gray-100">Grid Item 3</div>
        </div>
        
        <div class="flex justify-between items-center p-4 border rounded">
            <div class="text-lg font-bold">Flex Item 1</div>
            <div class="text-gray-600">Flex Item 2</div>
        </div>
    </div>
</body>
</html>`,
  
  // cgod-framework/README.md
  'cgod-framework/README.md': `# Cgod CSS Framework

<p align="center">
  A modern utility-first CSS framework for rapid UI development
</p>

## Features

- 🚀 **Utility-First**: Build complex components from a set of simple, composable utilities
- 📱 **Fully Responsive**: Mobile-first responsive design system
- 🎨 **Customizable**: Extensive configuration through CSS custom properties
- 🏗️ **Component Ready**: Pre-built, accessible components included
- ⚡ **Lightweight**: Minified and gzipped under 10KB

## Quick Start

### Installation

\`\`\`bash
npm install cgod-css
\`\`\`

### CDN

\`\`\`html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/cgod-css@latest/dist/cgod.min.css">
\`\`\`

### Basic Usage

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cgod CSS Example</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/cgod-css@latest/dist/cgod.min.css">
</head>
<body class="bg-gray-50">
    <div class="container mx-auto p-6">
        <h1 class="text-4xl font-bold text-primary mb-4">Hello, Cgod!</h1>
        <button class="btn btn-primary px-6 py-3 rounded-lg">
            Get Started
        </button>
    </div>
</body>
</html>
\`\`\`

## Development

\`\`\`bash
# Install dependencies
npm install

# Build the framework
npm run build

# Start development server
npm run dev

# Run tests
npm test
\`\`\`

## License

MIT © Cgod Team`,
  
  // documentation-site/index.html
  'documentation-site/index.html': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cgod CSS - Modern CSS Framework</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary-color: #4f46e5;
            --secondary-color: #7c3aed;
            --text-color: #333;
            --bg-color: #fff;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            margin: 0;
            padding: 0;
            color: var(--text-color);
            background: var(--bg-color);
        }
        
        .hero {
            background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
            color: white;
            padding: 4rem 1rem;
            text-align: center;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 1rem;
        }
        
        .btn {
            display: inline-block;
            padding: 0.75rem 1.5rem;
            background: white;
            color: var(--primary-color);
            border-radius: 0.5rem;
            text-decoration: none;
            font-weight: 600;
            transition: transform 0.2s;
        }
        
        .btn:hover {
            transform: translateY(-2px);
        }
        
        .features {
            padding: 4rem 1rem;
        }
        
        .feature-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-top: 3rem;
        }
        
        .feature-card {
            padding: 2rem;
            border-radius: 1rem;
            background: #f8f9fa;
            transition: transform 0.2s;
        }
        
        .feature-card:hover {
            transform: translateY(-4px);
        }
        
        .feature-icon {
            font-size: 2.5rem;
            color: var(--primary-color);
            margin-bottom: 1rem;
        }
        
        footer {
            background: #1a1a1a;
            color: white;
            padding: 3rem 1rem;
            text-align: center;
        }
    </style>
</head>
<body>
    <header class="hero">
        <div class="container">
            <h1 style="font-size: 3rem; font-weight: 800; margin-bottom: 1rem;">Cgod CSS</h1>
            <p style="font-size: 1.5rem; margin-bottom: 2rem; opacity: 0.9;">
                A modern utility-first CSS framework for rapid UI development
            </p>
            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <a href="#get-started" class="btn">Get Started</a>
                <a href="#features" class="btn" style="background: transparent; border: 2px solid white;">View Features</a>
            </div>
        </div>
    </header>
    
    <section id="features" class="features">
        <div class="container">
            <h2 style="text-align: center; font-size: 2.5rem; margin-bottom: 1rem;">Why Choose Cgod CSS?</h2>
            <p style="text-align: center; font-size: 1.25rem; color: #666; max-width: 800px; margin: 0 auto;">
                Build beautiful, responsive websites faster with our comprehensive set of utilities and components.
            </p>
            
            <div class="feature-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-bolt"></i>
                    </div>
                    <h3 style="margin-top: 0;">Fast & Lightweight</h3>
                    <p>Minified and gzipped under 10KB. Loads instantly and performs beautifully on all devices.</p>
                </div>
                
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-mobile-alt"></i>
                    </div>
                    <h3 style="margin-top: 0;">Fully Responsive</h3>
                    <p>Mobile-first responsive design system that works seamlessly across all screen sizes.</p>
                </div>
                
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-palette"></i>
                    </div>
                    <h3 style="margin-top: 0;">Easy Customization</h3>
                    <p>Extensive theming through CSS custom properties. Customize colors, spacing, and more.</p>
                </div>
            </div>
        </div>
    </section>
    
    <section id="get-started" style="padding: 4rem 1rem; background: #f8f9fa;">
        <div class="container">
            <h2 style="text-align: center; font-size: 2.5rem; margin-bottom: 2rem;">Get Started in Minutes</h2>
            
            <div style="background: white; border-radius: 1rem; padding: 2rem; max-width: 800px; margin: 0 auto;">
                <h3 style="margin-top: 0;">Installation</h3>
                
                <div style="background: #1a1a1a; color: #fff; padding: 1.5rem; border-radius: 0.5rem; margin: 1rem 0;">
                    <pre style="margin: 0; overflow-x: auto;">
<code style="color: #fff;"># Using npm
npm install cgod-css

# Using yarn
yarn add cgod-css

# Using CDN
&lt;link rel="stylesheet" href="https://cdn.cgod.dev/cgod.min.css"&gt;</code>
                    </pre>
                </div>
                
                <h3>Basic Template</h3>
                <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 0.5rem; margin: 1rem 0;">
                    <pre>
<code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
    &lt;title&gt;Cgod CSS&lt;/title&gt;
    &lt;link rel="stylesheet" href="https://cdn.cgod.dev/cgod.min.css"&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;div class="container"&gt;
        &lt;h1 class="text-primary"&gt;Hello, Cgod!&lt;/h1&gt;
        &lt;button class="btn btn-primary"&gt;Get Started&lt;/button&gt;
    &lt;/div&gt;
&lt;/body&gt;
&lt;/html&gt;</code>
                    </pre>
                </div>
            </div>
        </div>
    </section>
    
    <footer>
        <div class="container">
            <p style="font-size: 1.5rem; font-weight: 600; margin-bottom: 1rem;">Cgod CSS Framework</p>
            <p style="opacity: 0.8; margin-bottom: 2rem;">A modern CSS framework for building responsive websites faster.</p>
            
            <div style="display: flex; justify-content: center; gap: 2rem; margin-bottom: 2rem;">
                <a href="#" style="color: white; text-decoration: none;">
                    <i class="fab fa-github" style="font-size: 1.5rem;"></i>
                </a>
                <a href="#" style="color: white; text-decoration: none;">
                    <i class="fab fa-twitter" style="font-size: 1.5rem;"></i>
                </a>
                <a href="#" style="color: white; text-decoration: none;">
                    <i class="fab fa-discord" style="font-size: 1.5rem;"></i>
                </a>
            </div>
            
            <p style="opacity: 0.6; font-size: 0.875rem;">© 2023 Cgod CSS Framework. MIT License.</p>
        </div>
    </footer>
    
    <script>
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    </script>
</body>
</html>`,
  
  // cdn-deploy/deploy.js
  'cdn-deploy/deploy.js': `const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class CDNDeployer {
  constructor(version) {
    this.version = version || '1.0.0';
    this.distPath = path.join(__dirname, '../cgod-framework/dist');
  }

  validateFiles() {
    console.log('🔍 Validating distribution files...');
    
    const files = ['cgod.css', 'cgod.min.css'];
    for (const file of files) {
      const filePath = path.join(this.distPath, file);
      if (!fs.existsSync(filePath)) {
        throw new Error(\`Missing required file: \${file}\`);
      }
      console.log(\`✓ \${file}\`);
    }
    
    return true;
  }

  async deploy() {
    console.log(\`🚀 Starting deployment for v\${this.version}\`);
    console.log('='.repeat(50));
    
    try {
      this.validateFiles();
      
      console.log('📦 Deployment would publish to:');
      console.log('   • npm registry');
      console.log('   • jsDelivr CDN');
      console.log('   • unpkg CDN');
      console.log('\n🔗 CDN URLs after deployment:');
      console.log(\`   https://cdn.jsdelivr.net/npm/cgod-css@\${this.version}/dist/cgod.min.css\`);
      console.log(\`   https://unpkg.com/cgod-css@\${this.version}/dist/cgod.min.css\`);
      
      console.log('\n✅ Deployment script ready!');
      console.log('\nTo actually deploy, run:');
      console.log('   cd cgod-framework');
      console.log('   npm publish');
      
    } catch (error) {
      console.error('❌ Error:', error.message);
    }
  }
}

// Run deployment
const version = process.argv[2] || '1.0.0';
const deployer = new CDNDeployer(version);
deployer.deploy();`,
  
  // cdn-deploy/package.json
  'cdn-deploy/package.json': `{
  "name": "cgod-cdn-deploy",
  "version": "1.0.0",
  "description": "CDN deployment scripts for Cgod CSS",
  "scripts": {
    "deploy": "node deploy.js"
  },
  "dependencies": {}
}`,
  
  // deploy-config/vercel.json
  'deploy-config/vercel.json': `{
  "version": 2,
  "name": "cgod-css",
  "public": true,
  "builds": [
    {
      "src": "documentation-site/**",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/documentation-site/$1"
    }
  ]
}`,
  
  // deploy-config/netlify.toml
  'deploy-config/netlify.toml': `[build]
  publish = "documentation-site"
  command = "echo 'Building Cgod CSS documentation'"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[context.production.environment]
  NODE_ENV = "production"`,
  
  // .github/workflows/ci-cd.yml
  '.github/workflows/ci-cd.yml': `name: CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: |
        cd cgod-framework
        npm ci
    
    - name: Test
      run: |
        cd cgod-framework
        npm test
    
    - name: Build
      run: |
        cd cgod-framework
        npm run build
    
    - name: Upload artifacts
      uses: actions/upload-artifact@v3
      with:
        name: cgod-css
        path: cgod-framework/dist/
        retention-days: 7

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Build framework
      run: |
        cd cgod-framework
        npm ci
        npm run build
    
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: \${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./documentation-site
        destination_dir: ./docs`
};

// Create all files and directories
function createProject() {
  console.log('🚀 Creating Cgod CSS Framework project...');
  
  // Create directories first
  const dirs = [
    'cgod-framework/src/base',
    'cgod-framework/src/utilities',
    'cgod-framework/src/components',
    'cgod-framework/tests',
    'cgod-framework/dist',
    'documentation-site',
    'cdn-deploy',
    'deploy-config',
    '.github/workflows'
  ];
  
  dirs.forEach(dir => {
    const dirPath = path.join(__dirname, dir);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      console.log(`📁 Created directory: ${dir}`);
    }
  });
  
  // Create files
  Object.entries(projectStructure).forEach(([filePath, content]) => {
    const fullPath = path.join(__dirname, filePath);
    const dirName = path.dirname(fullPath);
    
    // Ensure directory exists
    if (!fs.existsSync(dirName)) {
      fs.mkdirSync(dirName, { recursive: true });
    }
    
    // Write file
    fs.writeFileSync(fullPath, content);
    console.log(`📄 Created file: ${filePath}`);
  });
  
  console.log('\n✅ Project created successfully!');
  console.log('\n📦 Next steps:');
  console.log('1. cd cgod-framework');
  console.log('2. npm install');
  console.log('3. npm run build');
  console.log('4. npm test');
  console.log('\n🚀 To deploy documentation:');
  console.log('1. Install Vercel CLI: npm i -g vercel');
  console.log('2. Run: vercel');
  console.log('\n📦 To create ZIP file:');
  console.log('zip -r cgod-css-framework.zip cgod-css-framework/');
}

// Run the script
createProject();