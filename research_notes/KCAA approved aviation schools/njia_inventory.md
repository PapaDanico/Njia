# Njia's aviation inventory (repository read, HEAD 0e94151, 27 Nov 2026)

Method: I grepped `data/institutions.js`, `data/courses.js`, `data/sectors.js`, `data/funding.js`, `js/decide.js`, `tests/` and `CLAUDE.md` for aviation terms (aviation, aeronautic, aircraft, avionic, cabin crew, flight, air traffic, airport, drone, pilot, KCAA, IATA, Wilson, Pride, Harmonics, aerospace). I then loaded the data files in Node `vm` and ran the app's own `feeBasis()` and `regulatoryStatus()` over every match, so the fee basis and regulatory status below are computed, not inferred. Catalogue size at read time: 1,548 courses and 248 institutions. "Source" links point at repository files and line numbers. No web research was needed. I modified no repository file.

## Q1. Which institutions are aviation schools or run aviation courses?

### Takeaway
Five institutions are dedicated aviation trainers: EASA, Kenya Aeronautical College, Harmonics Air Centre, Kenya Airways Pride Centre and Drone Space. All five are in Nairobi. Three universities each carry one aviation-related degree: Chuka, Moi and Kenyatta. There is **no flight school** (no PPL or CPL trainer). Kenya School of Flying is not in the register, and neither is any other pilot school.

### Cited Findings
Dedicated aviation institutions (exact field values):

| id | name | county / location | ownership, type | website | fee_regime | accreditation (verbatim) | licence / regulatory fields | courses |
|---|---|---|---|---|---|---|---|---|
| `easa` | East African School of Aviation (EASA) | Nairobi / Embakasi, Nairobi | public, tvet | https://easa.ac.ke | parastatal_own_rate | "Training directorate of the Kenya Civil Aviation Authority (KCAA) · ICAO/IATA accredited" | no `tveta_licence`; `regulatoryStatus` = `statutory` (public, so the card shows no licence line); has_hostel true, has_workstudy true | 13 |
| `kac` | Kenya Aeronautical College | Nairobi / Wilson Airport, Nairobi | private, tvet | https://kenyaaeronauticalcollege.ac.ke | **parastatal_own_rate** (odd for a private college) | "Approved and licensed by the Kenya Civil Aviation Authority (KCAA)" | `tveta_licence`: TVETA/PRIVATE/TVC/0116/2016, expires 2027-10-30, checked 2026-11-27, source "TVETA accredited-institutions register, tveta.go.ke, read 27 November 2026"; status = `licence` | 2 |
| `harmonics` | Harmonics Air Centre | Nairobi / Wilson Airport, Nairobi | private, tvet | https://harmonicsaircentre.com | private_own_rate | "KCAA Approved Training Organisation · trains to EU Aviation Safety Agency Part-66 module examinations" | no `tveta_licence`; status = `unchecked` → the card sends the reader to the KCAA ATO list | 1 |
| `kqpride` | Kenya Airways Pride Centre | Nairobi / Embakasi, Nairobi | **private**, tvet | https://kqpridecentre.com | private_own_rate | "KCAA-approved aviation security training centre · IATA and ICAO accredited" | `tveta_licence`: **TVETA/PUBLIC/TVC/0015/2025**, expires 2030-04-24, checked 2026-11-27 (same source string); status = `licence` | 4 |
| `dronespace` | Drone Space | Nairobi / Nairobi | private, **institute** | **null** | private_own_rate | "KCAA approved UAS training organisation" | no `tveta_licence`; status = `unchecked` → KCAA list | 1 |

Sources: [institutions.js L183-184, L198-199, L452](file:///home/user/Njia/data/institutions.js), computed with `regulatoryStatus()` in [decide.js L711-723](file:///home/user/Njia/js/decide.js).

Universities with one aviation-related degree each:
- `chuka`, Chuka University: public university in Tharaka-Nithi, website https://www.chuka.ac.ke, accreditation "Public chartered university; degrees placed through KUCCPS…", status `chartered`, 14 courses in total.
- `moi`, Moi University: public university in Uasin Gishu (Eldoret), website https://mu.ac.ke, "CUE Chartered", status `chartered`, 33 courses.
- `ku`, Kenyatta University: public university in Kiambu, website https://ku.ac.ke, "CUE Chartered", status `chartered`, 30 courses. Its one degree is aerospace engineering, which the sector register files under engineering, not aviation.

Source: [institutions.js](file:///home/user/Njia/data/institutions.js). The course counts come from the Node load.

Register comments:
- The parastatal block comment (L170-182) lists "the civil aviation authority" among the employer-owned institutes on their own fee regime.
- The KQ Pride comment (L192-197) says Pride is "Kenya Airways' own academy and the first training facility in Africa to hold IATA's dangerous-goods excellence certification".
- The LTI Wajir comment (L224-225) says that institute "was missing from a catalogue that had four aviation schools".

Source: [institutions.js](file:///home/user/Njia/data/institutions.js).

### Inferences
- Of the five dedicated schools, only two show a checked licence line, and both licences are TVETA, not KCAA (KAC, and KQ Pride on a PUBLIC-coded number). EASA shows nothing because it is public. Harmonics and Drone Space show "Licence not checked by Njia" and point the reader at the KCAA list. **No record stores a KCAA certificate or ATO number, an approval date, or an expiry.** The phrase "KCAA approved" sits only in free-text `accreditation`.
- KQ Pride is a data inconsistency: `ownership: 'private'`, but its TVETA number is `TVETA/PUBLIC/...`. KAC carries `fee_regime: 'parastatal_own_rate'` although it is private.
- Drone Space has `website: null`.

### Gaps
- None of these entries is matched against the actual KCAA ATO list. That reconciliation is the next step.

## Q2. Which courses belong to those institutions or are aviation-related by name?

### Takeaway
There are 24 aviation-related course records. Twenty-two resolve to the Aviation sector; c330 resolves to hospitality and c1515 to engineering. Only the two KAC courses carry a fee, both `published` (fee_observed true). Every other record has a null fee (basis `unpublished`). No record is a pilot (PPL/CPL/ATPL) course.

### Cited Findings
"Fee" is `total_fees_kes`; "basis" is `feeBasis()` as computed. Intake months are January/May/September unless stated. Source: [courses.js](file:///home/user/Njia/data/courses.js) at the line numbers given; shared notes are `PARASTATAL_NOTES.easa` and `.kac` at L73-74.

**EASA (`easa`), 13 records.** Every record shares `PARASTATAL_NOTES.easa` (note summary: EASA is KCAA's training directorate and sets its own fees. WHAT NJIA FOUND gives three 2023/24 schedules: KNEC diplomas about Ksh 115,950-158,450 over three terms, EASA's own diplomas about Ksh 120,500-180,500, and IATA programmes about Ksh 125,900-197,700. A six-month Aircraft Maintenance Licence course is quoted at USD 2,267. None of these is attributable to a named course, so no fee is shown. Accommodation is about Ksh 18,000 a month and the application fee Ksh 1,000.) All records are fees_confidence `illustrative`, fee null, basis `unpublished`.

| id | name | level | min_grade | months | line |
|---|---|---|---|---|---|
| c325 | Diploma in Aeronautical Engineering | diploma | C- | 36 | 667 |
| c326 | Diploma in Aircraft Maintenance Engineering | diploma | C- | 36 | 668 |
| c327 | Diploma in Air Cargo Management | diploma | C- | 24 | 669 |
| c328 | Diploma in Flight Operations and Dispatch | diploma | C- | 18 | 670 |
| c329 | Certificate in Aviation Security | certificate | D+ | 12 | 671 |
| c330 | IATA Diploma in Travel and Tourism | **certificate** (despite "Diploma" in the name) | D+ | 12 | 672 (sector resolves to hospitality) |
| c368 | Diploma in Air Traffic Services (Air Traffic Control) | diploma | C- | 24 | 727 |
| c369 | Diploma in Communications, NAVAIDS and Surveillance Engineering | diploma | C- | 24 | 728 |
| c370 | Certificate in Aeronautical Information Services | certificate | C- | 12 | 729 |
| c371 | Certificate in Aeronautical Communication Operations | certificate | C- | 12 | 730 |
| c372 | Certificate in Airport Operations | certificate | C- | 12 | 731 |
| c373 | Certificate in Air Passenger Handling | certificate | D+ | 6 | 732 |
| c374 | Certificate in Aviation Safety Management Systems | certificate | C- | 6 | 733 |

**Kenya Aeronautical College (`kac`), 2 records.** Both are `fee_observed: true`, fees_confidence `verified`, basis `published`, and share `PARASTATAL_NOTES.kac`. The note says the fees come from KAC's own published schedule: avionics Ksh 162,000 + 141,000 + 143,000 = 446,000; cabin crew Ksh 48,000 + 47,000 over two terms = 95,000.
- c331 Diploma in Aeronautical Engineering (Avionics): diploma, C-, 36 months, **Ksh 446,000** (L673)
- c332 Certificate in Cabin Crew: certificate, C-, 12 months, **Ksh 95,000** (L674)

**Kenya Airways Pride Centre (`kqpride`), 4 records.** All are fees_confidence `illustrative`, fee null, basis `unpublished`. They share one note: KQ's academy at Embakasi, KCAA-approved for AVSEC, IATA/ICAO accredited. Published tuition is reported at about Ksh 170,000-300,000 depending on programme, with a Ksh 2,000 application fee. No per-course fee is published; the former Ksh 235,000 midpoint was removed. The note also records airline height minimums of 5.4 ft for women and 5.6 ft for men.
- c361 Diploma in Cabin Crew Operations: diploma, C-, 12 months (L706)
- c362 Certificate in Passenger Service and Ground Handling: certificate, C-, 6 months (L707)
- c363 Certificate in Flight Dispatch: certificate, C-, 12 months (L708)
- c364 Certificate in Aviation Security (AVSEC): certificate, C-, 6 months (L709)

**Harmonics Air Centre (`harmonics`), 1 record.**
- c375 Diploma in Aircraft Maintenance Engineering: diploma, C-, 30 months, fee null, fees_confidence **`verified`** (with a null fee), basis `unpublished` (L734). Note: trains towards EU Aviation Safety Agency Part-66 module exams with placement in Kenya and overseas. The note flags the name collision between the European regulator's EASA and the Kenyan school (id `easa`), states that no fee schedule is published, and tells the reader to "check its current standing on the KCAA register of Approved Training Organisations".

**Drone Space (`dronespace`), 1 record.**
- c1424 Remote Pilot Licence (RPL) training - drones (L1872): level `short_course`, min_grade null (open entry), duration null, fee null, `illustrative`, basis `unpublished`, intake all 12 months. Note: "named on the KCAA list of approved UAS training organisations (March 2025)". Requirements: age 18, Class 3 medical, English, a theory exam and a flight test, and no KCSE bar. A 2021 Reuters figure (two weeks, USD 1,600) was not recorded. The RPL is a KCAA licence, not a KNQF qualification, and commercial operations need a separate operator certificate. The note names other KCAA-approved schools: "RPAS Training Academy, Geoid Technologies and Kendrone".

**University degrees.**
- c569 Bachelor of Science in Air Travel and Aviation Management (Chuka): degree, C+, 48 months, fee null, `illustrative`, basis `unpublished`, intake September only (L1019). Note: named in Chuka's published course listing; entry is the KUCCPS C+ national minimum; no per-programme price is published.
- c838 Bachelor of Civil Aviation Management (Moi): degree, C+, 48 months, fee null, `illustrative`, basis `unpublished`, intake January and September (L1287). Note: named on Moi's own A-Z bachelors listing; C+ is the CUE/KUCCPS minimum; no per-programme price.
- c1515 Bachelor of Science in Aerospace Engineering (KU): degree, C+, 60 months, fee null, `illustrative`, basis `unpublished`, intake_months **[]** (L1963). Sector resolves to engineering. Note: named on KU's course page and School of Engineering site; C+ is the national minimum, and a high Maths and Physics cluster score is needed in practice.

Card-only fee ranges (shown, never written): `SCFM_FEE_CLUSTERS_2025` in [funding.js ~L599](file:///home/user/Njia/data/funding.js) has the cluster "law, agribusiness and related programmes", whose match includes `aviation management`, at "Ksh 9,690 to 38,760 a semester". That cluster applies to c838 and c569. c1515 would fall under "engineering and surveying" at Ksh 14,256-57,024 a semester.

Code comments in courses.js:
- L654-665: "Aviation is the most expensive route in this catalogue by a wide margin — the avionics diploma at Wilson Airport is a published Ksh 446,000".
- L714-726: "KCAA approves 28 training organisations and most are flight schools… a route costing around Ksh 6.5 million that no student loan touches". This count and cost carry no date or source in the comment.

### Inferences
- The catalogue covers ground, maintenance, ATC, cabin and drone routes. It deliberately leaves out pilot training, the category that makes up most of KCAA's ATO list (see Q3/Q4). A reconciliation should therefore expect most KCAA ATOs to be absent from Njia, by design.
- "28 training organisations" and "Ksh 6.5 million" are unsourced figures inside a code comment. They are not shown to readers, but a reconciliation should re-check them.

### Gaps
- No course record stores which specific KCAA approval (ATO, AMTO/Part-147-equivalent, AVSEC, UAS) covers it.

## Q3. How does the app tell readers about aviation regulation?

### Takeaway
There are three channels:
1. A sector caution on every Aviation-sector card says licensing sits with KCAA and is separate from the award.
2. `regulatoryLine()` names the KCAA ATO list for unlicensed private aviation schools (in practice Harmonics and Drone Space).
3. Individual course notes and descriptions mention KCAA.

There is no structured KCAA field.

### Cited Findings
- **Sector register, `aviation`** ([sectors.js L131-145](file:///home/user/Njia/data/sectors.js)).
  - match: `/aviation|aeronautic|aircraft|avionic|cabin crew|flight|air traffic|airport operations|passenger (?:handling|service)|air cargo|ground handling|navaids|surveillance engineering|dispatch|drone|remote pilot/i`
  - awardingBodies: ['Kenya Civil Aviation Authority', 'IATA']
  - knbs: Transportation and storage, component, growth 3.7
  - caution: "Aviation is a small part of a broad transport series, so the 3.7% is the parent's and not aviation's own. Licensing sits with KCAA and is separate from the college award — budget for the licence as well as the course."
  - The array comment places "aviation before engineering" because first match wins.
- **`regulatoryStatus()`** ([decide.js L711-723](file:///home/user/Njia/js/decide.js)): dispute, then `tveta_licence` gives licence, then universities resolve to chartered or unchecked, then public resolves to statutory. A TVETA number in the accreditation text gives licence; anything else is unchecked.
- **`regulatoryLine()`** ([decide.js ~L759-770](file:///home/user/Njia/js/decide.js)). For an `unchecked` institution whose accreditation matches `/KCAA|civil aviation/i`, the card reads "Licence not checked by Njia. Confirm this institution, and this programme, on the Kenya Civil Aviation Authority list of approved training organisations before you pay anything…", followed by the 2026 census sentence. For a `licence` institution the card shows "TVETA licence checked", or "shown as expired" once the expiry has passed. KAC and KQ Pride therefore get a TVETA line and no KCAA mention.
- **Test-side sector register** ([tests/sector-register.js L161-166](file:///home/user/Njia/tests/sector-register.js)): aviation feeRegimes ['parastatal_own_rate','private_own_rate'], expect 15. Its gap reads "Pilot training is absent: it is licensed separately by KCAA, costs several million shillings, and would be dishonest to list beside a Ksh 67,189 certificate without that context." Its source reads "KCAA-approved training organisations; EASA and Kenya Aeronautical College published 2026 fees".
- **Course-level text.** c326 says "Maintenance approvals are regulated by KCAA"; c364 says "KCAA-approved aviation security training centre"; c375 says check the KCAA ATO register; c1424 covers the KCAA RPL and operator certificate ([courses.js](file:///home/user/Njia/data/courses.js)).

CLAUDE.md mentions of aviation regulation ([CLAUDE.md](file:///home/user/Njia/CLAUDE.md)):
- L7175 (26 Nov 2026) says unchecked private colleges are pointed to "the right regulator: TVETA, CUE, the KCAA for aviation schools, the Nursing Council for nursing schools".
- L4370-4405 records that the EASA (Ksh 171,000) and KQ Pride (Ksh 235,000) midpoints were removed. These sat behind the shared `PARASTATAL_NOTES.easa`, which serves 13 records.
- L4726-4740 covers the EASA stale-absence re-read: two schedules (KNEC diplomas and EASA's own), dated 2023/24 rather than 2026.
- L2421-2423: Moi's Bachelor of Civil Aviation Management came from its A-Z listing and is "the only one of its kind in this catalogue". That has since become inaccurate: Chuka's c569 is a comparable aviation-management degree.

### Inferences
- A reader looking at an EASA, KAC or KQ Pride card is never told to check the KCAA ATO list on that card; only the sector caution mentions KCAA. KCAA approval reaches those cards only through free-text accreditation and descriptions.

### Gaps
- `regulatoryStatus()` has no `kcaa` kind. A KCAA approval number, once sourced, has nowhere to go except a new field.

## Q4. What does CLAUDE.md say is still unknown or a lead for aviation?

### Takeaway
There are four open items:
1. Commercial pilot training is a standing lead with no KCSE-entry route found.
2. Harmonics has no TVETA register entry.
3. KQ Pride's public/private classification is unresolved.
4. Drone Space's KCAA listing is dated inconsistently (December 2023 in CLAUDE.md, March 2025 in the c1424 note).

### Cited Findings
- L6921-6923 (19 Nov 2026): "Commercial pilot training stays a lead: the KCAA list names schools at Wilson, but a CPL requires a PPL and a class 1 medical, and no KCSE-entry route was found." ([CLAUDE.md](file:///home/user/Njia/CLAUDE.md))
- L6908-6909: the Drone Space RPL course was added because drones were absent, and the sector register needed `drone` and `remote pilot`.
- L7223 (27 Nov 2026, licences): "The register lists KQ Pride as PUBLIC while Njia records it as private; check its ownership. No register entry was found for KIM Nairobi, NIBS, Moffat Bible College or Harmonics Air Centre… Drone Space is on the KCAA's December 2023 list of approved drone-training organisations, not the TVETA register."
- L7228 (deep-research follow-up): "KQ Pride is classed public by TVETA" is listed among the leads.
- The c1424 note says Drone Space is on the KCAA UAS list of **March 2025**, against **December 2023** in CLAUDE.md L7223 ([courses.js L1872](file:///home/user/Njia/data/courses.js)).
- The Harmonics card note (c375) asks the reader to check its standing on the KCAA ATO register. Its institution record has no licence field.

### Inferences
- Candidate reconciliation targets against the KCAA list:
  - (a) Confirm Harmonics, KAC, KQ Pride and Drone Space by name, with any approval number and date.
  - (b) Settle the date of the Drone Space UAS list (December 2023 or March 2025).
  - (c) Settle KQ Pride's ownership.
  - (d) Check whether "28 training organisations" is still the right count.
  - (e) Identify KCAA-approved non-flying schools absent from Njia (for example, the drone schools the c1424 note names: RPAS Training Academy, Geoid Technologies, Kendrone), as distinct from flight schools, which Njia excludes on purpose.

### Gaps
- CLAUDE.md names no specific flight schools at Wilson; it only says the KCAA list names them.
- Nothing in the repository records which edition or date of the KCAA ATO list any claim was read from, apart from the two conflicting Drone Space dates.
