// Create by LamberthRumpaidus
import init, {render_catalog, render_expertise, filter_documents} from '../../pkg/portfolio.js';
try {
  await init();
  window.PORTFOLIO_RUST = Object.freeze({render_catalog, render_expertise, filter_documents});
  document.documentElement.dataset.portfolioEngine = 'rust-wasm';
  window.dispatchEvent(new Event('portfolio-rust-ready'));
} catch (error) {
  console.warn('Rust WebAssembly unavailable; retaining the compatible renderer.', error);
}
