# Daily Curiosity — Review Protocol

Daily Curiosity runs autonomously. The founder gets a weekly digest and escalations, not a merge request for every change. Full direction: *Daily Curiosity — Standing Direction* (Google Doc in 01_Project_Bible).

## Roles
| Who | Does |
|---|---|
| Gemini | Scouts topics into Drive `02_Research_Inbox` (Mon/Wed/Fri), including the possible visual evidence for each topic (see [Visual assessment](#visual-assessment)) |
| Claude | Picks topics, writes cards, plans and draws their visuals, builds code, opens PRs |
| Codex | Reviews every PR (`@codex review`), including the visual quality of figures from the PR's screenshots |
| Fact-checker (independent Claude subagent) | Reviews every card draft before it is coded (see [Fact-check gate](#fact-check-gate)) |
| ChatGPT | Second required reviewer of every card draft; writes the weekly digest |

## Rules
1. Every change goes through a pull request. Nothing is pushed straight to `main`.
2. The builder never reviews its own PR. Claude builds; Codex reviews code; a separate fact-checker agent that did not write the text fact-checks content.
3. Reviews cite `file:line` and end with one verdict: **RECOMMEND MERGE**, **CHANGES REQUESTED**, or **FOUNDER DECISION NEEDED**.
4. **Merging is done by the owner with one tap.** The agent environment blocks agents from merging ("merge without review"), so automatic merging is not used. The build task labels a PR `ready-to-merge` and notifies the owner only when:
   - CI is green;
   - Codex found no major issues on the exact head commit;
   - nothing in rule 5 applies.
5. Owner-decision items (label `owner-decision`, never marked ready): anything on the escalation list in [STANDING_DIRECTION.md](STANDING_DIRECTION.md) section 7. That includes:
   - accounts, data collection, analytics or tracking;
   - ads, payments or spending;
   - domains, backends or paid services;
   - a substantial redesign;
   - social features or personalization;
   - removing cards or major features.
   It also includes any change to this protocol, the standing direction or `.github/`.
6. **Content PRs** (label `content`, any new or edited card text, including cover questions, teases, figure labels and numbers) may code only text that the register shows as `APPROVED` for its exact Draft Hash (see [fact-check gate](#fact-check-gate)). A content PR whose coded hashes don't match is never ready.
7. Never commit secrets, `.env` files, keys, or the old `snapshots/` folders. Git history is the archive.
8. `tests/baseline/` pins the original 20 cards and `SRC/daily.js`. A pin may change only when the PR says why and the reviewer confirms that no other card's text and no daily-mapping behavior changed. Two reasons qualify: making room for new cards (existing card text unchanged), or coding a register-`APPROVED` correction to an original card, where the coded entry must hash to its approved Draft Hash.

## Fact-check gate

Owner decisions, 13 and 15 November 2026: card text is fact-checked **before** it is coded, by two independent reviewers, and every review must show its evidence claim by claim. A summary verdict alone is not a review.

### Flow

1. **Draft.** Claude writes the card as a code-ready JSON file plus a reviewer Doc in Drive `03_Card_Drafts`, and computes the canonical Draft Hash from the JSON (only Claude computes it; reviewers copy it). Every draft includes a **visual assessment** (see [Visual assessment](#visual-assessment)); a chosen visual is part of the JSON's `visual` field, so it is inside the hash.
2. **Register.** The draft goes on the *Editorial Review Register* Google Sheet (Card Pipeline tab, columns A–F). Any change to any field is a new version with a new hash, and earlier reviews stop counting.
3. **Two independent reviews of the exact hash**, each appended to the Review Log tab with a link to its full report:
   - a fresh Claude subagent that did not write the card and never sees the other review;
   - ChatGPT, on its own schedule.
4. **Approval.** The register's Build Authorization reads `APPROVED` only when both reviewers passed the current hash. Nothing else authorizes coding.
5. **Code.** Claude copies the approved JSON into `SRC/content.js` verbatim and confirms the coded entry hashes to the approved value. A card whose text is approved unchanged needs no PR; its Build Status is set to `VERIFIED`.

The older in-PR `## Fact-check: PASS — <sha>` comment is retired; the register approval replaces it.

### What every review report must contain

A report that lacks either table below is **non-conforming**: it does not count as a PASS, even if the Review Log row says PASS.

Both tables may be written as plain text, one row per line, with columns separated by `|` and the header row first (owner decision, 20 December 2026). A plain-text table must have the same columns and rows as a formatted one. A blank or partly filled table, in either format, is still non-conforming.

**1. Source-access table.** One row per cited source URL, plus any owner-supplied copy used:

| Source URL | Access status | What was read |
|---|---|---|

Access status is exactly one of:
- `OPENED` — the full page or document loaded and was read;
- `OPENED-PARTIAL` — loaded but truncated, or only part was readable (say which part);
- `OWNER-COPY` — the live page was blocked, so an owner-saved copy in Drive `04_Fact_Check_Sources` was used (give its file name);
- `BOT-CHECK` — a human-verification or anti-bot challenge;
- `PAYWALL`;
- `HTTP-403`, `HTTP-404`, `TIMEOUT` or another stated error;
- `NOT ATTEMPTED`.

**2. Claim table.** Every sentence of every field is broken into individual claims: title, cover question, tease, hook, core, deep dive, recall prompt and response, source labels, and every part of the visual:
- each figure label, caption and the alt text;
- each numbers-strip value, unit and label;
- what the drawing itself asserts, such as relative sizes, distances, order, direction of flow or force, and which part is which.

| # | Field | Claim | Verdict | Source | Supporting quote |
|---|---|---|---|---|---|

- Verdict is exactly one of `SUPPORTED`, `UNSUPPORTED`, `WRONG/MISLEADING` (including inferences beyond the source and misattribution to a source), or `UNVERIFIED-ACCESS` (the only source for it could not be opened).
- `SUPPORTED` needs a short verbatim quote from a source whose status is `OPENED`, `OPENED-PARTIAL` (from the readable part) or `OWNER-COPY`.
- Framing sentences that make no factual claim may be marked `SUPPORTED` with "framing; no factual claim" in the quote column, or `FRAMING` (below).

**Key claims, framing and quote recheck (owner decision, 3 December 2026).**
- *Key claims* are numbers, dates, names, places, quantities, mechanisms, causes, firsts and comparatives ("first", "most", "twice", "only", "larger"). A key claim is `SUPPORTED` only with a short verbatim quote, as above.
- `FRAMING`: a sentence or phrase with no key claim, such as a transition, a question to the reader, a plain restatement of a neighbouring quoted claim, or background an educated reader would accept as common knowledge. It needs no quote, provided no opened source contradicts it; the reviewer names the reason. A phrase that slips in a key claim is never `FRAMING`.
- *Quote recheck:* when a reviewer's fetch tool can't return the passage for a claim on an opened source, the reviewer checks the builder's evidence quote for that claim (draft Doc evidence table; each quote is one verbatim excerpt of at most 120 characters) against the same page. Confirmed: `SUPPORTED` "(builder quote confirmed on page)". Neither confirmed nor contradicted: `QUOTE-NOT-RETRIEVED`. Contradicted: `WRONG/MISLEADING`. The Claude reviewer opens the evidence table only after finishing its own claim table.
- *Changed-sentence re-review:* a reviewer reviewing version n+1 that reviewed version n itself may carry forward each word-for-word unchanged sentence it marked `SUPPORTED` or `FRAMING` in version n, as `SUPPORTED (carried from v<n>)` with its previous report's link. It still opens every source, fully checks every changed or new sentence, and must still flag a carried sentence it now sees is `WRONG/MISLEADING`; it may not fail a carried sentence as merely `UNSUPPORTED` or `QUOTE-NOT-RETRIEVED`. The draft Doc and the Review Queue doc list the previous version and the changed sentences (field labels only).
- *Original synthesis (owner decision, 12 December 2026, #118):* the reviewer flags, in a "Wording" note, any run of more than 10 consecutive words in the card that matches a source's text (proper names, titles, fixed technical terms and numbers with units excepted), with a suggested rewording. Such a run makes the card FAIL, classed MINOR. The rule applies to new and revised drafts; live cards are not rewritten unless the owner asks (see the cap in `docs/CONTENT.md`).

**Verdict rules:**
- PASS only if every claim is `SUPPORTED` or `FRAMING`, or `QUOTE-NOT-RETRIEVED` on a non-key claim.
- `QUOTE-NOT-RETRIEVED` on a key claim is a FAIL, classed MINOR (see repeated FAILs below).
- A run of more than 10 consecutive words matching a source (see *Original synthesis* above) is a FAIL, classed MINOR, with the suggested rewording.
- Clarity notes are advice, not FAIL items, unless the sentence is misleading.
- Any `UNSUPPORTED` or `WRONG/MISLEADING` claim is a FAIL with the exact fix.
- Any `UNVERIFIED-ACCESS` claim is a FAIL whose correction names the blocked source, so the owner can save a copy or the builder can find a readable replacement. Access blockers are recorded as FAILs, never skipped.
- A key claim (numbers, dates, names, mechanisms, causes) that rests only on Wikipedia fails.
- A drawing that shows quantities out of proportion fails unless its caption says "not to scale".
- A source that is blocked but not relied on by any claim is acceptable if the report says so.

**Before coding**, the builder opens both linked reports and confirms each has both tables and covers the exact hash. If a report is non-conforming, the card is not coded: the builder notifies the owner which report is missing what, and moves on to other work. The builder never edits or adds rows for the other reviewer. Reviews logged before this rule (15 November 2026) are grandfathered.

### Repeated FAILs

Owner decisions, 25 November and 3 December 2026.
- The builder classifies every FAIL and keeps a running `Failed versions:` list in the register's Notes column:
  - **MINOR**: wording-level fixes, such as dropping or rewording an unsourced word or phrase, hedging to match the source, aligning a caption, moving a label, or a key claim marked `QUOTE-NOT-RETRIEVED`.
  - **MAJOR**: a key claim wrong or unsourced with no replacement source, a source blocked with no replacement, a misattribution, or a visual that needs redrawing.
  - If both reviewers failed a version, it is MAJOR if either FAIL is.
- A card goes on **HOLD**, and the owner is notified, when it has 3 or more MAJOR failed versions, or has reached 6 versions in total. Other FAILs are routine and are revised in the next evening run.
- Only the owner, in a live session, can allow another version past a HOLD or drop a card.

### Visual assessment

Owner decision, 15 November 2026: every card gets a visual assessment during production, so illustrations are considered automatically rather than on request. Visual work never bypasses the gate above.

1. **Research.** Gemini's topic candidates name the possible visual evidence for each topic: a mechanism to diagram, an object or document to draw, a sequence or timeline, a measurement worth a numbers strip. Each comes with the source that supports it.
2. **Assessment.** In every new or revised draft, Claude records one choice and a one-line reason in the reviewer Doc:

   | Choice | Use it for |
   |---|---|
   | Diagram or technical illustration | mechanisms, forces, cycles |
   | Historical object, document or timeline | sequences, inscriptions, layouts |
   | Scientific or natural-history plate | structures, specimens, scales |
   | Cultural or artistic process | steps, materials, reversals |
   | None | prose already does the job |

   "None" is a valid answer: a visual must explain something the prose cannot do as well (DESIGN_SYSTEM.md rule 1). Reuse a plate pattern when the subject fits, and draw custom geometry when it doesn't, so cards do not all look alike.
3. **Drawing.** Claude draws the visual as data in the card's `visual` field (schema in [CONTENT.md](CONTENT.md)): a plate, bars or mirror, an optional numbers strip (at most three figures), and an optional cover drawing. The reviewer Doc shows a rendered preview of the visual, plus every label, number and the alt text as text.
4. **Fact-check.** Both reviewers check the visual claim by claim with the rest of the card (claim table above). Changing any part of the visual is a new version with a new hash.
5. **Build.** CI's render check draws every card at 320, 390 and 1280px and fails on overflow, hidden or broken figures, labels under 13px or controls under 44px ([QA.md](QA.md)). A PR that adds or changes a visual includes screenshots at 390 and 1280px, and Codex reviews the visual quality from them.

A test fails if any card field sits outside the canonical Draft Hash, so no visual text can reach the site without both reviews.

### Combined content PRs (owner decision, 15 November 2026)

When several approved cards are waiting to be coded, Claude codes them together in **one** content PR rather than one PR per card. The safeguards:

1. **One commit per card**, so any card can be reverted on its own.
2. **Hash check before and after.** Before applying a card, Claude confirms the approved JSON hashes to the register's Draft Hash and that both reviewer hashes match it; after applying it, Claude confirms the coded entry hashes to the same value. Any mismatch stops that card.
3. **Whole-batch checks.** CI and Codex review the complete PR, and a fresh QA subagent independently checks every card in the batch against the register and the approved Drive JSON, and checks that no other card changed.
4. `VERIFIED` cards (approved with no text change) are not touched.
5. `BLOCKED`, `PENDING` or FAIL cards are excluded until both reviewers pass their exact hash.
6. **Isolate failures.** If one card fails QA, Claude fixes it (a code or docs mistake) or drops it with a revert commit, and the rest of the batch continues. Any fix that would change card text goes back to a new draft version and review, never into the PR.
7. **The owner merges.** Routine corrections (sync errors, test failures, Codex code findings) are handled without asking. The owner taps merge once for the whole batch.

### What blocks a card

- a wrong or misleading claim, or a claim attributed to a source that doesn't say it;
- a claim no opened source supports;
- a dead source, or one paywalled or blocked without an owner copy, when a claim relies on it;
- a key claim supported only by Wikipedia;
- a non-conforming review report.

### History

On 13 November 2026 the four Phase 2 cards that had merged without a recorded fact-check were re-checked in-PR (PR #37). `gps-relativity` and `petrichor` passed; `true-fresco` and `exchequer-tallies` passed after several rounds of fixes. On 14–15 November all 20 original cards went through the register: 17 were approved (13 with fixes, 4 unchanged) and 3 were blocked on source access.

## Fallback builder: when Claude is unavailable

This applies when Claude can't run, for example because the owner hit a usage limit and the scheduled build runs stop. The issue queue is agent-agnostic: every task is a GitHub issue labelled `auto` with a "Done when" list. Any capable agent can build the oldest one by following these docs. The owner chooses one mode:

1. **Pause (default).** Do nothing. The queue waits, and Claude's scheduled runs resume where they left off after the limit resets. Nothing is lost.
2. **Codex builds, and Claude reviews on return (recommended for code).**
   - The owner starts Codex on the oldest open `auto` issue with the prompt below.
   - The PR body says `Builder: Codex`.
   - Codex does **not** review its own PR, and the PR is not marked ready until Claude has reviewed it.
   - New card content (label `content`) should wait for mode 1. It already needs a separate writer and fact-checker.
3. **Codex builds, ChatGPT reviews.** This is the fastest, but it is a weaker check because both agents are from the same vendor. Use it only if the owner explicitly approves it as a temporary exception, and record that in the PR.

**When Claude returns**, the scheduled build agent first checks for open PRs whose body says `Builder: Codex`. Before taking any new issue, it reviews the oldest such PR at its head commit:
- It runs the tests and checks the issue's "Done when" list, `DESIGN_SYSTEM.md` and the standing direction.
- It posts a review that cites `file:line` and ends with one verdict.
- If the verdict is RECOMMEND MERGE and CI is green, it posts the usual "Ready" comment (content PRs may code only register-approved text), adds `ready-to-merge` and notifies the owner.
- Otherwise it leaves the findings for Codex. The owner can comment `@codex address that feedback`.

While a Codex-built PR is open, Claude does not open a PR that touches the same files.

**Prompt for starting Codex** (paste into Codex with the `atercer4/daily-curiosity` repository selected):

> You are the fallback builder for Daily Curiosity while Claude is unavailable. Read `docs/STANDING_DIRECTION.md`, `docs/REVIEW_PROTOCOL.md`, `docs/DESIGN_SYSTEM.md`, `README.md` and `docs/CONTENT.md` on `main`.
>
> 1. Take the oldest open issue labelled `auto` (skip `owner-decision` and `content`) that has no open PR.
> 2. Implement exactly its "Done when" list on a branch named `dc-<issue>-<slug>`. Don't broaden scope.
> 3. Keep the runtime static and private: no new dependencies, network calls, storage, tracking or external assets. Don't edit original card text.
> 4. Add or update tests. `node tests/prototype.test.cjs` and `node --check SRC/*.js` must pass.
> 5. Open one PR whose body includes `Builder: Codex`, `Closes #<issue>`, what changed and why (cite the standing direction or design system section), and the tests run.
> 6. Don't review or approve your own PR. It waits for Claude's review.
