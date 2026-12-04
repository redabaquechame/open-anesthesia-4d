import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string };

/** Immutable build identity: the commit the build came from (GITHUB_SHA in CI, else local git), plus "-dirty" for uncommitted local builds. */
function commitId(): string {
  const ci = process.env.GITHUB_SHA;
  if (ci) return ci.slice(0, 7);
  try {
    const sha = execSync('git rev-parse --short=7 HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    const dirty = execSync('git status --porcelain --untracked-files=no', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    return dirty ? `${sha}-dirty` : sha;
  } catch {
    return 'unknown';
  }
}

/**
 * Content-Security-Policy for the production build only (dev needs Vite's inline HMR script).
 * GitHub Pages cannot send headers, so it is a <meta> tag; frame-ancestors is not honoured there.
 * Everything is served from the site itself: no CDN, no analytics, no remote fonts.
 * style-src keeps 'unsafe-inline' for the printable sheets opened from Blob URLs (they inherit this policy).
 */
const CSP = [
  "default-src 'self'",
  // 'wasm-unsafe-eval': three.js decodes the compressed anatomy models (meshopt) with WebAssembly. It allows
  // compiling WebAssembly only; JavaScript eval stays forbidden.
  "script-src 'self' 'wasm-unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

const cspPlugin = {
  name: 'oa-csp',
  apply: 'build' as const,
  transformIndexHtml: (html: string) =>
    html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />
    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
};

export default defineConfig({
  // Relative base so the build works on GitHub Pages under /<repo-name>/
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
    __BUILD_COMMIT__: JSON.stringify(commitId()),
  },
  plugins: [
    react(),
    tailwindcss(),
    cspPlugin,
    VitePWA({
      // A new version waits until the user taps « Actualiser » in UpdateToast (src/components/UpdateToast.tsx),
      // so a clinical correction is never served silently from an old offline copy. Registration is done in that component.
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'Open Anesthésie 4D — simulateur d’enseignement de l’anesthésie',
        short_name: 'Anesthésie 4D',
        lang: 'fr',
        description:
          'Simulateur gratuit, sans compte et hors ligne pour apprendre l’anesthésie-réanimation : appareil, ventilation, pharmacologie, crises, programmes officiels.',
        theme_color: '#05070a',
        background_color: '#05070a',
        display: 'standalone',
        orientation: 'any',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webp,woff2,glb,json}'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: /\.(?:glb|ktx2|wasm)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'anesthesia-4d-assets-v1',
              expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 90 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  worker: { format: 'es' },
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        // three.js and its examples (loaders, controls, post-processing) share one lazy chunk;
        // React stays in the entry. Budget: scripts/check-bundle.mjs.
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'three';
          if (id.includes('/node_modules/react/') || id.includes('/node_modules/react-dom/') || id.includes('/node_modules/scheduler/')) return 'react';
          return undefined;
        },
      },
    },
  },
});
