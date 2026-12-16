---
tags:
  - key-value-transformer
  - flownet
  - index
  - node
  - transform
  - tree

summary: |
  The index for `fnetai/key-value-transformer` (`@fnet/key-value-transformer`): a Flownet
  node that recursively traverses nested objects and arrays, passing `(keyOrIndex, value,
  path)` to a callback to rename keys, transform values, or remove entries (returning
  `null`). Composed by the Flownet CLI's `init-modules` to extract inline `m::` modules from
  flow block definitions.

queries:
  # Questions
  - "What is @fnet/key-value-transformer?"
  - "How does the Flownet CLI extract inline m:: modules from a flow definition?"
  - "How do I recursively rename or remove keys in nested objects and arrays?"

  # Noun/keyword phrases
  - "@fnet/key-value-transformer"
  - "recursive key value transform path"

  # Imperative/task forms
  - "Recursively transform keys and values in a nested JavaScript object or array"
---

# `@fnet/key-value-transformer`

A Flownet node that recursively walks nested JavaScript objects and arrays, calling
`callback(keyOrIndex, value, path)` on each entry to rename keys, transform values, or drop
entries when the callback returns `null`.

| Document | What it answers |
|---|---|
| [reference/key-value-transformer.md](expert/reference/key-value-transformer.md) | What it is for, input/output and callback contract, where the Flownet CLI composes it, and how to build and test it. |

Sources synced with it: `src/` (the node) and `fnet/` (its input/output schemas and how-to).
