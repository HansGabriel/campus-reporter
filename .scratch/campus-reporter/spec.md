# Spec: Campus Reporter

Status: ready-for-agent

## Problem Statement

A student messages campus IT: "wifi keeps dropping in lab 2 after lunch". Staff then have to chase which building, since when, and whether it's every laptop. Nothing gets fixed until someone answers. Students don't know what details matter, and they won't fill in a long form.

## Solution

The student types the problem in their own words. The app drafts a report (category, location, summary) and shows it as an editable form. Plain code checks the draft and points at anything missing or made up. Only when the student presses Save does it become a report. If the AI is unavailable, the student's words are kept and the form still works.

## User Stories

1. As a student, I want to type a problem the way I'd text a friend, so that I don't have to learn a form first.
2. As a student, I want the app to fill in the category, location and summary for me, so that reporting takes seconds.
3. As a student, I want to see which fields the AI suggested, so that I know what to double-check.
4. As a student, I want to edit any field before saving, so that the report says what I mean.
5. As a student, I want the app to ask me for the location when I didn't give a real one, so that staff can find the problem.
6. As a student, I want a made-up category to be rejected, so that my report lands in the right queue.
7. As a student, I want Save to stay blocked until the report is complete, so that I don't send something useless.
8. As a student, I want my words kept when the AI is down, so that I never have to retype.
9. As a student, I want to try an example message, so that I can see how it works.
10. As a staff member, I want saved reports listed newest first with category and location, so that I can act on them.
11. As a presenter, I want to clear saved reports, so that every demo run starts clean.
12. As a presenter, I want a switch that pretends the AI is offline, so that I can show the fallback on stage.

## Implementation Decisions

- Three deep modules with small interfaces, all in the domain layer:
  - **draft**: message in, draft out (category, location, summary). Async, like a real model. Simulated with keyword rules; safety words win over everything else; only a specific place (lab or room with a number, or "in/at the" library, canteen or gym) counts as a location. Otherwise location is left blank.
  - **check**: report in, list of problems out. Each problem names its field and a message. Rejects any category outside the fixed list, a blank or whitespace location, and a blank summary.
  - **store**: load, save and clear reports, given any Storage. A saved report gets an id and a timestamp. A broken or unavailable storage never crashes the app.
- The UI tracks, per field, whether the value came from the AI or from the student, so it can label AI suggestions.
- Offline mode fills the summary with the student's message and leaves the rest blank.

## Testing Decisions

- Test only through the three module interfaces (draft, check, store). The UI stays thin and is checked by hand in the demo.
- Expected values come from worked examples in this spec, never recomputed the way the code does.
- Store tests use an in-memory Storage, matching the Web Storage API.

## Out of Scope

- A real AI model, accounts, a server, notifications, photos.
- Duplicate detection (a separate feature, on its own branch).

## Further Notes

The demo runs offline on a projector. Keep it readable from the back of a room.
