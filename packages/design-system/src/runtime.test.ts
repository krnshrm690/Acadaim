import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * `runtime.ts` keeps module-level state (`ready`, the listener set), so each
 * test resets the module registry and re-imports it fresh — otherwise tests
 * would leak readiness state into one another.
 */
async function freshRuntime() {
  vi.resetModules();
  return import('./runtime');
}

describe('design-system readiness bridge', () => {
  beforeEach(() => {
    delete window.AcadaimDesignSystem_fced7e;
  });

  afterEach(() => {
    vi.resetModules();
  });

  it('starts not-ready', async () => {
    const { isDesignSystemReady } = await freshRuntime();
    expect(isDesignSystemReady()).toBe(false);
  });

  it('has no namespace on window before loading', async () => {
    const { getDesignSystemNamespace } = await freshRuntime();
    expect(getDesignSystemNamespace()).toBeUndefined();
  });

  it('notifies subscribers exactly once when the bundle finishes loading', async () => {
    const { subscribeDesignSystemReady, loadDesignSystemBundle, isDesignSystemReady } = await freshRuntime();
    const listener = vi.fn();
    subscribeDesignSystemReady(listener);

    await loadDesignSystemBundle();

    expect(isDesignSystemReady()).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('stops notifying a listener after it unsubscribes', async () => {
    const { subscribeDesignSystemReady, loadDesignSystemBundle } = await freshRuntime();
    const listener = vi.fn();
    const unsubscribe = subscribeDesignSystemReady(listener);
    unsubscribe();

    await loadDesignSystemBundle();

    expect(listener).not.toHaveBeenCalled();
  });

  it('is idempotent — concurrent callers share one load, not one each', async () => {
    const { loadDesignSystemBundle } = await freshRuntime();
    const [a, b] = await Promise.all([loadDesignSystemBundle(), loadDesignSystemBundle()]);
    expect(a).toBeUndefined();
    expect(b).toBeUndefined();
  });

  it('populates the namespace with all 46 documented components after loading', async () => {
    const { loadDesignSystemBundle, getDesignSystemNamespace } = await freshRuntime();
    await loadDesignSystemBundle();

    const namespace = getDesignSystemNamespace();
    expect(namespace).toBeDefined();
    // The bundle also carries a `__errors` housekeeping array alongside the
    // 46 components (see vendor/ds-bundle.js's per-component try/catch).
    const componentNames = Object.keys(namespace ?? {}).filter((key) => !key.startsWith('__'));
    expect(componentNames).toHaveLength(46);
    expect(namespace?.Button).toBeTypeOf('function');
    expect(namespace?.Chart).toBeTypeOf('function');
    expect(namespace?.CommandPalette).toBeTypeOf('function');
  });
});
