// Create by LamberthRumpaidus — browser WebAssembly bridge.
import init, * as core from '/pkg/portfolio.js?v=20261208-rust';
try {
  await init();
  window.PORTFOLIO_RUST = Object.freeze({...core});
  document.documentElement.dataset.portfolioEngine = 'rust-wasm';
  window.dispatchEvent(new Event('portfolio-rust-ready'));
} catch (error) { console.warn('Rust WebAssembly unavailable; compatibility mode.', error); }
