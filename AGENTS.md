# Quorum

## Project memory
Long-term memory lives in `J-M-NG/obsidian-vault` at `01-Projects/quorum/`.
If attached:
- **At start:** read the vault's `AGENTS.md`, `01-Projects/quorum/README.md`, and top 35 lines of `log.md`. Load `tasks.md`, `tech.md`, and `decisions.md` on demand only.
- **Exclusions:** never scan `obsidian-vault/Templates/` or unrelated `01-Projects/*` folders.
- **At end:** prepend 3–5 bullets to `log.md`, update `tasks.md` / `decisions.md` only if changed, commit and push both repositories.

## Architecture rules
- **Pure engine:** `src/engine/` must have zero React/DOM imports and zero `Math.random()` calls; all randomness flows through `prng.ts`.
- **UI kit:** use the `jm-ui-kit` skill. Never read or edit `src/ui-kit/ui-kit.css`; keep overrides and interim `jm-` classes in `src/styles/project.css`.

## Agent teams
For multi-step changes across multiple files, follow `03-Resources/agent-teams.md` in the vault (fast tier explores/executes briefs, balanced tier runs QA). Keep small or tightly coupled edits inline.

## Naming & style
- Branches: `quorum/<type>-<short-description>`. Commits and PR titles start with `quorum:`.
- Use British English, ISO dates in metadata, zero emojis, and zero em dashes.
