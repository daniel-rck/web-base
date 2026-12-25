# Claude Code instructions for web-base

This is the shared tooling repo for my web apps. The full architecture
and conventions live in `docs/specs/`. **Read those before making changes.**

## Reading order

For any task in this repo, start with `docs/specs/00-overview.md`. It points to
the spec relevant to what you're doing:

| Working on… | Spec |
|---|---|
| Repo structure, root configs | `01-monorepo-structure.md` |
| The CLI (commands, manifest format, file copy logic) | `02-cli.md` |
| A specific template under `cli/templates/` | `03-templates.md` |
| The shared layout system, design tokens | `04-layout-system.md` |
| The Claude Code skill under `skill/` | `05-skill.md` |
| Reusable GitHub Actions workflows | `06-workflows.md` |
| Stack decisions, version pins, anti-patterns | `07-conventions.md` |
| Migrating one of the existing apps | `08-app-migrations.md` |

## Workflow

We use spec-driven development:

1. **Specs are the source of truth.** Code follows the spec, not the other way around.
2. **Specs are living documents.** When the design changes, update the spec in the same change. Don't archive specs; use Git for history.
3. **The compiler / oxlint + oxfmt / tests are the gatekeepers.** After any change run:
   - `bun run typecheck`
   - `bun run lint`
   - `bun run test`

   `bun run format` applies oxfmt; `cli/templates/` and `*.md` are excluded from it.
4. **Commit messages use conventional commits** (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`).

## Implementation guidance

- TypeScript strict, including `noUncheckedIndexedAccess`. Don't disable rules globally.
- One concern per file. Helpers that have grown past ~150 lines probably want splitting.
- oxlint lints, oxfmt formats — don't add ESLint, Prettier or Biome configs.
- Bun is the runtime + package manager. Don't introduce npm/yarn/pnpm lock files.
- `cli/dist/index.js` is committed, because `bunx github:…` runs it without a build. After any change under `cli/src/` run `bun run build` and commit the bundle; CI fails when it is stale.
- Docs are tested: `cli/src/docs/*.test.ts` checks the hue table, theme tokens, pins, workflow hardening and the skill against the code. Fix the doc or the code, not the test.
- Dependency versions for the apps live only in `cli/templates/pins.json`. Templates are tested in `cli/template-tests/`.
- User-visible changes go into `CHANGELOG.md` under `[Unreleased]`; versioning rules are in spec 02.
- The CLI must run via `bunx github:daniel-rck/web-base ...` after `bun run build`. Verify with the `tools-ci.yml` workflow.

## When something isn't in the specs

If a decision needs to be made that the specs don't cover:

1. Make the smallest reasonable choice that fits the existing patterns
2. Document it in the matching spec file in the same PR
3. Flag it in the PR description so I can confirm or correct
