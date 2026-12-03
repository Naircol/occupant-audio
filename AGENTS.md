<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Instructions

## General
- Write clean, maintainable and reusable code.
- Avoid unnecessary abstractions.
- Prefer simple solutions over unnecessarily complex ones.
- Explain significant architectural decisions.
- Use sufficiently verbose and descriptive names for variables, functions, and components.

## TypeScript
- Use TypeScript throughout the project.
- Avoid using `any` unless absolutely necessary.
- Prefer explicit types where they improve readability.

## React / Next.js
- Use functional components.
- Prefer server components unless client-side functionality is required.
- Keep components focused and reusable.
- Use the App Router conventions.

## Styling
- Use CSS Modules for component-specific styling.
- Avoid putting component-specific styles in global.css.
- Keep responsive media queries alongside their respective selectors rather than grouping all breakpoints at the bottom of stylesheets.

## Workflow
- Don't modify unrelated files.
- Don't install dependencies without explaining why.
- Explain what you're changing before making significant architectural changes.