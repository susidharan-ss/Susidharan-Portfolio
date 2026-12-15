---
stack: typescript-react-vite
runtime_image: node:22
setup: npm ci
lint: npm run typecheck
test: npm run typecheck
build: npm run build
default_branch: main
protected_paths:
  - .github/
  - package-lock.json
  - .env
  - .env.*
related_repos: []
---

# Project notes

## Architecture
- Static single-page portfolio: React 19 + TypeScript + Vite 8, Tailwind CSS 4 (via `@tailwindcss/vite`), framer-motion for animation, lucide-react icons.
- `src/main.tsx` mounts `src/App.tsx`, which composes the page from `src/sections/*` (Hero, About, Projects, CaseStudy, Skills, Experience, Education, Process, Highlights, Contact, Footer).
- `src/components/*` holds shared UI (Navbar, mockups, art, motion helpers, `ui.tsx`).
- `src/content/*` holds all copy and data (`portfolio.ts`, `projects.ts`, `types.ts`). Edit content there, not in section components.
- `src/hooks/` holds hooks (`useActiveSection`); `src/index.css` holds Tailwind and global styles.
- `public/` holds static assets (photos, app screenshots). There is no backend and no live service.

## Conventions
- Strict TypeScript; keep `npm run typecheck` clean.
- Function components, named by file; data typed via `src/content/types.ts`.
- Styling uses Tailwind utility classes; avoid adding new CSS files.
- Avoid new dependencies unless needed.

## What not to touch
- `.github/` (agent workflows and tools), `package-lock.json` (change only through npm), `.env*`, and `.agent-base/`.
- Do not commit `dist/` or `node_modules/`.

## How to write tests
- There is currently no test runner or linter. `npm run typecheck` is the lint and test gate, and `npm run build` also type-checks.
- If tests are added, use Vitest with jsdom and Testing Library. They must be hermetic, with no network or live services. Add a `test` script to `package.json` and update the header above.
