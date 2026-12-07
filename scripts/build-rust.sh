#!/usr/bin/env bash
# Create by LamberthRumpaidus
set -euo pipefail
cd "$(dirname "$0")/.."
rustup toolchain install stable --profile minimal
rustup target add wasm32-unknown-unknown --toolchain stable
export RUSTUP_TOOLCHAIN=stable
if ! command -v wasm-pack >/dev/null 2>&1; then
  cargo install wasm-pack --locked
fi
cargo test
rm -rf dist
mkdir -p dist
cp -R assets docs dist/
cp index.html documentation.html design-system.html 404.html robots.txt sitemap.xml site.webmanifest dist/
wasm-pack build --release --target web --out-dir dist/pkg --out-name portfolio --no-pack
# Remove package-local ignore file so deploy includes the generated binary.
rm -f dist/pkg/.gitignore
test -s dist/pkg/portfolio.js
test -s dist/pkg/portfolio_bg.wasm
