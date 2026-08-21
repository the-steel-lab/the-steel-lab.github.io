# The Steel Lab Website — Claude Code Notes

## Trigger: "CV sync"

When the user says **"CV sync"** (or close variants like "sync publications with the CV",
"update publications from the CV"), immediately run the full procedure below on
`assets/steel_cv.pdf` → `publications.html`. Don't ask what to do — the rules in this file
(marker formatting, citation formatting, year placement, verification) are already
sufficient to execute the sync end-to-end. Only stop to ask the user for the two cases this
file calls out explicitly: a site entry that has no corresponding CV entry anymore
(possible retraction), and a CV citation year that disagrees with its DOI/journal year.

At the end, report a short summary: which entries were added, which were updated
(preprint → published, etc.), and any entries flagged for the user's input.

## Updating publications from the CV

`assets/steel_cv.pdf` is the canonical source for the publications list. When asked to
"update publications from the CV" (or similar — including the "CV sync" trigger above),
follow this procedure rather than asking for citations to be pasted in:

1. Read the CV's "Publications" section — its `Preprint publications`, `Peer-reviewed
   publications`, and `Book Chapters` subsections.
2. Read `publications.html` and match each existing `<article class="pub-item">` entry to
   a CV entry by DOI (fall back to title match if the DOI changed, e.g. preprint → published).
3. Classify each CV entry:
   - **Unchanged** — already on the site with matching DOI/journal → skip.
   - **New** — not on the site → add.
   - **Changed** (e.g. preprint since published) → remove the old article and add the
     updated one under its real year; never leave both versions on the page.
4. If a site entry has no corresponding CV entry anymore (possible retraction/removal),
   flag it — do not delete without confirming with the user first.

### Marker rules (derived automatically from the CV)

The site intentionally does **not** mark first-authorship, equal-contribution, or
"Featured" status with a badge (First Author removed 2026-08-20; Equal Contribution and
Featured removed 2026-08-20 — this is a lab website, not an individual CV, so per-paper
authorship/prestige status isn't visually called out). The `<div class="featured-badge">`
and `.pub-item.featured` CSS have been deleted — don't reintroduce them.

Both the `*` equal-contribution marker and the `$` undergraduate-mentee marker are plain
text inline in the `pub-authors` line, in the same style: keep the `*`/`$` directly on the
relevant author names as printed in the CV, then append a parenthetical at the end of the
same line — e.g. `Steel, A.*, Angeli, P. A.*, Robertson, C. E. (* equal contribution)` or
`Tang, R.$, Panek, D.$, Scrivener, C. L., Steel, A. ($ undergraduate mentee)`. Neither gets
a `pub-marker` badge, and neither belongs in the `.pub-link` button text (see Citation
formatting below). If an entry has both markers, append both parentheticals in one line,
e.g. `... (* equal contribution; $ undergraduate mentee)`.

- `Preprint` (purple, `background: #9b59b6`): entry is under the CV's "Preprint
  publications" heading.
- `Book Chapter` (green, `background: #27ae60`): entry is under the CV's "Book Chapters"
  heading.

### Citation formatting

There is no separate `.pub-journal` text line — it was deleted (2026-08-20) as redundant
with the link button. An `<article class="pub-item">` has exactly: `pub-marker` div(s)
(optional), `pub-title`, `pub-authors`, and `pub-links`. Don't reintroduce a `.pub-journal`
`<p>`.

The venue name lives **only** in the `.pub-link` button text — no volume, issue, page
range, or article number (e.g. `NeuroImage`, not `NeuroImage, 264, 119723`), and not a
generic "DOI"/"Link" label. For a book chapter, use the book title as the button text
(e.g. `Visual Memory`), not the publisher name — the button is the one place the venue
appears, so it should name the actual venue (the book), not where the link happens to
resolve to.

### Year section placement

Derive the publication year from the DOI / journal issue, not the parenthetical `(year)`
printed next to the CV citation — these can disagree (the CV sometimes prints the year a
paper was *accepted* rather than the year of the DOI it was ultimately assigned). If they
disagree, confirm the year with the user before filing rather than guessing.

The page orders sections as: Preprints, then years descending. When a new year appears for
the first time, add both:
- a `<div class="year-section" data-year="YYYY">` block in the correct position, and
- a matching `<button class="filter-btn" data-year="YYYY">YYYY</button>` in
  `.filter-buttons` (publications.html), in the same descending order.

### Verification after editing

Serve the site locally (`python -m http.server 8000`, see `README.md`) and check
`publications.html`: the year filter buttons match the sections present, "All" shows every
entry with no duplicates, the Preprints filter no longer shows anything that was moved to a
published year, and the search box still matches titles/authors. Spot-check that new/changed
DOI links resolve.
