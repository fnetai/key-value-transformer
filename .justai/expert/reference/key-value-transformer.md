---
tags:
  - key-value-transformer
  - reference
  - flownet
  - node
  - transform
  - tree

summary: |
  The reference for `@fnet/key-value-transformer`: recursively traverses nested objects and
  arrays, invoking `callback(keyOrIndex, value, path)` at each entry so callers can rename
  keys (`[newKey, newValue]`), transform values, or omit entries (`null`). Covers input,
  callback semantics, output, Flownet CLI `init-modules` composition, and build/test commands.

queries:
  # Questions
  - "How does the callback in @fnet/key-value-transformer work?"
  - "What arguments are passed to the callback in @fnet/key-value-transformer?"
  - "How do I remove a key with @fnet/key-value-transformer?"
  - "Where does the Flownet CLI use @fnet/key-value-transformer?"

  # Noun/keyword phrases
  - "@fnet/key-value-transformer callback path null"
  - "init-modules m:: processor extraction"

  # Imperative/task forms
  - "Walk a nested JSON-like structure and rewrite keys with their full paths"
---

# `@fnet/key-value-transformer`

## What it is for

Compiler passes and data pipelines frequently need to walk an arbitrary tree of nested
objects and arrays, inspect each entry together with its full path from the root, rewrite
keys or values, or strip matching keys — without mutating the input in place.
`@fnet/key-value-transformer` provides that single deterministic traversal function with zero
external runtime dependencies.

## Input

```js
import transform from '@fnet/key-value-transformer';

const result = await transform({ data, callback });
```

| Field | Required | Description |
|---|---|---|
| `data` | yes | Object, array, or primitive value to traverse. Primitives are returned unchanged. |
| `callback` | yes | Synchronous function `(keyOrIndex, value, path) => [newKey, newValue] \| null`. |

### Callback contract

- `keyOrIndex`: string key for objects, numeric index for arrays.
- `value`: current value at that entry.
- `path`: array of keys/indices from the root down to and including `keyOrIndex` (e.g. `['keep', 'items', 0, 'name']`).
- Returning `null` removes the entry from the rebuilt object or array.
- Returning `[newKey, newValue]` writes `newValue` under `newKey` (or keeps `keyOrIndex` when `newKey === undefined`). If `newValue` is a non-null object or array, traversal continues recursively into `newValue`.

## Output

Async function resolving to the rebuilt object or array (or the original value when `data` is
a primitive or `null`).

## Who composes it

- **Flownet CLI flow block module initializer** (`fnetai/cli`):
  `src/builder/block/common/init-modules.js` calls `@fnet/key-value-transformer` on each flow
  block's `node.definition` to find inline `m::` module-processor keys at any nesting depth,
  collect them into `node.definition.modules` under path-derived names (`path.join('_')`),
  and rewrite each key/value to `[statement, 'm::' + name]`.

## Build and test

```bash
# Build ESM and CJS library outputs into .workspace/bun/dist/
fnode build

# Run unit tests against the built ESM output
bun test test
```

The package builds as a library (`app: false`, `cli: false`) on the `node` runtime (moving
to `bun` is tracked in `fnetai/cli#196`).
