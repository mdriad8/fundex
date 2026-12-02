/**
 * Build-time prerendering entry (not shipped to browsers). scripts/prerender.mjs imports this from the SSR build and
 * renders every route in src/seo/routes.ts to static HTML, so crawlers that don't run JavaScript still see each page's
 * content, title, canonical and structured data.
 */
/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot-reloaded */
import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { StaticRouter } from 'react-router-dom';
import { Writable } from 'node:stream';
import App from './App';

export { routes, notFound, SITE } from './seo/routes';
export { graphFor } from './seo/schema';

export type Rendered = { html: string; head: string };

export function render(url: string): Promise<Rendered> {
  const context: { helmet?: HelmetServerState } = {};
  return new Promise((resolve, reject) => {
    let html = '';
    const sink = new Writable({
      write(chunk, _enc, done) {
        html += chunk.toString();
        done();
      },
      final(done) {
        const h = context.helmet;
        const head = h
          ? [h.title.toString(), h.meta.toString(), h.link.toString(), h.script.toString()].join('\n    ')
          : '';
        resolve({ html, head });
        done();
      },
    });
    const stream = renderToPipeableStream(
      <StrictMode>
        <HelmetProvider context={context}>
          <StaticRouter location={url}>
            <App />
          </StaticRouter>
        </HelmetProvider>
      </StrictMode>,
      {
        // Wait for lazy-loaded pages so the full page (not the Suspense fallback) is written.
        onAllReady() {
          stream.pipe(sink);
        },
        onShellError: reject,
        onError(err) {
          reject(err);
        },
      },
    );
  });
}
