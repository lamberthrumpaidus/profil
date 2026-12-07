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

# Bundle the same Rust core into the serverless function, without filesystem-dependent WASM loading.
mkdir -p netlify/rust-contact
cp dist/pkg/portfolio.js netlify/rust-contact/contact.mjs
node --input-type=module -e "import fs from 'node:fs'; fs.writeFileSync('netlify/rust-contact/binary.mjs','export default '+JSON.stringify(fs.readFileSync('dist/pkg/portfolio_bg.wasm').toString('base64'))+';\\n')"
node --input-type=module -e "import {initSync,prepare_contact} from './netlify/rust-contact/contact.mjs'; import binary from './netlify/rust-contact/binary.mjs'; initSync({module:Buffer.from(binary,'base64')}); if(JSON.parse(prepare_contact('{}','','')).status!==400) process.exit(1)"
