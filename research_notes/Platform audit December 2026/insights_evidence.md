# Evidence base for an /insights/ page — research notes, 12 December 2026

I did not edit any repository files; these notes are the only output. Read status uses three labels: **READ** (I read the publisher's own document in full or by extracting its text), **TABLE** (a cell read from a KNBS Economic Survey 2026 data table), and **SUMMARY** (search summary or news page only). "2nd" says whether a second independent source agrees to the digit.

## Access on 12 December 2026

- **Answered:**
  - kuccps.net, by curl: the CS placement speech and the July and September bulletins.
  - knbs.or.ke, by WebFetch only (curl got 000): the CPI release and the Economic Survey 2026 data tables for Chapters 3 and 15, both XLSX.
  - education.go.ke, by WebFetch only: PDF text extracted from files saved locally.
  - hef.co.ke: the page loads but publishes no statistics.
- **Did not answer:** helb.co.ke and knec.ac.ke both returned 000.
- **Too large to read:** the full KNBS TVET census PDF and the Economic Survey PDF are each over 10MB, which WebFetch cannot take, and curl to knbs.or.ke is blocked. I did not try to route around this. Census figures below therefore come from news reports.
- Local copies of every read document are in `/tmp/claude-0/s/381989660383/scratchpad/dl/`. That folder is temporary; re-download before reuse.

---

## 1. KCSE

| Figure | Value | Period | Source | Read | 2nd |
|---|---|---|---|---|---|
| Candidates who sat | **993,226** (492,012 M / 501,214 F) | KCSE 2025 | CS Ogamba speech, 9 Jan 2026, education.go.ke `CS SPEECH -KCSE RELEASE OF 2025 RESULTS.pdf` | READ | Yes: Citizen, Standard |
| Previous year | 962,512 (+30,714, +3.19%) | KCSE 2024 | same | READ | — |
| C+ and above | **270,715 (27.18%)**; 2024: 246,391 (25.53%) | KCSE 2025 | same | READ | Yes: Standard, Citizen |
| C- and above | 507,131 (50.92%) | KCSE 2025 | same | READ | Yes: search summary |
| D+ and above | 634,082 (63.67%) | KCSE 2025 | same | READ | Yes |
| Mean grade A | 1,932 (0.19%) | KCSE 2025 | same | READ | KNBS Table 15.9 gives **1,934** (provisional). Minor conflict |
| Registered | 995,841 | KCSE 2025 | KNBS ES2026 Table 15.9 | TABLE | Outlets give 995,860 and 996,078. Three figures that do not agree |
| 2026 sitting, registered | **1,049,276** (June); **1,048,355** (November) | KCSE 2026 | the-star.co.ke 18 Jun 2026; Citizen and Nation, Nov 2026 | SUMMARY | Two figures with no stated reconciliation. Quote the November one as the exam-time count |
| 2026 results date | **January 2027, no day announced** | — | CS Ogamba, 20 Nov 2026 (Nation, Capital FM, Kenyans.co.ke) | SUMMARY | Yes, three outlets |

- **Derived, label it as arithmetic:** 993,226 − 634,082 = **359,144 candidates (36.2%) below D+**. Those are the grades, D and below, that close most craft routes.
- **Data quality:** in KNBS Table 15.9, the grade-band columns for 2024 and 2025 are visibly shifted. Do not lift grade bands from that table.
- **Do not confuse:** the 2026 KJSEA (Grade 9) results came out on 9 Dec 2026 with **1,202,720** candidates against 1,130,459 in 2025. That is CBE, not KCSE; see section 6.

## 2. KUCCPS 2026/27 placement

All figures are from the **CS speech at the release of 2026/27 placement results, 8 July 2026**, `kuccps.net/sites/default/files/2026-07/CS Speech - 2026 Release of Placement Results.pdf`, unless stated. READ.

| Figure | Value |
|---|---|
| 2025 KCSE candidates eligible to apply | 980,535 |
| Attained C+ and above (qualified for degree) | **268,729** |
| CUE-approved degree vacancies | 327,157, in 43 public and 33 private universities |
| Public TVET slots | "another one million", a round number in the speech |
| **Total placed** (degree, diploma L6, craft L5, artisan L4) | **293,869** |
| Placed to degree | **202,133** |
| Placed to KMTC | **28,246** |
| Kenya School of Law, Diploma in Law (Paralegal) | 500 |
| Kenya Utalii College (first time placed by KUCCPS) | 765 |
| Secondary teacher training colleges | 875 |
| Degree-qualified students who chose non-degree programmes | 8,915 |
| First KUCCPS placement, June 2014 | 72,338 |

- **Second sources:**
  - KUCCPS July 2026 Bulletin (READ) repeats 293,869.
  - The Standard, 9 Jul 2026 (read), repeats 202,133, 28,246, 500, 765, 875 and 8,915. It adds, quoting the KUCCPS CEO, that about 17,000 degree placements are at private universities and about 185,000 at public ones.
- **Conflict, qualified for degree:** the speech says 268,729; KNEC says 270,715 attained C+ and above; Education News, AllAfrica and others say **270,508**. Use 268,729 for *eligible to apply*, 270,715 for *KCSE result*, and say the three figures differ.
- **Conflict, KMTC:** The Standard calls the 28,246 "university-qualified candidates". The speech says only that they were placed at KMTC. Do not repeat the Standard's framing.
- **Conflict, private placements:** KNBS ES2026 Table 15.14 (TABLE) gives the 2025/26 cycle, the year before, as 164,518 public + 17,873 private = 182,391 degree; diploma 91,098, certificate 53,113, artisan 13,507; 340,109 in total. That table is the only official tier split found, and it is one cycle old.
- **Tier split for 2026/27 is NOT published.** KUCCPS said TVET applications now follow a separate process, so diploma results were not released with the degree results (Kenya Times, 9 Jul 2026).
  - Arithmetic only: 293,869 − 202,133 − 28,246 − 500 − 765 − 875 = **61,350** placed to other diploma, craft and artisan programmes. This is derived, not stated. Do not present it as a KUCCPS figure.
- **Derived, as The Standard did:** 980,535 − 293,869 = 686,666 eligible candidates not placed. The Standard headline "686,000 missing" rests on the same arithmetic.
- **Unreconciled:** The Standard reports "at least 51,000" C+ holders did not apply. No base is given.
- **Medicine competition** (Bulletin, READ): 702 MBChB places, 6,500 applicants, of whom 1,535 held a plain A and 3,328 an A-.
- **Science weakness** (Bulletin, READ): of the 2025 class, only **13%** scored C+ or above in Chemistry, **17%** in Biology and **19%** in Mathematics.

## 3. HEF / HELB funding

Official figures for **2025/26** come from KNBS ES2026 Chapter 15 tables (TABLE; source in the table: HELB / Universities Fund; provisional). **No official 2026/27 beneficiary or band figure was found.**

| Figure (2025/26, provisional) | Value |
|---|---|
| HELB loan beneficiaries, all institutions (Table 15.19a) | **716,417**, from 1,087,262 applicants; KSh 62,025.4m |
| of which public university | 509,336; KSh 52,569.4m |
| of which private university | 49,705; KSh 3,675.1m |
| of which TVET | **157,376**, from 339,726 applicants; KSh 5,780.9m |
| NFM (SCFM) loans, TVET (Table 15.19b) | 89,683 beneficiaries from **323,683** applicants; KSh 3,299.2m |
| NFM scholarships, public universities (Table 15.22b) | **355,140** beneficiaries from 383,849 applicants; KSh 34,646.8m (data as at 31 Dec 2025) |
| Government funding to universities (Table 15.22a) | 355,140 students; KSh 11,643.8m allocated |

- **TVET finding, arithmetic on published cells:** TVET loan beneficiaries **fell from 285,306 in 2024/25 to 157,376 in 2025/26** while applicants rose from 305,224 to 339,726. So 46% of TVET loan applicants were funded, against 93% the year before.
  - This matches the 339,726 / 157,376 already cited in Njia's TVET funding record, so that record has its primary.
  - Under the NFM, 89,683 of 323,683 TVET applicants were funded, about 28%.
- **2026/27 budget allocations** (Budget Statement, 11 Jun 2026):
  - HELB **KSh 56.3bn**, up from 41.5bn. Two outlets agree (Education News; a second search summary). Others say 56.7bn or 58bn. Not read on treasury.go.ke.
  - HELB requirement 112.1bn, shortfall 55.8bn (State Department for Higher Education, via search summary).
  - Universities Fund: **31.1bn, 30.9bn or 30.8bn. Conflict, do not quote one.**
  - Education sector **KSh 784.5bn**: READ in the CS placement speech.
- **2026/27 applications:** Universities Fund had 159,551 completed first-year applications as of 20 Aug 2026 (Education News, SUMMARY, one source). That outlet's base, "202,133 placed in public universities", is wrong: 202,133 is all degree placements. Treat it as one source only.
- **SCFM band split:** no published count of students per band for any year was found. Not supportable.

## 4. TVET enrolment and the KNBS census

| Figure | Value | Period | Source | Read | 2nd |
|---|---|---|---|---|---|
| TVET enrolment (TVETA returns) | **825,484**: national polytechnics 249,157; public TVCs 231,857; private TVCs 196,790; VTCs 147,680 | 2025, provisional | KNBS ES2026 Table 15.13(a) | TABLE | Matches the figure Njia already cites |
| Earlier series | 2018 451,205; 2019 503,798; **2020 562,499**; 2021 642,726; **2022 709,885**; 2024 703,691 | — | same table | TABLE | — |
| **KNBS TVET census, trainees** | **965,154** (483,704 F / 481,450 M); public 799,838 (82.9%) | **February 2026** | 2026 Mapping and Census of TVET Institutions, KNBS, published Nov 2026 | SUMMARY (PDF too large) | Yes: Kenyans.co.ke 26 Nov; the Star 28 Nov ("965K") |
| Census institutions | 4,679 mapped: 1,570 VTCs, 1,313 TVCs, 1,391 driving schools, 206 medical training colleges, 95 TTCs; 530 (11.3%) unlicensed or unregistered; 2,856 private / 1,823 public | 2026 | same | SUMMARY | Yes: two outlets |
| Census trainers | 44,264 (excluding driving schools), of whom 14,982 (39.1%) were TVETA-accredited | 2026 | same | SUMMARY | Yes |
| Qualifications not registered on KNQF | 1,903 of 3,243 assessed institutions (58.7%) | 2026 | same | SUMMARY | One outlet, matches CLAUDE.md |
| TVET trainers (TVETA) | 38,931 trainers across 3,126 registered institutions | 2025 | KNBS Table 15.13(b) | TABLE | — |

**Resolving the conflict CLAUDE.md recorded (825,484 vs 1,201,320):**

- **Partly resolved.** The Budget Statement's "562,499 in 2022" is KNBS's **2020** figure. KNBS gives 709,885 for 2022. So that baseline was mislabelled, which explains the "different 2022 baselines" CLAUDE.md found.
- The Kenya Times 1,201,320 (May 2026) against "about 350,000 in 2022" still matches no official series, and the official census count for February 2026 is **965,154**. **Keep refusing 1,201,320.**
- **Coverage differs:**
  - 825,484 is from the TVETA returns for 2025. It excludes KMTC and TTCs.
  - 965,154 is a census of school-based providers including medical colleges, TTCs and driving schools.
  - Do not chart the two as one series.
- **Data quality:** in Table 15.13(a), the 2024 sub-rows for public TVCs, private TVCs and VTCs repeat the 2022 values exactly, and 2023 is blank. Read the 2024 value of 703,691 with caution.

**Universities, for comparison** (Table 15.15, TABLE): degree enrolment **722,495** in 2025/26 (provisional): public 589,907, private 132,588. Excludes diploma students. Open University of Kenya 4,900.

## 5. Labour market and macro

| Figure | Value | Period | Source | Read | 2nd |
|---|---|---|---|---|---|
| Total recorded employment | **21,600.7 thousand** | 2025, provisional, stock at 30 June | KNBS ES2026 Table 3.1 | TABLE | The Star: 21.6m |
| Informal sector employment | **18,106.1 thousand (83.8%)** | 2025 | Table 3.1 | TABLE | Search summary: 18.1m, 83.8% |
| Modern-establishment employment | 3,494.6 thousand, of which wage employees 3,315.0 | 2025 | Table 3.1 | TABLE | The Star: 3.5m |
| **New jobs created** | **822.1 thousand**: informal 716.8, modern 105.3 | 2025 | Table 3.1, as differences between years | TABLE (derived from the stock) | The Star 30 Apr 2026: 822,100, "over 87%" informal |
| Informal share of new jobs | 87.2% (716.8 / 822.1) | 2025 | Table 3.1 | TABLE | The Star: "over 87%"; The Standard: "nine in 10" |
| GDP growth | 4.6% (2024: 4.7%) | 2025 | KNBS ES2026 landing page | READ (page) | Yes |
| Annual inflation | **4.1%** | 2025 | KNBS Table 3.16 | TABLE | Hapakenya 4.1% |
| Q1 GDP | 5.3% | Q1 2026 | KNBS (already in Njia's ECONOMY record) | SUMMARY | Yes |
| **Q2 GDP** | **5.1%** (Q2 2025: 4.9%); agriculture slowed to 3.5% from 4.0% | Q2 2026 | KNBS quarterly GDP via Nation and Business Radar | SUMMARY | Yes, two outlets |
| Q3 GDP | **Not yet published** (normally late December) | — | — | — | — |
| **Inflation** | **7.6%** y/y; food 10.8%, transport 16.9%, housing and energy 4.0%; monthly 0.4% | **November 2026**, released 30 Nov 2026 | KNBS CPI and Inflation Report, Nov 2026 | **READ** | — |
| Inflation path | Nov 2025 4.5 → Apr 2026 5.6 → May 6.7 → Aug 6.6 → Sep 6.8 → Oct 7.3 → Nov 7.6 | — | same, Figure 2 | READ | Aug 6.6% matches Njia's record |

- **Conflict resolved by the primary table:** Capital FM's **882,100** new jobs and Hapakenya's **824,100** are wrong. Table 3.1 gives 822.1 thousand, and 716.8 thousand informal is 87% of 822.1, not of 882.1.
- **Conflict, 2025 inflation:** The Star gives 3.8%. That is the KNBS "Rest of urban areas" row (3.8), not the overall 4.1%.
- **Youth unemployment is NOT supportable.**
  - KNBS has published no current official rate. The 2026 Kenya Integrated Labour Force Survey is listed by KNBS as ongoing.
  - The last youth (15–34) rate found is 11.4%, from 2015/16 (via Africa Check).
  - ILO and World Bank modelled 15–24 estimates of 15.48% (FRED) and 11.93% (Statista) conflict with each other and are modelled, not surveyed.
  - A KNBS QLFS put youth aged 15–34 not in education, employment or training at 2.2 million (March 2020); that is old.
  - Wait for the ILFS.

## 6. CBE transition

| Figure | Value | Source | Read | 2nd |
|---|---|---|---|---|
| Pioneer KJSEA (Grade 9) candidates | 1,130,459 | Ministry, via search summaries | SUMMARY | Yes |
| Pioneer KJSEA results | released 11 Dec 2025 | PS Bitok statement, 21 Dec 2025, education.go.ke | READ | — |
| Assessment weighting | **20-20-60**: KPSEA (Grade 6) 20%; Grades 7–8 school-based 20%; KJSEA 60%. The statement's own sentence says "Forty percent … KPSEA" and contradicts its 20-20-60 header; read it as 20% | same | READ | Flag the internal inconsistency |
| School choices | 12 choices per learner (C1 to C4); three pathways | same | READ | — |
| Grade 10 placement window | 14–19 Dec 2025; review from 23 Dec; 355,457 review applications; "over 211,000" approved | Standard (paywalled; only the visible text read) | SUMMARY | One source |
| Pathway *potential* shares | STEM 59.09%, Social Sciences 46.52%, Arts and Sports 48.73%. These overlap and are not a split | Ministry, via search summary | SUMMARY | One |
| Pathway *placement* split | **51% STEM / 38% Social Sciences / 11% Arts and Sports**; government target 60/25/15 | Standard, undated in result | SUMMARY | **One source; not supportable as a figure yet** |
| Pathway choices | "600,000+ STEM, 437,000 Social Sciences, 124,000 Arts and Sports" | search summary | SUMMARY | Sums to about 1.16m against 1.13m candidates. Do not use |
| 2026 KJSEA (second cohort) | **1,202,720** candidates, results 9 Dec 2026; Grade 10 entry Jan 2027; placement reported to begin 16 Dec 2026 | Kenyans.co.ke, Standard, Kenya Times | SUMMARY | Yes, several outlets |
| KUCCPS and 2029 | First CBE cohort (now in Grade 10) finishes senior school in 2028 and enters tertiary in **2029**. KUCCPS CEO says placement will be pathway-based and a fixed C+ minimum "may no longer apply". **No criteria are published** | Citizen, Radio Generation, Education News | SUMMARY | Agree on the direction; no rules yet |
| 2026 KCSE is the second-last 8-4-4 sitting; 2027 is the last | — | Standard; CS KCSE speech ("third-to-last" for 2025) | READ / SUMMARY | Yes |

- **2029 overlap, a reasoned inference to state as one:** 2027 brings the last KCSE cohort, so in **2029** KUCCPS will place the first CBE cohort while late 8-4-4 repeaters and private candidates may still apply.

---

## Whitepaper topics the evidence supports

1. **"One in four: who a C+ floor leaves out" (KCSE 2025 → placement 2026)**
   - **Facts:**
     - 993,226 sat KCSE 2025 and 270,715 (27.18%) reached C+.
     - 980,535 were eligible to apply; 293,869 were placed in all tiers, 202,133 of them to degree.
     - 8,915 degree-qualified students chose non-degree routes.
     - 13% / 17% / 19% of the class reached C+ in Chemistry / Biology / Mathematics.
   - **Tells a reader:** most school-leavers' route runs through diploma, craft or artisan programmes, and science subject grades, not the mean grade, decide many doors.
   - **Tells a funder:** the placement system does not reach most of the cohort. The size of that gap is the case for career guidance below C+.
2. **"The TVET loan squeeze, 2024/25 to 2025/26"**
   - **Facts:**
     - TVET HELB loan beneficiaries fell from 285,306 to 157,376 while applicants rose from 305,224 to 339,726.
     - NFM TVET loans: 89,683 funded of 323,683 applicants.
     - Public-university NFM scholarships: 355,140 funded.
     - The 2026/27 HELB allocation of KSh 56.3bn is against a stated need of 112.1bn.
     - KMTC students are HELB-loan-only (already sourced in Njia's funding record f011).
   - **Tells a reader:** apply early and budget for less than a full loan.
   - **Tells a funder:** the funding gap is concentrated in TVET, the tier Njia serves.
3. **"Jobs are being made, mostly outside payroll"**
   - **Facts:**
     - 822.1k new jobs in 2025, 716.8k (87%) of them informal.
     - Informal employment is 18.1m of 21.6m (83.8%).
     - GDP grew 4.6% in 2025 and 5.1% in Q2 2026.
     - Inflation was 7.6% in November 2026, led by transport (16.9%) and food (10.8%).
   - **Tells a reader:** most first jobs are informal, so a trade certificate plus enterprise skills is a realistic plan.
   - **Tells a funder:** formal-sector placement metrics miss most outcomes.
   - Do not pair this with any graduate-outcome claim.
4. **"Kenya's first TVET census: what it counted, and what it could not"**
   - **Facts:**
     - 4,679 institutions; 965,154 trainees (Feb 2026), 82.9% of them in public institutions.
     - 530 (11.3%) unlicensed.
     - 39.1% of trainers TVETA-accredited.
     - 58.7% of assessed institutions had not registered qualifications on the KNQF.
     - TVETA returns gave 825,484 in 2025. The difference is coverage; the census is not a correction of the returns.
   - **Tells a reader:** check the licence before paying, which links to Njia's regulatory-status line.
   - **Tells a funder:** this is the first real denominator for TVET.
   - **Caveat:** quote from the KNBS PDF once it can be read; until then, the two news outlets agree.
5. **"The double cohort: 2027 to 2029"**
   - **Facts:**
     - 2026 KCSE (about 1.05m) is the second-last 8-4-4 sitting.
     - 2026 KJSEA: 1,202,720 candidates entering Grade 10 in January 2027.
     - CBE weighting is 20-20-60.
     - KUCCPS will place the first CBE cohort in 2029 by a pathway model, with no published criteria.
   - **Tells a reader (parent):** what is known, and what is not yet decided.
   - **Tells a funder:** the guidance need peaks during the transition.
   - **Caveat:** keep pathway percentages out until a Ministry release confirms them.
6. **"Medicine and the A-plain ceiling" (optional, short)**
   - **Facts:** 702 places, 6,500 applicants, 1,535 of them with a plain A.
   - **Tells a reader:** apply for the alternatives, such as KMTC clinical medicine and nursing, at the same time. Narrow, but fully sourced from the KUCCPS bulletin.

## Topics NOT yet supportable

- **Youth unemployment rate:** no current KNBS figure; wait for the 2026 ILFS.
- **SCFM band distribution:** no published count of students per band.
- **2026/27 funded-student totals and scholarship vs loan split:** only 2025/26 official figures exist. 2026/27 has budget lines, and the Universities Fund line conflicts.
- **2026/27 KUCCPS placements by tier** (diploma, craft, artisan): not released, because TVET now uses a separate process.
- **Grade 10 pathway placement split:** one paywalled source only, and the published "potential" shares overlap.
- **Graduate employment or earnings by course:** Kenya publishes none, which Njia's existing refusal already says.
- **TVET enrolment of 1.2 million:** still refused; see section 4.
- **Q3 2026 GDP:** not out as of 12 Dec 2026.
