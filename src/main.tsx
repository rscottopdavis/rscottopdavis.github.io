import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/playfair-display';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/plus-jakarta-sans';
import App from './App.tsx';
import { legacyAnchorTarget, normalizePath } from './routes';
import './index.css';

// Backward compatibility: links to the former single-page anchors (https://scottdavis.de/#experience,
// /#case-...) are forwarded to the page that now holds that content. #contact stays on the page it was opened on.
const path = normalizePath(window.location.pathname);
const legacy = path === '/' ? legacyAnchorTarget(window.location.hash) : null;

if (legacy && legacy !== '/') {
  window.location.replace(legacy);
} else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  );
}
