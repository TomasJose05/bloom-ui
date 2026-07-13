# Bloom UI 🌸

A small, accessible **React component library** built with **TypeScript**, **Vite**
(library mode) and documented with **Storybook**.

Portfolio project demonstrating how to build and package a reusable component
library: typed props, scoped styles, themeable design tokens, generated type
declarations, and a proper npm package layout.

![React](https://img.shields.io/badge/React-18-61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6) ![Storybook](https://img.shields.io/badge/Storybook-8-ff4785)

## Components

| Component | Highlights |
|-----------|-----------|
| **Button** | `primary` / `secondary` / `ghost` / `danger`, three sizes, loading & disabled states, `forwardRef` |
| **Input** | Label, hint and error states with correct `aria-*` wiring |
| **Card** | Optional header/footer, `elevated` / `outlined` variants |
| **Badge** | Six semantic colors, two sizes |
| **Modal** | Rendered in a portal, closes on Escape / overlay click, locks scroll, `role="dialog"` |
| **Spinner** | Three sizes, accessible `role="status"` |

Every component ships full TypeScript types and is themeable via CSS variables.

## Local development

```bash
git clone <your-repo-url>
cd component-library
npm install

npm run storybook       # interactive component explorer at http://localhost:6006
npm run build           # build the library into dist/ (JS + CSS + types)
npm run build-storybook # static Storybook site into storybook-static/
npm run typecheck       # type-check without emitting
```

## Using the library in an app

`react` and `react-dom` are **peer dependencies** (the consuming app provides them).

```bash
npm install bloom-ui
```

```tsx
import { Button, Modal, Badge } from 'bloom-ui';
import 'bloom-ui/styles.css'; // import the styles once, e.g. in main.tsx

function Example() {
  return (
    <div>
      <Badge color="success">Active</Badge>
      <Button variant="primary" onClick={() => alert('hi')}>
        Click me
      </Button>
    </div>
  );
}
```

### Theming

All colors, spacing and radii are CSS custom properties (see
[`src/styles/tokens.css`](src/styles/tokens.css)). Override any of them in your
own CSS to re-theme the whole library:

```css
:root {
  --bloom-color-primary: #0ea5e9;
  --bloom-radius-md: 6px;
}
```

## How it's built

- **Vite library mode** bundles `src/index.ts` into an ESM package
  (`dist/index.js`) with `react` / `react-dom` marked external.
- **vite-plugin-dts** generates a single bundled `dist/index.d.ts`.
- **CSS Modules** keep each component's styles scoped; they're emitted as one
  `dist/index.css` and exposed via the `bloom-ui/styles.css` export.
- **`exports` / `types`** in `package.json` make it resolve like a real
  published package.

## Project structure

```
src/
├── index.ts                 # public API (barrel export)
├── styles/tokens.css        # design tokens (CSS variables)
└── components/
    ├── Button/  (Button.tsx + .module.css + .stories.tsx)
    ├── Input/
    ├── Card/
    ├── Badge/
    ├── Modal/
    └── Spinner/
.storybook/                  # Storybook config
```

## Possible next steps

- Unit tests with Vitest + Testing Library
- Publish to npm (`npm publish --access public`)
- Add a focus-trap to the Modal and more form components
