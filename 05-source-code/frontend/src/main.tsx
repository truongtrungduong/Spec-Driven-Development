// Implements: ADR-005 bootstrap order – CSS, DS globals, then render.
import { createRoot } from 'react-dom/client';
import { loadDesignSystem } from './ds-bootstrap';
import './styles/layout.css';

loadDesignSystem().then(async () => {
  const { App } = await import('./App');
  createRoot(document.getElementById('root')!).render(<App />);
});
