import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import '@fontsource-variable/inter';
import '@fontsource-variable/inter-tight';
import 'lenis/dist/lenis.css';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

// Production pages are prerendered at build time (scripts/prerender.mjs), which stamps the route on #root. Hydrate when
// that route is the one being viewed, so the HTML search engines and first-time visitors see is reused. Otherwise (the
// shared 404.html, or `npm run dev` where the root is empty) render from scratch.
const here = window.location.pathname.replace(/\/+$/, '') || '/';
if (root.firstElementChild && root.dataset.path === here) {
  hydrateRoot(root, app);
} else {
  root.textContent = '';
  createRoot(root).render(app);
}
