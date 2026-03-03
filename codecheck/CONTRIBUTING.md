# Contributing to Cgod CSS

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
   ```bash
   git clone https://github.com/YOUR_USERNAME/cgod.git
   cd cgod
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
5. Start development server:
   ```bash
   npm run dev
   ```

## Development Workflow

### 1. Making Changes

- Follow the existing code style
- Write meaningful commit messages
- Update documentation if needed
- Add tests for new features

### 2. Testing

Run tests before submitting:

```bash
# Run all tests
npm test

# Run specific test file
npm test -- tests/component.test.js

# Test in browser
npm run test:browser
```

### 3. Building

Build the project to ensure everything compiles:

```bash
npm run build
```

### 4. Linting

Check code quality:

```bash
npm run lint
```

### 5. Formatting

Format your code:

```bash
npm run format
```

## Pull Request Process

1. Ensure all tests pass
2. Update documentation if necessary
3. Add a descriptive PR title
4. Provide a clear description of changes
5. Reference any related issues
6. Request review from maintainers

## Project Structure

```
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
```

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

```
type(scope): description

[optional body]

[optional footer]
```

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

1. Add to appropriate file in `src/utilities/`
2. Update documentation
3. Add tests
4. Update changelog

### New Components

1. Create component file in `src/components/`
2. Import in main SCSS file
3. Add examples to documentation
4. Write comprehensive tests

### Theme Variables

1. Add to `:root` in main SCSS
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

Thank you for contributing! 🎉