import { test, expect } from 'bun:test';
import transform from '../.workspace/bun/dist/default/esm/index.js';

test('recursively renames keys, removes entries returning null, and passes full paths', async () => {
  const seenPaths = [];
  const input = {
    'm::helper': { body: 'return 1' },
    keep: {
      dropMe: 42,
      items: [{ name: 'a' }, { name: 'b' }],
    },
  };

  const out = await transform({
    data: input,
    callback: (key, value, p) => {
      seenPaths.push(p.join('.'));
      if (key === 'dropMe') return null;
      if (typeof key === 'string' && key.startsWith('m::')) {
        const name = key.slice(3);
        return [name, `m::${name}`];
      }
      if (key === 'name') return ['label', value.toUpperCase()];
      return [key, value];
    },
  });

  expect(out).toEqual({
    helper: 'm::helper',
    keep: {
      items: [{ label: 'A' }, { label: 'B' }],
    },
  });
  expect(seenPaths).toContain('keep.dropMe');
  expect(seenPaths).toContain('keep.items.0.name');
  expect(seenPaths).toContain('keep.items.1.name');
});

test('passes through primitives and preserves keys when newKey is undefined', async () => {
  expect(await transform({ data: 'plain', callback: () => null })).toBe('plain');
  const out = await transform({
    data: { a: 1, b: [10, 20] },
    callback: (_key, value) => [undefined, typeof value === 'number' ? value * 2 : value],
  });
  expect(out).toEqual({ a: 2, b: [20, 40] });
});
