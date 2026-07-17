import type { ReactNode } from 'react';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * Exercises the real bridge end to end: load the actual vendored bundle in
 * jsdom, wrap a real component name with `createDsComponent`, and assert on
 * rendered DOM — not a mock, not a snapshot.
 */
async function freshDs() {
  vi.resetModules();
  const runtime = await import('./runtime');
  const { createDsComponent } = await import('./create-ds-component');
  return { ...runtime, createDsComponent };
}

describe('createDsComponent', () => {
  beforeEach(() => {
    delete window.AcadaimDesignSystem_fced7e;
  });

  afterEach(() => {
    cleanup();
    vi.resetModules();
  });

  it('renders nothing before the bundle has loaded', async () => {
    const { createDsComponent } = await freshDs();
    const DsButton = createDsComponent<{ children?: ReactNode }>('Button');

    const { container } = render(<DsButton>Book Trial</DsButton>);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders the real Button once the bundle loads', async () => {
    const { createDsComponent, loadDesignSystemBundle } = await freshDs();
    const DsButton = createDsComponent<{ children?: ReactNode }>('Button');

    render(<DsButton>Book Trial</DsButton>);
    await loadDesignSystemBundle();

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Book Trial' })).toBeInTheDocument();
    });
  });

  it('renders nothing for a component name the bundle does not export', async () => {
    const { createDsComponent, loadDesignSystemBundle } = await freshDs();
    const DsNotReal = createDsComponent<{ children?: ReactNode }>('NotARealComponent');

    const { container } = render(<DsNotReal>ignored</DsNotReal>);
    await loadDesignSystemBundle();

    expect(container).toBeEmptyDOMElement();
  });
});
