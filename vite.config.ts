import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Connect, Plugin } from 'vite';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { createReportHandlers } from './server/handlers';

function normalizeBase(value: string): string {
  let base = value.trim();
  if (!base.startsWith('/')) base = `/${base}`;
  if (!base.endsWith('/')) base = `${base}/`;
  return base;
}

/**
 * Mounts the same Node handlers used by Vercel Functions during `vite dev`
 * and `vite preview`. Without provider env vars they answer
 * `{ emailConfigured: false }` / 503, letting the UI show its offline fallback.
 */
function reportApiPlugin(env: NodeJS.ProcessEnv): Plugin {
  const handlers = createReportHandlers({ env });
  const attach = (middlewares: Connect.Server): void => {
    const respond = (promise: Promise<void>, res: ServerResponse): void => {
      void promise.catch(() => {
        if (!res.headersSent) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: false, error: 'INTERNAL_ERROR' }));
        } else {
          res.end();
        }
      });
    };
    middlewares.use('/api/report-status', (req: IncomingMessage, res: ServerResponse) => {
      respond(handlers.status(req, res), res);
    });
    middlewares.use('/api/send-report', (req: IncomingMessage, res: ServerResponse) => {
      respond(handlers.send(req, res), res);
    });
  };

  return {
    name: 'iq-test-report-api',
    configureServer(server) {
      attach(server.middlewares);
    },
    configurePreviewServer(server) {
      attach(server.middlewares);
    },
  };
}

export default defineConfig(({ command, mode }) => {
  const fileEnv = loadEnv(mode, process.cwd(), '');
  const runtimeEnv: NodeJS.ProcessEnv = { ...fileEnv, ...process.env };
  const base = normalizeBase(
    runtimeEnv.VITE_BASE_PATH || (runtimeEnv.VERCEL ? '/' : command === 'build' ? '/iq-test/' : '/'),
  );

  return {
    base,
    plugins: [
      react(),
      reportApiPlugin(runtimeEnv),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: 'auto',
        includeAssets: [
          'favicon.svg',
          'icons/apple-touch-icon.png',
          'icons/icon-192.png',
          'icons/icon-512.png',
          'icons/icon-maskable-512.png',
          'og-cover.png',
        ],
        manifest: {
          id: base,
          name: 'IQ Test — Ragionamento',
          short_name: 'IQ Test',
          description:
            'Test di ragionamento originale: 30 domande, 4 aree cognitive, 9 lingue. Report trasparente, download e uso offline.',
          lang: 'it',
          start_url: base,
          scope: base,
          display: 'standalone',
          display_override: ['standalone', 'minimal-ui'],
          orientation: 'any',
          background_color: '#F4F0E8',
          theme_color: '#12151F',
          categories: ['education', 'productivity', 'utilities'],
          icons: [
            { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
            { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
          screenshots: [
            {
              src: 'screenshots/home-desktop.png',
              sizes: '1280x720',
              type: 'image/png',
              form_factor: 'wide',
              label: 'IQ Test — home',
            },
            {
              src: 'screenshots/test-mobile.png',
              sizes: '720x1280',
              type: 'image/png',
              form_factor: 'narrow',
              label: 'IQ Test — domanda del test',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest,woff2,woff,json,txt}'],
          navigateFallback: `${base}index.html`,
          navigateFallbackDenylist: [/^\/api\//],
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        },
      }),
    ],
    server: {
      port: 5173,
      strictPort: true,
    },
    preview: {
      port: 4173,
      strictPort: true,
    },
    build: {
      target: 'es2022',
      sourcemap: false,
      // All nine locales ship in the bundle so switching language stays instant
      // and fully offline; gzip size remains well under 200 kB.
      chunkSizeWarningLimit: 700,
    },
  };
});
