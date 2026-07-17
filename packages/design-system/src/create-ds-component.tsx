'use client';

import { createElement, useSyncExternalStore } from 'react';
import { getDesignSystemNamespace, isDesignSystemReady, subscribeDesignSystemReady } from './runtime';

/**
 * Wraps one named export of the vendored bundle as a typed React component.
 * Renders nothing until the bundle has loaded on the client — see
 * Engineering Architecture §14 (audit finding: retire in-browser Babel /
 * ship precompiled JSX) for why this bridge exists instead of a static import.
 */
export function createDsComponent<P extends object>(name: string) {
  function DsComponent(props: P) {
    const ready = useSyncExternalStore(subscribeDesignSystemReady, isDesignSystemReady, () => false);
    if (!ready) return null;
    const ns = getDesignSystemNamespace();
    const Component = ns?.[name];
    if (!Component) return null;
    return createElement(Component, props as Record<string, unknown>);
  }
  DsComponent.displayName = `Ds(${name})`;
  return DsComponent;
}
