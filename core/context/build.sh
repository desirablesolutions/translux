#!/bin/bash
# Transluminescence Build Script
# Compiles SASS to CSS and TypeScript to JavaScript

set -e

cd "$(dirname "$0")"

echo "🔮 Building Transluminescence..."

# Create dist directory
mkdir -p dist

# Compile SASS
echo "📦 Compiling SASS..."
npx -y sass css/_transluminescence.sass dist/transluminescence.css --no-source-map --style=compressed
npx -y sass css/_transluminescence.sass dist/transluminescence.expanded.css --no-source-map

# Compile TypeScript (standalone, skip lib check to avoid node_modules issues)
echo "📦 Compiling TypeScript..."
npx -y tsc \
    src/index.ts \
    --target ES2020 \
    --module ESNext \
    --moduleResolution node \
    --declaration \
    --outDir dist \
    --skipLibCheck \
    --lib ES2020,DOM

# Compile adapters (skip React/Solid/Vue since they need framework deps)
echo "📦 Compiling vanilla adapter..."
npx -y tsc \
    src/adapters/vanilla.ts \
    --target ES2020 \
    --module ESNext \
    --moduleResolution node \
    --declaration \
    --outDir dist/adapters \
    --skipLibCheck \
    --lib ES2020,DOM \
    2>/dev/null || echo "   (vanilla adapter requires index.ts to be compiled first)"

echo "✅ Build complete!"
echo ""
echo "Output files:"
ls -la dist/
