'use client';

import type { ComponentType } from 'react';

/**
 * Bridges the vendored, precompiled design-system bundle (`vendor/ds-bundle.js`)
 * into the app. The bundle is plain JS (React.createElement calls, no JSX/Babel
 * at runtime — see Engineering Architecture §14) that expects `React`,
 * `window.lucide`, and `window.Recharts` as globals and attaches every
 * component to `window.AcadaimDesignSystem_fced7e`.
 *
 * This file is the ONLY place those globals get set, and it never re-styles
 * or forks a component — it just wires production React into the bundle the
 * design system shipped.
 */

export const DS_NAMESPACE = 'AcadaimDesignSystem_fced7e';

type DsNamespace = Record<string, ComponentType<Record<string, unknown>>>;

declare global {
  interface Window {
    [DS_NAMESPACE]?: DsNamespace;
  }
}

type Listener = () => void;

let ready = false;
let loadingPromise: Promise<void> | null = null;
const listeners = new Set<Listener>();

export function isDesignSystemReady(): boolean {
  return ready;
}

export function subscribeDesignSystemReady(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function markReady(): void {
  ready = true;
  listeners.forEach((listener) => listener());
}

export function getDesignSystemNamespace(): DsNamespace | undefined {
  if (typeof window === 'undefined') return undefined;
  return window[DS_NAMESPACE];
}

export function loadDesignSystemBundle(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (ready) return Promise.resolve();
  if (loadingPromise) return loadingPromise;

  loadingPromise = (async () => {
    const [ReactNS, ReactDOMNS, LucideNS, RechartsNS] = await Promise.all([
      import('react'),
      import('react-dom'),
      import('lucide'),
      import('recharts'),
    ]);

    const globalWindow = window as unknown as Record<string, unknown>;
    globalWindow.React = ReactNS;
    globalWindow.ReactDOM = ReactDOMNS;
    globalWindow.lucide = { createIcons: LucideNS.createIcons, icons: LucideNS.icons };
    globalWindow.Recharts = RechartsNS;

    // Side-effect import: the vendored bundle has no exports, it just
    // populates window[DS_NAMESPACE] when evaluated.
    // @ts-expect-error -- vendored non-ESM script, no type declarations
    await import('../vendor/ds-bundle.js');

    markReady();
  })();

  return loadingPromise;
}
