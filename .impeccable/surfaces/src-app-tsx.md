---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

Scope: the whole Campus Reporter screen (composer, report form, saved list).
Mode: Operate. A student completes one task: turn a message into an approved report.
Audience: CPU students in a hurry, on a phone or a lab computer; also projected on stage at the Code 99 keynote.
Constraints: works offline (no web fonts), readable from the back of a room, keyboard accessible.

## Direction contract

THESIS: Every field shows who wrote it. The form is a provenance record (AI suggested, you edited, still missing), refusing the chat-bubble AI demo and the anonymous web form.

OWN-WORLD: Cool lab-white ground (#F5F6F8), graphite ink, one ballpoint blue for anything the AI suggested, a muted green for passed checks, a brick red for problems. Platform system sans so it feels native on the lab Mac. White field cards with a full 1px border, 12px radius; small pill chips with a real icon naming each field's source.

STORY: The student types the problem, presses Draft, sees blue "AI suggested" chips, fixes the one red field, presses Save, and the report drops into the saved list. With the AI off, their words stay and the chips say "You".

FIRST VIEWPORT: Slim top bar (name left, offline switch right). Below, two columns: left the message box with example pills and the Draft button; right the report with a four-step progress line (Write, Draft, Check, Save) above the three field cards and the Save button. Saved reports sit below as a compact list.

FORM: provenance-first form, position 1 of 1; seed: none (pinned) "simple and professional and not too much slop feel to it"

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
