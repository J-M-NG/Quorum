# Quorum

Seeded strategic dilemma laboratory exploring two-level Principal-Agent dynamics, philosophical objectives, cognitive lenses, and micro-to-macro systemic cascades across business, markets, and public policy.

## Architecture

- `src/engine/`: Pure deterministic TypeScript simulation engine (zero React/DOM imports, zero `Math.random()`).
- `src/content/`: Balanced Triad scenarios, real-world historical case parallels, and concept reference cards.
- `src/state/`: Finite-state reducer managing runs and view state.
- `src/ui/`: React views styled with `J-M-NG/ui-kit` (`src/ui-kit/ui-kit.css` + `src/styles/project.css`).

## Commands

- `npm install`: install dependencies
- `npm run dev`: start local development server
- `npm test`: run Vitest unit and determinism tests
- `npm run typecheck`: run strict TypeScript check
- `npm run build`: verify types and build production bundle to `dist/`
