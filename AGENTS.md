# AGENTS.md

## Purpose

This repository owns the reusable [protocol]works design-system foundation shared by product
repositories. The first package is `@protocol-works/design-tokens`.

## Boundaries

- Keep the token package CSS-first and platform-neutral.
- Shared brand primitives, typography, motion, geometry, and theme values belong here.
- Product-specific semantic roles, runtime theme persistence, and application components stay in
  their consuming repositories until at least two consumers need the same contract.
- Do not add a token compiler while CSS remains sufficient for every consumer.
- Keep raw values in namespaced `--pw-*` custom properties. Tailwind aliases may be unnamespaced
  because they intentionally define the shared utility vocabulary.

## Verification

Run before committing:

```bash
npm run check
npm pack --dry-run
```

Tests must protect the public token names, Tailwind utility generation, light/dark theme values,
and required contrast.
