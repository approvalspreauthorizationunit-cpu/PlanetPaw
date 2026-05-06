import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Suppress PayPal SDK load errors from crashing the preview overlay (e.g., if blocked by an ad blocker)
window.addEventListener('unhandledrejection', (event) => {
  if (event.reason && typeof event.reason.message === 'string' && event.reason.message.includes('PayPal')) {
    event.preventDefault();
  }
});
window.addEventListener('error', (event) => {
  if (event.message && typeof event.message === 'string' && event.message.includes('PayPal')) {
    event.preventDefault();
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
