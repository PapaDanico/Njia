# School fees sweep, December 2026: researcher brief

Goal: find a sourced fee figure for every Njia course listed in your slice's
`*_records.tsv` (columns: id, institution, level, programme, duration_months, note).

## Where to look, in this order
1. The institution's OWN domain: fee-structure pages and PDFs (fetch with WebFetch or
   `curl -sL` then `pdftotext -layout`). Many hosts now answer directly. If one does not,
   say so; never use archive mirrors, proxies or cache services.
2. National authorities: KUCCPS (programme cost columns in its degree/diploma programme
   lists), Ministry of Education, HELB/HEF, TVETA, county governments, Kenya Gazette.
3. The institution's VERIFIED social media accounts (Facebook, X, Instagram, LinkedIn,
   YouTube) posting a fee structure or intake poster. Cross-check against one other channel.
4. News outlets: only counts when two independent outlets agree to the shilling.

## Rules (non-negotiable)
- Never invent or estimate a figure. Never compute a total by multiplying a rate by a count
  you chose. Never put the figure you are checking into the query that checks it.
- Match a fee to a record only when it is the SAME award at the SAME institution (a diploma
  fee is not a degree fee). A group rate ("business degrees") may be attached to a programme
  only when the source names that programme or names the group in a way that plainly covers it.
- Record the period exactly (per semester / per trimester / per term / per year / Year 1 /
  whole programme) and whether the figure is tuition only or includes other charges.
- For public universities: the government-sponsored fee is set by the national SCFM schedule
  (Njia already shows that range). What is worth finding is the university's own published
  per-programme fee for self-sponsored (Module II / Schedule II) students, and KUCCPS's
  per-programme "programme cost" if listed.
- Work institution by institution, not course by course: one fee document usually covers
  many records. Cover as many institutions in your slice as you can; list the ones you
  could not cover and why.

## Output
Write `<your slice>_findings.json` in this folder: a JSON array, one object per record
matched:
{"id":"c123","amount_kes":60000,"period":"per semester","covers":"tuition only",
 "programme_as_named_in_source":"...","source_url":"...","source_kind":"own_domain|national_authority|verified_social|two_outlets",
 "read":"full|search_summary","document_date":"2026-08-27","second_source_url":null,"remark":"..."}
Also write `<your slice>_notes.md`: per institution, what was found, what was tried and failed
(with the URL and the error), and any conflicting readings (report both, do not pick).
Do not edit any repository file outside this folder.
