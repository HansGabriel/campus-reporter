# Code review: Campus Reporter (main)

Fixed point: `eb89179` (spec commit). Reviewed with `/code-review`, both axes run in one pass.

## Standards

- **Possible Primitive Obsession:** `Draft.category` is a plain string, not `Category`. Kept on purpose: a draft may be blank or hold a made-up value until `checkReport()` rejects it. Judgement call, no change.
- No documented-standard breaches. Domain logic stays in `src/domain/`, components stay thin (CLAUDE.md).

## Spec

- **Partial (story 5, story 7):** a field with a problem was shown in red, but the control itself wasn't marked invalid, so a screen reader wouldn't say what to fix. **Fixed:** `aria-invalid` and `aria-describedby` point at the field's problem message.
- **OK:** AI suggestions are labelled per field (story 3), Save stays blocked until the check passes (story 7), the message survives offline mode (story 8).
- **Open:** offline mode is tested at the domain seam (`offlineDraft`), but the switch itself is only checked by hand in the demo. Accepted for now: the UI is out of the test seams agreed in the spec.

Summary: Standards 1 finding (judgement call, kept). Spec 2 findings, worst one fixed (screen reader feedback on invalid fields).
