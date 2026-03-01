import { generateFourthwallCSS, getFourthwallScript } from './src/adapters/fourthwall.ts';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Use the new styles location
const coreCSS = fs.readFileSync(path.join(process.cwd(), 'src/styles/translux.css'), 'utf8');

console.log('📦 Bundling core library...');
// Ensure the dist directory exists
if (!fs.existsSync('dist')) {
    fs.mkdirSync('dist');
}

// Bundle with esbuild
execSync('npx esbuild src/index.ts --bundle --format=iife --global-name=tl --minify --outfile=dist/tl.min.js');
const bundledJS = fs.readFileSync(path.join(process.cwd(), 'dist/tl.min.js'), 'utf8');

const header = `<style id="translux-styles">\n${coreCSS}\n${generateFourthwallCSS()}\n</style>`;
const footer = `<script>\n${bundledJS}\n${getFourthwallScript()}\n</script>`;

// Write to dist/ as requested
fs.writeFileSync(path.join(process.cwd(), 'dist/header.html'), header);
fs.writeFileSync(path.join(process.cwd(), 'dist/footer.html'), footer);

console.log('✅ Success! Output split into dist/header.html and dist/footer.html');
