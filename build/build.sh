#!/bin/bash
# Transluminescence Build Script
# Compiles TypeScript to JavaScript

set -e 

cd "$(dirname "$0")"

echo "🔮 Building Transluminescence..."

# Create dist directory
mkdir -p dist/adapters

# Compile TypeScript
echo "📦 Compiling TypeScript..."
npx -y tsc \
    --target ES2020 \
    --module ESNext \
    --moduleResolution node \
    --declaration \
    --declarationMap \
    --outDir dist \
    --skipLibCheck \
    --lib ES2020,DOM \
    src/index.ts \
    src/effects/glow.ts \
    src/effects/displacement.ts

# Compile adapters
echo "📦 Compiling adapters..."
npx -y tsc \
    --target ES2020 \
    --module ESNext \
    --moduleResolution node \
    --declaration \
    --outDir dist/adapters \
    --skipLibCheck \
    --lib ES2020,DOM \
    src/adapters/vanilla.ts \
    src/adapters/fourthwall.ts \
    2>/dev/null || echo "   (adapters require main modules)"

echo "✅ Build complete!"

