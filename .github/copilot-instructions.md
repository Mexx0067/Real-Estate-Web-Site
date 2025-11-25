## Purpose

This repository is a minimal Vite + React application. These instructions help an AI coding agent work productively by describing the big-picture architecture, developer workflows, project-specific conventions, and concrete examples from the codebase.

## Big picture

- **Frontend app**: A client-only React app built with Vite. Key entry points: `index.html`, `src/main.jsx`, and `src/App.jsx`.
- **Build / dev server**: Uses Vite for dev server, HMR, and production build (`vite`, `vite build`, `vite preview`).
- **No backend yet**: A `server.js` file exists but is empty/unused — treat it as not part of the current runtime unless the task explicitly requires adding a server.

## Key files and where to look

- `package.json` — scripts and dependencies. Use `npm run dev`, `npm run build`, `npm run preview`, and `npm run lint`.
- `vite.config.js` — Vite configuration; uses `@vitejs/plugin-react`.
- `src/App.jsx`, `src/main.jsx` — main React components and app bootstrapping.
- `public/` and `src/assets/` — static assets. Note: `import '/vite.svg'` references the project root/public asset.
- `eslint.config.js` — ESLint configuration (project enforces some lint rules).

## Dev / build / lint commands (concrete)

- Install: `npm install`
- Start dev server: `npm run dev` (Vite dev server, default port 5173)
- Build production bundle: `npm run build` (produces `dist/`)
- Preview production build: `npm run preview` (runs Vite preview)
- Lint project: `npm run lint`

When editing code, prefer changes that keep HMR working (edit `src/*.jsx` or `src/*.css`).

## Project-specific conventions / patterns

- Code is ESM: `package.json` contains `"type": "module"`. Use `import`/`export` syntax.
- UI code is plain JavaScript/JSX (no TypeScript). Avoid introducing TS unless task specifies migrating.
- Asset imports: local assets live in `src/assets` and public root assets are imported with leading `/` (e.g., `import viteLogo from '/vite.svg'`).
- Minimal router/state: current template uses simple component state hooks (e.g., `useState` in `src/App.jsx`). Follow existing simple patterns rather than adding heavy frameworks.

## Integration points & external dependencies

- React 19.x and `@vitejs/plugin-react` are primary dependencies. Changes that affect Vite plugin config should be made in `vite.config.js`.
- ESLint is configured; run `npm run lint` before committing changes that affect code style.

## Examples (copy-paste friendly)

- Start dev server:

```
npm install
npm run dev
```

- Importing a public asset (root):

```js
import viteLogo from '/vite.svg'
```

- Importing a local source asset:

```js
import reactLogo from './assets/react.svg'
```

## Editing guidance for AI agents

- Keep changes localized: modify `src/` files and `vite.config.js` only unless task explicitly needs other files.
- Preserve existing ESLint rules; if new dependencies are added, update `package.json` and include a short rationale in the PR description.
- If the task requires a backend, note that `server.js` is present but empty — request clarification before implementing a server-side component and prefer adding a separate `server/` directory for non-trivial backends.

## Where tests / CI would live

- This template has no tests or CI configuration. If asked to add tests, suggest a lightweight approach (Vitest or Jest) and add `test` scripts to `package.json`.

## Notes & gotchas

- This is a Vite template: HMR behavior depends on keeping module boundaries clear (avoid side-effectful top-level code that breaks refresh).
- Node ESM behavior: when writing Node scripts (e.g., a future `server.js`), ensure `package.json` `type: module` is accounted for.

---

If any of the above is incomplete or you'd like more detail (examples for routing, state management, or adding a simple backend), tell me which area to expand. I will iterate on this file.
