import { it, expect, vi, beforeEach, afterEach } from 'vitest';

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.restoreAllMocks();
});

it('logs the Vite Rails message', async () => {
  const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
  await import('../application');
  expect(spy).toHaveBeenCalledWith('Vite ⚡️ Rails');
});

it('logs the guide URL', async () => {
  const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
  await import('../application');
  expect(spy).toHaveBeenCalledWith(
    'Visit the guide for more information: ',
    'https://vite-ruby.netlify.app/guide/rails',
  );
});
