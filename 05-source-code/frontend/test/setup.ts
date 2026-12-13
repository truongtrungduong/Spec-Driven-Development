// Vitest setup – same DS bootstrap order as the app (ADR-005): window.React first, then the DS bundle.
import '@testing-library/jest-dom/vitest';
import * as React from 'react';
(window as unknown as { React: typeof React }).React = React;
await import('@ds/components/bundle.js');
