import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Self-hosted fonts (SIL OFL 1.1), Latin subset only, so the PWA works offline.
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-700.css';
import './index.css';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';

// A screen's code failed to download after a new version was published: reload once to get the new files.
window.addEventListener('vite:preloadError', (e) => {
  try {
    if (sessionStorage.getItem('oa.reloadedForChunk')) return;
    sessionStorage.setItem('oa.reloadedForChunk', '1');
  } catch {
    return;
  }
  e.preventDefault();
  window.location.reload();
});

// Request persistent storage for offline PWA reliability on mobile browsers
if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
  navigator.storage.persist().catch(() => {
    // Non-blocking fallback if user agent declines persistence
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary scope="app">
      <App />
    </ErrorBoundary>
  </StrictMode>
);
