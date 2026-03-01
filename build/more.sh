#!/usr/bin/env bash
# ─── Build the TRANSLUX IEEE-830 SRS Spec ──────────────────────────────────
# Run from anywhere — script resolves its own directory.
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONTENT_DIR="$SCRIPT_DIR/content"
OUTPUT="${1:-$SCRIPT_DIR/dist/TRANSLUX-SRS.pdf}"

mkdir -p "$(dirname "$OUTPUT")"

echo "⚙  Compiling TRANSLUX SRS → $OUTPUT"
typst compile --root "$SCRIPT_DIR" "$CONTENT_DIR/INDEX.typ" "$OUTPUT"
echo "✅  Done!"
