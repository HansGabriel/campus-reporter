# Live demo script

## Part 1: the app on `main` (about 5 minutes)

1. `git checkout main && npm run dev`
2. Wifi example → Draft → point at the blue *AI suggested* chips → Save.
3. Library example → location turns red, *Needs you* → type "Library" → Save.
4. Offline switch → draft "aircon leaking in room 12" → words kept, chips say *Written by you*.
5. Say it plainly: the AI here is keyword rules, so the demo can't fail on venue wifi.

## Part 2: build a feature live with the loop (about 10 minutes)

Start from a clean `main`. In Claude Code, run these one at a time:

```text
/grill-me I want Campus Reporter to catch duplicate reports. If someone already
reported the same problem in the same place, suggest adding a +1 to it instead
of saving a new report.
```

Answers to give when grilled:
- Same problem = same category and same location, ignoring case and extra spaces.
- The student chooses: "Add +1 to it" or "Save as new". The app never merges by itself.
- A +1 shows as a count ("3 students reported this") and moves the report to the top.

```text
/to-spec
/to-tickets
/implement .scratch/duplicate-reports/issues/01-find-a-matching-report.md
/code-review main
```

## Fallback

If anything goes sideways on stage:

```bash
git stash -u            # park whatever the live run made
git checkout feature/duplicate-reports
npm test && npm run dev
```

That branch holds the same feature, built with the same prompts.
