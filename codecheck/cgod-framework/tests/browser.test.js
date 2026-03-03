const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

describe('Cgod CSS Framework Browser Tests', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    page = await browser.newPage();
    
    // Load the test HTML with Cgod CSS
    const htmlContent = fs.readFileSync(path.join(__dirname, 'test.html'), 'utf8');
    await page.setContent(htmlContent);
  }, 30000);

  afterAll(async () => {
    await browser.close();
  });

  test('CSS is loaded correctly', async () => {
    const stylesLoaded = await page.evaluate(() => {
      const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"], style'));
      return styles.some(style => style.sheet && style.sheet.cssRules.length > 0);
    });
    
    expect(stylesLoaded).toBe(true);
  });

  test('Container class works correctly', async () => {
    const containerWidth = await page.evaluate(() => {
      const container = document.querySelector('.container');
      return container ? window.getComputedStyle(container).maxWidth : null;
    });
    
    expect(containerWidth).toBe('100%');
  });

  test('Button component renders correctly', async () => {
    const buttonStyles = await page.evaluate(() => {
      const button = document.querySelector('.btn-primary');
      if (!button) return null;
      
      const styles = window.getComputedStyle(button);
      return {
        display: styles.display,
        backgroundColor: styles.backgroundColor,
        color: styles.color,
        borderRadius: styles.borderRadius
      };
    });
    
    expect(buttonStyles).toBeTruthy();
    expect(buttonStyles.display).toBe('inline-block');
    expect(buttonStyles.borderRadius).toBe('0.375rem');
  });

  test('Grid system works correctly', async () => {
    const gridStyles = await page.evaluate(() => {
      const grid = document.querySelector('.grid-cols-3');
      return grid ? window.getComputedStyle(grid).gridTemplateColumns : null;
    });
    
    expect(gridStyles).toContain('1fr');
  });

  test('Responsive utilities work', async () => {
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    const responsiveClass = viewportWidth >= 768 ? 'md:block' : 'block';
    
    const elementVisible = await page.evaluate((className) => {
      const element = document.querySelector(`.${className}`);
      if (!element) return false;
      const style = window.getComputedStyle(element);
      return style.display !== 'none' && style.visibility !== 'hidden';
    }, 'block');
    
    expect(elementVisible).toBe(true);
  });

  test('Custom properties are defined', async () => {
    const customProps = await page.evaluate(() => {
      const rootStyles = getComputedStyle(document.documentElement);
      return {
        primaryColor: rootStyles.getPropertyValue('--color-primary').trim(),
        spacingUnit: rootStyles.getPropertyValue('--spacing-unit').trim()
      };
    });
    
    expect(customProps.primaryColor).toBe('#4f46e5');
    expect(customProps.spacingUnit).toBe('0.25rem');
  });
});