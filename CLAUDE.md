# Campus Reporter

Students type a campus problem the way they'd text a friend. The app drafts a report, plain code checks it, and the student approves it before it's saved.

## Commands

- `npm run dev`: run the app
- `npm test`: run the tests (Vitest)
- `npm run build`: typecheck and build

## How we work

We build with AI, but not by vibe. Every feature goes through Matt Pocock's skills, in `.claude/skills/`:

1. `/grill-me`: settle every decision before code.
2. `/to-spec`: write the spec to `.scratch/<feature>/spec.md`.
3. `/to-tickets`: thin vertical slices in `.scratch/<feature>/issues/`.
4. `/implement`: one ticket at a time, test first (`/tdd`).
5. `/code-review`: review against the spec before calling it done.

UI work uses `/impeccable`. Product truth is in `PRODUCT.md`.

## Rules

- The AI only suggests. `checkReport()` decides what's valid, and only a person can save.
- Never guess a location. Ask for it.
- Domain logic lives in `src/domain/` and is tested. Components stay thin.

## Agent skills

### Issue tracker

Local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: one `GLOSSARY.md` at the repo root. See `docs/agents/domain.md`.
