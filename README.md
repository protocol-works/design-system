# [protocol]works design system

Shared design foundations for [protocol]works products.

The initial package, `@protocol-works/design-tokens`, is deliberately smaller than a component
library. It owns the brand palette, canonical light and dark theme values, typography, bundled
font dependencies, motion, geometry, and Tailwind CSS v4 aliases. Each product continues to own
its application-specific semantic roles, component APIs, and runtime theme persistence.

## Status

`0.x` foundation. The package is ready for local consumption and validation. First publication
will follow creation of the `protocol-works` npm organization and selection of the repository and
package license.

## Install

```bash
npm install @protocol-works/design-tokens
```

Import Tailwind first, then the shared foundation:

```css
@import "tailwindcss";
@import "@protocol-works/design-tokens";
```

The default export includes the self-hosted font CSS, namespaced tokens, light/dark theme
bindings, and Tailwind aliases. More selective consumers may import:

```css
@import "@protocol-works/design-tokens/fonts.css";
@import "@protocol-works/design-tokens/tokens.css";
@import "@protocol-works/design-tokens/tailwind.css";
```

Set `data-theme="light"` or `data-theme="dark"` on the document root. With no attribute, the
shared CSS renders the light theme. Consumers decide how to detect, persist, and synchronize the
preference.

## Token layers

- `--pw-palette-*`: stable brand colors.
- `--pw-color-*`: active semantic theme values.
- `--pw-font-*`, `--pw-text-*`, `--pw-leading-*`: typography.
- `--pw-duration-*`, `--pw-ease-*`: motion.
- `--pw-border-*`, `--pw-radius-*`, `--pw-shadow-*`: geometry and elevation.
- `--pw-focus-*`, `--pw-hit-target-min`, `--pw-icon-*`: interaction and sizing.

`tailwind.css` exposes utilities such as `bg-background`, `text-foreground-muted`,
`border-rule`, `bg-accent-clay`, `font-sans`, `text-body`, `rounded-tight`, `duration-quick`,
and `ease-edit`.

## Fonts

DM Sans, DM Mono, and DM Serif Display are delivered through Fontsource packages and are bundled
by consuming applications for offline runtime use. The font packages are licensed under the SIL
Open Font License 1.1.

## Development

```bash
npm install
npm run check
npm pack --dry-run
```
