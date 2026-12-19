# Slice B: other public universities and constituent colleges, fee sweep notes

Researcher run 18-19 December 2026. Hosts were read directly where they answered (curl, then
`pdftotext -layout`); scanned PDFs were read by local OCR (rapidocr, in a scratchpad venv);
where curl was refused, WebFetch was used and the saved PDF was extracted locally. No mirror,
proxy or cache service was used. KUCCPS (statics.kuccps.net programme list and
students.kuccps.net) returned HTTP 500 throughout, so no KUCCPS programme-cost figure was
read for this slice.

**How to read the figures.** Several public universities now publish a "programme cost"
(annual cost under the funding model) rather than a self-sponsored fee. Embu, Rongo and
JOOUST print exactly the national cluster values (e.g. 150,503; 193,800; 194,400; 232,560;
259,200; 288,000). That is the full cost before any government scholarship, HELB loan or
household split. None of those three documents says outright what a self-sponsored student
pays. Universities with a true PSSP/SSP schedule (CUK, MUST, Kibabii, SEKU) are marked so in
`covers`. Every finding states its period and its date; several are 2024/25.

## Covered (findings written)

| Institution | Records matched | Document | Date |
|---|---|---|---|
| University of Embu | 13 of 17 | embuni.ac.ke `Fees-structure-for-Bachelors-programmes.pdf`, "Programme cost ... 2026/2027" | 28 Oct 2026 |
| Co-operative University of Kenya | 15 of 18 | cuk.ac.ke SSP degree, diploma sheets (scanned, OCR) | 2024/25, issued May 2024 |
| Meru Univ. of Science & Technology | 9 of 12 | MUST prospectus 2025-2026 (`MUST-2025-Intakes.pdf`), 45,000/semester; same figure on 2023 per-programme SSP sheets | Apr 2025 |
| Kibabii University | 14 of 16 | kibu.ac.ke `Fees-Structure-PSSP-Undergraduate-2026.2027.pdf` | 20 Jul 2026 |
| Rongo University | 6 of 26 | Registrar notice "Provisional annual cost of academic programmes 2026/2027" | 21 Aug 2026 |
| South Eastern Kenya University | 16 of 20 | seku.ac.ke `Cost_of_PSSP_programmes.pdf`, PSSP 2024/2025 | created 28 Jul 2025 |
| JOOUST | 6 of 8 | jooust.ac.ke "Cost of degree programmes" (no period printed) | 13 Aug 2026 |
| Garissa University | 8 of 11 | gau.ac.ke `VARIABLE-FUNDING-2024.pdf`, cost per year 2024/25 | 24 May 2024 |
| Koitaleel Samoei Univ. College | 2 of 6 | ksu.ac.ke 2024 joining instructions, tuition per year | 23 May 2024 |
| Tharaka University | 3 of 13 | faculty pages fbust/fpet.tharaka.ac.ke, "Ksh 55,000 per semester" | undated |
| Open University of Kenya | 1 of 1 | ouk.ac.ke programme page, "KES 79,000 per year" | read 18 Dec 2026 |

### Per-institution detail and what was not matched

- **Embu.** Not matched: Agricultural Biotechnology, Animal Production, Physics, Environmental
  Science (the sheet has "Environmental Conservation and NRM", a different award). The August
  2025 version of the sheet (25_Aug_...) now 404s. Diploma (60,000 tuition p.a.) and certificate
  (39,000) sheets are Sept 2024 and no Embu record is a diploma/certificate.
- **CUK.** Degrees: tuition 50,000/semester for the SSP group (Commerce, Co-operative Business,
  Co-op & Community Development, Disaster Risk Mgmt, Environmental Economics & Policy). Not
  matched: c542 Finance & Investment Mgmt (sheet names "BSc in Finance", not the same award),
  certificates c554/c555 (sheet covers Co-operative Management, Business Mgmt, Purchasing only).
  Diplomas: 21,433/semester (business group) and 24,833 Y1S1 (IT, Catering). All 2024/25; no
  newer sheet is linked.
- **MUST.** Not matched: Purchasing & Supplies (prospectus lists Procurement & Logistics),
  Co-operative Management (absent), Animal Production (prospectus has Animal Health & Production).
- **Kibabii.** Figures are per-semester totals as printed (no tuition split). Not matched:
  c969 Criminology and Criminal Justice (sheet says "Bachelor of Criminology"), c976
  Environmental Conservation and Management (sheet has Bio-Resource Mgmt & Conservation).
  kibu.ac.ke answered only over http://.
- **Rongo.** Provisional, "based on the fee structure applicable in 2025"; also gives the
  government-student household share per semester. Matched degrees only. The 19 Rongo diploma
  and certificate records are not matched: the only TVET document is the Rongo University TVET
  Institute (RUTVTI) sheet, 21 Sep 2026 (scanned, OCR): Ksh 67,189 a year in three terms
  (tuition 34,520) plus 3,000 other charges, naming no programme. It is the consolidated TVET
  rate; whether Njia's 24-month diplomas are RUTVTI programmes is not established, so it is
  reported here only. c628 IR with IT does not match "International Relations & Diplomacy".
- **SEKU.** www.seku.ac.ke refused curl (403); read via WebFetch. Not matched: Dryland
  Agriculture, Horticulture, Environmental Management, Range Management. Conflict inside the
  sheet: BSc Medical Microbiology appears twice (288,000 and 324,000); no SEKU record uses it.
  An older undated SEKU sheet summarised by search gave science degrees 84,000/yr tuition and
  BSc Nursing 238,300/yr total; not used (undated, superseded).
- **JOOUST.** No period on the sheet. Not matched: c996 BA Spatial Planning (sheet: "Bachelor
  of Spatial Planning and Design"), c998 plain BBA (sheet has BBA with IT only). JOOUST also
  links an older "direct entry" schedule (50,000 / 65,000 per semester tuition), not used.
- **Garissa.** 2024/25 cost per year, before the Sept 2025 national clusters. Not matched:
  Geography, Arabic with Islamic Studies, BSc Mathematics (sheet only has generic "Bachelor of
  Science", 119,850). gau.ac.ke's newer "Programme fees based on funding model" links are `#`.
- **Koitaleel.** 2024 sheet also lists BA 122,400, BCom 183,600, BEd ECE 183,600, Project
  Planning 183,600; no Koitaleel record for those except BEd Arts and BSc Finance (matched).
  The 2026 joining instructions (read in full, 51 pp.) carry no fee table.
- **Tharaka.** Department pages also list BSc Chemistry, Physics, Mathematics at 55,000/semester
  (no matching Tharaka records). Education, actuarial, microbiology, environmental science,
  ecotourism, applied statistics, entrepreneurship: no faculty page carries a fee (39 faculty
  pages crawled).
- **OUK.** The repository recorded an earlier news-outlet conflict (79,000 vs 105,000); the
  university's own page now says 79,000 per year.

## Not covered, and why

- **Laikipia University (18).** /fee-structures page is empty; downloads hold only masters,
  PhD, PGDE and TVET sheets (TVET diploma: 56,420 tuition / 66,420 total p.a., undated; a
  second undated sheet gives 50,420 / 76,920; they disagree). Newest UG fee figures are a Nov
  2023 first-year circular of government-student band shares. No self-sponsored UG schedule.
- **Maasai Mara University (15).** No UG fee document on mmarau.ac.ke; FAQ says costs are on
  the website, but none is linked. Only TVET (2024) and PhD sheets.
- **University of Eldoret (13).** Only the PSSP structure "effective 2019/2020": tuition per
  semester science 60,000, arts 50,000, engineering 75,000, plus admin 11,000 / 8,900. It does
  not assign programmes to science/arts and is seven years old; not written.
- **Tom Mboya University (13).** Fee structure is only inside the student/admissions portal
  (joining instructions say so). Nothing public.
- **Karatina University (10).** NFM fee pages are lookup forms on ict.karu.ac.ke; per-programme
  PDFs on the "Old KUCCPS fee structure" page date from 2020 (tuition 8,000/semester, GoK).
- **Machakos University (10).** mksu.ac.ke refuses curl (403). The PSSP list page (dated Jul
  2026 by WebFetch) links per-programme pages whose PDFs are 2019 uploads; Commerce page 404s.
  Not written.
- **Murang'a University of Technology (10).** fees-structure page links PSSP sheets for
  2022/2023 that are TVET diploma (3-year, termly) schedules, e.g. SCIT 24,000 / 23,000 /
  23,000 tuition per term; SBE 22,000 / 21,000 / 21,000. No degree PSSP sheet. Njia's c689
  Diploma in IT is 24 months, so the 3-year TVET sheet is not attributed. A search summary
  mentions a hospitality degree at 139,960/yr and ODEL figures (BCom 59,670) on MUT pages;
  no MUT record matches and the ODEL period is unclear.
- **Bomet University (10).** buc.ac.ke unreachable (connection failed); search finds only a
  1,000 application fee and a portal-only fee structure.
- **Pwani University (9).** pu.ac.ke returned 503; search finds only a 2020-2021 SSP table.
- **Taita Taveta University (8).** No published fee schedule; fees.ttu.ac.ke is a personal
  statement lookup; the 2024/25 SSP notice URL now 404s.
- **Alupe University (8).** auc.ac.ke unreachable; search returned no fee page at all.
- **University of Kabianga (5).** kabianga.ac.ke unreachable from curl and WebFetch (timeouts).
  Search shows per-school PSSP PDFs (e.g. tourism 55,000/semester tuition 2024/25; science
  60,000; education 50,000) but the agriculture-school PSSP sheets could not be opened.
- **Kaimosi Friends University (10).** The downloads API lists "Fee Structure 2025/2026 -
  Undergraduate (Sep 2025)" with file_url "#" (not published). admission.kafu.ac.ke (Sept 2024
  first-year fees PDF) returned 503 / no connection. A search summary reported BSc Nursing
  "146,250 129,150 275,400" with unlabelled columns; not used.

## Leads

- KUCCPS programme list (statics.kuccps.net/uploads/globalFiles/DEGREE_PROGRAMMES.pdf): HTTP
  500 on 18 Dec 2026; retry for per-programme costs at the not-covered universities.
- Kabianga SASNR PSSP sheets (kabianga.ac.ke/school-agricultural-sciences-natural-resources-fees-structures).
- KAFU 2025/26 UG fee structure, once its link is published.
- Rongo will issue final 2026/27 fees; the current figures are provisional.
