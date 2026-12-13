// Implements: ADR-005 (design-system consumption), NFR-014
// ACME Expense DS ships as a UMD bundle that reads the global window.React and sets window.AcmeDS.
// We expose the app's own React 18.3.1 first, then load the bundle, so the DS and the app share one React.
import * as React from 'react';
import '@ds/tokens.css';
import '@ds/components/bundle.css';

declare global { interface Window { React: typeof React } }

export async function loadDesignSystem(): Promise<void> {
  window.React = React;
  await import('@ds/components/bundle.js');
  if (!window.AcmeDS) throw new Error('ACME Expense DS did not load (window.AcmeDS missing).');
}
