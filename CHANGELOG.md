# v5 — Audit and workflow upgrade

## Reference diff
- Reviewed the nine-page replacement allocation reference. The replacement is byte-identical to the previously supplied reference; the two replacement images also match the earlier pair.
- All 30 allocation groups were present. Normalized the complaint-queue casing and made the non-Vikram physical-card reply's CE team explicit.
- Added an interactive searchable guide preserving separate online-transaction OTP and app/portal OTP routes.
- Reference specifies verification, routing and mandatory fields, not numeric TATs or full dropdown taxonomy. No new deadlines were invented. Additional categories are illustrative practice variations.

## Workflow fixes
- Exact account/card/PAN/mobile lookup, no-result handling, partial identifier clarification, linked-account selection and mandatory sender comparison.
- Locked account findings for mismatches/missing details, and allow-listed safe verification-only replies. No arbitrary customer disclosure in a restricted simulation.
- Required five interaction fields (type/category/subcategory/call type/call status) with inline errors, before sending, resolving or transferring.
- Correct-team transfer feedback; multi-concern handoff comment validation; internal forward limited to relevant practice team.
- Independent reply, reply-all and internal-forward drafts; sender/allow-listed CC, duplicate, syntax, BCC and internal-note validation.
- Team Open → Pick → My Open; draft auto-save, Pending with reason, resume, resolve, reopen with fresh verification, case history and stable legacy IDs.
- Context-aware five-part writing checks, safe language feedback, English corrections, and draft/model comparison.
- Mobile-visible search, desktop Ctrl+G, dense compact independently designed panes and responsive dialogs.
- Preserve quiz, knowledge quadrant, revision scheduling, bookmarks, coaching, export and timed assessment. Timed assessment uses dedicated cases rather than resetting pre-existing tickets.

## New synthetic scenarios (28; 25 regular and 3 timed)
Limit decrease; payment not reflected; lost card/block; deblock; annual fee reversal; billed finance charge; overlimit charge; Fitpass redemption; missing activation benefit; auto-debit activation; EMI deactivation/closure; settlement; NPA/charge-off; renewal; failed transaction; missing mobile-app OTP; portal limit mismatch; excess credit refund; unregistered statement sender; missing details/mobile update; linked-card lookup; partial lookup; invalid ID; statement + damaged card; online purchase OTP; and three timed exercises covering payment, limit and reward redemption.

All 34 legacy exercise IDs are retained, giving 62 exercises in total. No original screenshots, source documents or real customer details are included.

## Tests
Run `regression.html` to check desktop, 360px, 390px and 420px workflows in isolated session storage. The harness checks the specific paths listed in its report; it is not a substitute for an enterprise security or accessibility audit.
