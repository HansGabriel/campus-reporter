# Campus Reporter

Type a campus problem the way you'd text a friend. The AI drafts a report, plain code checks it, and you approve it before it's saved.

Built for the **Code 99: CSS Hackathon 2027** keynote at Central Philippine University, *Vibes Don't Ship*.

## Run it

```bash
npm install
npm run dev      # open the link it prints
npm test         # 11 tests
```

No API key and no internet needed. The "AI" is a stand-in made of keyword rules in `src/domain/draft.ts`, so it works offline and the same way every time. Swap the inside of `draftReport()` for a real model call and everything else stays the same.

## Try it

1. Click **wifi keeps dropping in lab 2 after lunch**, then **Draft my report**. Every field is marked *AI suggested*. Press **Save report**.
2. Click **something's broken near the library**. The location stays blank and the app asks for it, instead of guessing.
3. Turn on **Pretend the AI is offline** and draft anything. Your words are kept and you fill in the rest.

**Clear saved reports** resets the demo.

## How it was built: not by vibe

With [Matt Pocock's agent skills](https://github.com/mattpocock/skills), installed in `.claude/skills/`:

| Step | Skill | What it left behind |
|---|---|---|
| Decide | `/grill-me` | The decisions in the spec |
| Write it down | `/to-spec` | `.scratch/campus-reporter/spec.md` |
| Slice it | `/to-tickets` | `.scratch/campus-reporter/issues/` |
| Build | `/implement` + `/tdd` | `src/domain/*.test.ts`, red then green |
| Review | `/code-review` | `.scratch/campus-reporter/review.md` |

The UI was designed with [Impeccable](https://github.com/pbakaus/impeccable) (`/impeccable`). Product truth is in `PRODUCT.md`.

Install the same skills in your own project:

```bash
npx skills@latest add mattpocock/skills    # pick setup-matt-pocock-skills too
npx skills@latest add pbakaus/impeccable
```

Then run `/setup-matt-pocock-skills` once in your agent.

## Code map

| Path | What it does |
|---|---|
| `src/domain/draft.ts` | The stand-in AI: message in, draft out |
| `src/domain/check.ts` | Plain code that decides what can be saved |
| `src/domain/store.ts` | Saves approved reports in the browser |
| `src/components/` | The screen |
| `docs/DEMO.md` | The live demo script and prompts |
