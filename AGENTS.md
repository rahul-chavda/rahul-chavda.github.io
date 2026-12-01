# Agent instructions

## Approach

- **Think before acting**: search and locate relevant code first, read only targeted files or line ranges, and plan the minimal change.
- **Avoid context overload**: exclude generated and dependency directories (`apps/blog/public/labs/`, `dist/`, `.astro/`, `.turbo/`, `node_modules/`) when searching or reading, and inspect only relevant lines from command output.
- **Ask, don't guess**: if requirements or intent are ambiguous, ask for clarification before implementing.
- **Strict scope**: make no unrequested changes, refactors, or fixes. Report unrelated issues you notice, but do not act on them.
- **No unrequested destructive actions**: do not run `npm run clean`, destructive git commands, or `git commit` unless explicitly requested.
- **Verify before done**: run the required checks after your final edit.

## Output

- **Thorough reasoning, concise output**: reason carefully, then respond with minimal, high-signal text.
- **No fluff**: drop pleasantries and filler words (e.g., "just", "basically", "actually", "simply").
- **Evidence-only reporting**: cite only file paths, symbols, behavior, and command outputs directly observed in this session.

## Project overview

This repository is an npm-workspaces monorepo. The Astro site lives in `apps/blog/`; each interactive lab in `labs/` is an independent Vite workspace. Turborepo builds the labs before the blog.

Documentation (read on demand only when the task requires it):

- `docs/ADDING_A_NEW_LAB.md`: creating or integrating a new lab.
- `docs/EMBEDDING_LABS.md`: embedding a lab in an Astro page or post.
- `docs/MAINTENANCE.md`: development, build, and workspace workflows.
- `docs/ARCHITECTURE.md`: monorepo structure and lab lifecycle design.

## Working in this repository

- Use npm workspaces; add a dependency to the workspace that uses it, not to the root by default.
- Keep lab dependencies and implementation isolated from `apps/blog/`.
- Treat `apps/blog/public/labs/` as generated build output. Do not edit or commit its bundles; build a lab to regenerate them.
- Labs embedded in the blog must output `bundle.js` and `style.css` under `apps/blog/public/labs/<lab>/`, scope their CSS to their mount root, and clean up mounted resources during Astro page transitions. Follow existing lab implementations and `docs/ADDING_A_NEW_LAB.md`.
- The root `npm run dev` starts only the blog. Use `npm run watch:<lab>` alongside it to develop a lab in the blog; `npm run dev:<lab>` runs the lab standalone.
- Use the existing `modern-web-guidance` skill in `.agents/skills/` for applicable browser, HTML, CSS, accessibility, or client-side JavaScript changes.

## Validation

- Run `npm run build` after code or config changes (builds all labs and the Astro site); skip it for doc-only edits.
- There are no root test or lint scripts; do not report those checks as run unless they have been added.
- Update the relevant guide only when a change alters documented workflows or architecture.
