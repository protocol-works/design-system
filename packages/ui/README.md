# `@protocol-works/ui`

Portable React primitives for [protocol]works products. The component contracts originate in the
protocol.works website design-system specimens and consume only
`@protocol-works/design-tokens`.

The package has no Next.js, Tauri, or product-runtime dependency. Framework adapters and domain
components stay in their consuming applications.

## Install

```bash
npm install @protocol-works/design-tokens @protocol-works/ui
```

Import Tailwind, the token foundation, and the UI package's source registration:

```css
@import "tailwindcss";
@import "@protocol-works/design-tokens";
@import "@protocol-works/ui/tailwind.css";
```

The UI stylesheet registers the package's compiled component files with Tailwind v4 and defines
the four nested surface recipes.

## Direct imports

Every component has a direct subpath export:

```tsx
import { Button } from "@protocol-works/ui/button";
import { Field } from "@protocol-works/ui/field";
import { Input } from "@protocol-works/ui/input";
import { Heading } from "@protocol-works/ui/heading";
```

There is intentionally no root JavaScript barrel.

## Catalogue

### Actions and forms

- `button` — primary, outline, and ghost actions across light, dark, accent, and signal surfaces
- `checkbox`
- `field` — accessible label, helper, required, and error wiring
- `input`
- `number-field`
- `segmented-control`
- `slider`
- `switch`
- `textarea`

### Layout and surfaces

- `card`
- `cluster`
- `divider`
- `empty-state`
- `grid`
- `section`
- `section-header`
- `stack`
- `surface`

### Overlays

- `modal` — focus-trapped dialog with focus restoration and inert background handling
- `popover`
- `tooltip` — accessible Radix tooltip with optional shortcut presentation

### Content and feedback

- `list`
- `note` — informational, success, warning, and error notices with optional action or dismissal
- `quote`
- `skip-link`
- `spinner`
- `status`
- `tag`
- `visually-hidden`

### Typography

- `body`
- `caption`
- `code`
- `display`
- `heading`
- `lead`
- `signal`

## Product adapters

Next.js navigation, optimized images, theme persistence, Tauri integration, and product-specific
visual recipes should wrap these primitives locally. For example, the website retains its
`next/link` adapter, while Rabbithole retains instrument-specific controls and backend toast
orchestration.

## Development

From the repository root:

```bash
npm run check
npm pack --dry-run --workspace @protocol-works/ui
```
