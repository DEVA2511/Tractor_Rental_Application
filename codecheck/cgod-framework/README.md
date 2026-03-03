# Cgod CSS Framework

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

```bash
npm install cgod-css
```

### CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/cgod-css@latest/dist/cgod.min.css">
```

### Basic Usage

```html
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
```

## Development

```bash
# Install dependencies
npm install

# Build the framework
npm run build

# Start development server
npm run dev

# Run tests
npm test
```

## License

MIT © Cgod Team




# Cgod CSS Framework

<p align="center">
  <img src="https://raw.githubusercontent.com/cgodcss/cgod/main/docs/logo.svg" alt="Cgod CSS Logo" width="200">
</p>

<p align="center">
  A modern utility-first CSS framework for rapid UI development
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/cgod-css">
    <img src="https://img.shields.io/npm/v/cgod-css.svg" alt="npm version">
  </a>
  <a href="https://github.com/cgodcss/cgod/actions">
    <img src="https://github.com/cgodcss/cgod/workflows/CI/badge.svg" alt="CI Status">
  </a>
  <a href="https://bundlephobia.com/package/cgod-css">
    <img src="https://img.shields.io/bundlephobia/minzip/cgod-css" alt="Bundle Size">
  </a>
  <a href="https://github.com/cgodcss/cgod/blob/main/LICENSE">
    <img src="https://img.shields.io/npm/l/cgod-css.svg" alt="License">
  </a>
</p>

## Features

- 🚀 **Utility-First**: Build complex components from a set of simple, composable utilities
- 📱 **Fully Responsive**: Mobile-first responsive design system
- 🎨 **Customizable**: Extensive configuration through CSS custom properties
- 🏗️ **Component Ready**: Pre-built, accessible components included
- 🎯 **Modern CSS**: Uses CSS Grid, Flexbox, and custom properties
- ⚡ **Lightweight**: Minified and gzipped under 10KB
- 🌙 **Dark Mode**: Automatic dark mode support

## Quick Start

### Installation

```bash
# Using npm
npm install cgod-css

# Using yarn
yarn add cgod-css

# Using pnpm
pnpm add cgod-css


<!-- Development -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/cgod-css@latest/dist/cgod.css">

<!-- Production -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/cgod-css@latest/dist/cgod.min.css">