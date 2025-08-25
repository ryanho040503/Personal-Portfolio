#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Building portfolio project for Netlify deployment...');

// Clean and create build directory
const buildDir = 'dist';
if (fs.existsSync(buildDir)) {
    fs.rmSync(buildDir, { recursive: true, force: true });
}
fs.mkdirSync(buildDir, { recursive: true });

// Files and directories to copy
const filesToCopy = [
    'index.html',
    'css/styles.css',
    'js/main.js',
    'assets/images/logo.png',
    'assets/images/profile.png'
];

// Directories to copy recursively
const dirsToCopy = [
    'assets/fonts',
    'assets/images'
];

// Copy directories recursively
function copyDirectory(src, dest) {
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }
    
    const items = fs.readdirSync(src);
    items.forEach(item => {
        const srcPath = path.join(src, item);
        const destPath = path.join(dest, item);
        
        if (fs.statSync(srcPath).isDirectory()) {
            copyDirectory(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    });
}

// Copy directories
dirsToCopy.forEach(dir => {
    if (fs.existsSync(dir)) {
        const destDir = path.join(buildDir, dir);
        copyDirectory(dir, destDir);
        console.log(`✅ Copied directory: ${dir}`);
    }
});

// Copy individual files
let copiedCount = 0;
filesToCopy.forEach(file => {
    const sourcePath = file;
    const destPath = path.join(buildDir, file);
    
    // Create directory structure
    const destDir = path.dirname(destPath);
    if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
    }
    
    // Copy file
    if (fs.existsSync(sourcePath)) {
        fs.copyFileSync(sourcePath, destPath);
        copiedCount++;
        console.log(`✅ Copied: ${file}`);
    } else {
        console.log(`❌ File not found: ${file}`);
    }
});

// Create _redirects file for Netlify SPA routing
const redirectsContent = `/*    /index.html   200`;
fs.writeFileSync(path.join(buildDir, '_redirects'), redirectsContent);
console.log('✅ Created: _redirects');

// Create _headers file for security headers
const headersContent = `/*
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/*.css
  Cache-Control: public, max-age=31536000, immutable

/*.js
  Cache-Control: public, max-age=31536000, immutable

/*.png
  Cache-Control: public, max-age=31536000, immutable

/*.jpg
  Cache-Control: public, max-age=31536000, immutable

/*.webp
  Cache-Control: public, max-age=31536000, immutable

/*.svg
  Cache-Control: public, max-age=31536000, immutable

/*.woff2
  Cache-Control: public, max-age=31536000, immutable

/*.woff
  Cache-Control: public, max-age=31536000, immutable

/*.ttf
  Cache-Control: public, max-age=31536000, immutable
`;
fs.writeFileSync(path.join(buildDir, '_headers'), headersContent);
console.log('✅ Created: _headers');

console.log(`\n🎉 Build completed successfully!`);
console.log(`📁 Build directory: ./dist`);
console.log(`📊 Files copied: ${copiedCount}/${filesToCopy.length}`);
console.log(`🌐 Ready for Netlify deployment!`);
console.log(`\n💡 Next steps:`);
console.log(`   1. git add . && git commit -m "Build for Netlify deployment"`);
console.log(`   2. git push origin main`);
console.log(`   3. Connect to Netlify and deploy automatically!`);
console.log(`\n🔧 Build commands:`);
console.log(`   npm run build    - Build for production`);
console.log(`   npm run preview  - Preview build locally`);
console.log(`   npm run dev      - Start development server`);
