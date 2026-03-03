const fs = require('fs');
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
        throw new Error(`Missing required file: ${file}`);
      }
      console.log(`✓ ${file}`);
    }
    
    return true;
  }

  async deploy() {
    console.log(`🚀 Starting deployment for v${this.version}`);
    console.log('='.repeat(50));
    
    try {
      this.validateFiles();
      
      console.log('📦 Deployment would publish to:');
      console.log('   • npm registry');
      console.log('   • jsDelivr CDN');
      console.log('   • unpkg CDN');
      console.log('
🔗 CDN URLs after deployment:');
      console.log(`   https://cdn.jsdelivr.net/npm/cgod-css@${this.version}/dist/cgod.min.css`);
      console.log(`   https://unpkg.com/cgod-css@${this.version}/dist/cgod.min.css`);
      
      console.log('
✅ Deployment script ready!');
      console.log('
To actually deploy, run:');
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
deployer.deploy();