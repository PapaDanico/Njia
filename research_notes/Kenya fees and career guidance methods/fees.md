# What a Kenyan school-leaver pays for tertiary courses: fee sources and rules (research 18 December 2026)

Method: I fetched each institution's own document directly with `curl` and extracted PDFs with `pdftotext`, falling back to WebSearch only where the host was closed. Every finding is labelled:
- **READ IN FULL**: I read the primary document myself.
- **SEARCH SUMMARY**: a WebSearch summary, usually of an aggregator.

No figure here was multiplied across a period count I chose. Where I did a sum, it is marked as my arithmetic. The repository was read but not edited.

Host reachability by direct `curl`, 18 Dec 2026:
- **Reachable:** kmtc.ac.ke, daystar.ac.ke, zetech.ac.ke, mku.ac.ke, mmust.ac.ke, ueab.ac.ke, kabarak.ac.ke, aku.edu, cuea.edu, riarauniversity.ac.ke, anu.ac.ke.
- **No answer (000):** kca.ac.ke, uonbi.ac.ke, jkuat.ac.ke, strathmore.edu, www.kuccps.ac.ke.
- **403:** statics.kuccps.net and egerton.ac.ke's fee PDF.
- **404:** usiu.ac.ke's fee-schedule pages.

## Q1. Which private universities publish a current per-programme fee structure on their own domain?

### Takeaway
Three private universities publish a current (2026/27 or rolling) per-programme schedule that can be read in full on their own domain:
- **Zetech:** a live fee directory covering 67 programmes.
- **Daystar:** a 2026/27 fee structure per trimester, dated 27 August 2026.
- **UEAB (Baraton):** a 2026/27 fee structure per semester, dated 14 July 2026.

Strathmore, USIU, MKU, CUEA, KCA and Riara could not be read on their own domains. For those, only aggregator figures exist, and they disagree or are undated.

### Cited Findings

**Zetech University: live fee directory on its own site** (READ IN FULL, https://www.zetech.ac.ke/tuition-fees, read 18 Dec 2026; the page carries no academic-year label, © 2026)
- **What the figures cover:** tuition only. Each degree figure is labelled "tuition fees per semester", and administrative or other mandatory charges are not shown. Accommodation is extra at KES 30,000 a semester. International students pay +25%.
- **Degrees, tuition per semester (duration as the page gives it):**

| Programme | Tuition per semester | Duration |
|---|---|---|
| Bachelor of Accounting and Finance | 60,000 | 8 semesters |
| BA International Relations and Diplomacy | 60,000 | 8 semesters |
| BA Psychology with Technology | 60,000 | 8 semesters |
| Bachelor of Business Administration and Management | 60,000 | 8 semesters |
| Bachelor of Commerce | 60,000 | 8 semesters |
| Bachelor of Purchasing and Supply Chain Management | 60,000 | 8 semesters |
| Bachelor of Economics and Data Science | 60,000 | "4 Semesters" (as printed; looks like an error) |
| Bachelor of Business Information Technology | 66,000 | 8 semesters |
| BSc Computer Science | 66,000 | 8 semesters |
| BSc Information Technology | 66,000 | 8 semesters |
| BSc Software Engineering | 66,000 | 8 semesters |
| Bachelor of Journalism | 66,000 | 8 semesters |
| BSc Media and Digital Communication | 66,000 | 8 semesters |
| BSc Hospitality and Tourism Management | 66,000 | 8 semesters |
| Bachelor of Digital Marketing | 63,500 | 8 semesters |
| Bachelor of Education Arts | 50,000 | 8 semesters |
| Bachelor of Education Science | 66,500 | 8 semesters |
| BSc Data Science and Analytics | 78,000 | 8 semesters |
| BSc Cybersecurity and Digital Forensics | 90,000 | 8 semesters |
| Bachelor of Laws (LL.B) | 115,500 | 8 semesters |
| BSc Clinical Medicine and Community Health | 122,500 "Per Trimester" | 12 trimesters |
| BSc Nursing | 122,500 "per semester" | "12 Trimesters" |

- **Diplomas and certificates on the same page:**
  - Diplomas, per semester: 33,650 (business-type, e.g. Accounting and Finance, Business Management, HRM, Procurement); 38,850 (ICT-type, e.g. IT, Computer Science, Software Engineering, Data Science, Electrical and Electronics Engineering); 44,850 Hospitality Management; 48,850 Culinary Arts.
  - KNEC TVET certificates: 15,000 per term (Business Management 5 terms; Electrical Engineering (Power) 6 terms).
  - KNEC Diploma in Electrical Engineering (Power): 15,000 per term, 9 terms.
  - In-house certificates, per semester: 29,050 and 32,650.
- **The unit words disagree for Nursing.** The fee says "per semester" but the duration says "12 Trimesters". It cannot be turned into a total without choosing which word is right.
- **This conflicts with the Nursing total Njia already carries.** Njia shows Ksh 1,169,200 for Zetech BSc Nursing. 122,500 × 12 would be 1,470,000 (my arithmetic, shown only to point out the conflict, not as a total). Re-check that record before relying on either figure.
- **This settles the business-group disagreement in Njia's notes.** Zetech's own site gives 60,000 tuition a semester for Commerce, BBAM, Procurement and Accounting and Finance. The earlier "100,000" and "54,650" readings are not supported. The 60,000 is tuition only, so it is a floor on the semester cost, not the full cost.

**Daystar University: Fees Structure for August 2026 – July 2027** (READ IN FULL, https://daystar.ac.ke/downloads/documents/fees-structure/download; Daystar Weekly "Special Infospot", dated 27 August 2026, PDF created 28 August 2026)
- **How fees are charged:** per trimester. Each tuition figure assumes a set number of credit hours, and the actual invoice follows the hours registered.

| Programme group | Per credit hour | Hours assumed per trimester | Tuition | Recurring total per trimester | Trimester 1 total (with one-time charges) |
|---|---|---|---|---|---|
| Undergraduate degree, Athi River | 6,640 | 15 | 99,600 | 112,900 | 127,900 |
| Undergraduate degree, Nairobi campus | 7,380 | 15 | 110,700 | 124,000 | 139,000 |
| Education degree | 4,760 | 15 | 71,400 | 84,700 | 99,700 |
| Theology degree | 4,100 | 15 | 61,500 | 74,800 | 89,800 |
| Nursing, direct entry | 6,875 | 16 | 110,000 | 128,300 | 143,300 |
| Law (LLB) | 6,950 | 20 | 139,000 | 152,300 | 167,300 |
| Diploma in Communication | 5,610 | 15 | 84,150 | 91,850 | 105,850 |
| Other diplomas | 3,525 | 15 | 52,875 | 60,575 | 74,575 |
| Certificate | — | — | 37,500 | 45,200 | 52,200 |

- **Recurring charges each trimester:** examination 1,000, technology 2,500, activity 1,500, library 2,500, administrative 5,600, printing 200, plus a nursing charge of 5,000 for nursing.
- **One-time charges in the first trimester, totalling 15,000:** orientation 5,500, registration 1,000, development 4,000, caution 2,000, alumni 500, CUE 1,000, student card 1,000.
- **Other costs:** medical fee 17,500 a year, unless the student shows existing cover. Hostels 18,940–28,000 a trimester (optional).
- **This settles Njia's recorded Daystar disagreement** (5,650/6,410 against 6,640/7,380 per credit hour). The current figures are 6,640 (Athi River) and 7,380 (Nairobi) for 2026/27.
- **What it does not give:** the number of trimesters to graduate. Do not multiply it out.
- **Daystar degrees in Njia with no fee and no KUCCPS cost:**
  - These fall under the general per-trimester rate, depending on campus: Communication and PR, Psychology and Counseling, Economics, Biomedical Science, Physics, BA Music.
  - These fall under the Education rate: BEd ECD, BEd Music, BEd Mathematics.
  - The schedule names programme groups, not individual programmes. Whether, for example, BA Music sits in "Undergraduate degree" is my reading of the group labels, so confirm before attaching.

**University of Eastern Africa, Baraton: 2026-2027 Fee Structure with HELB** (READ IN FULL, https://ueab.ac.ke/wp-content/uploads/2026/07/fees-structure-2026-2027-with-helb-FINAL.pdf, PDF created 14 July 2026)
- **Arts, humanities and business** (e.g. BEd Arts, BA Counselling Psychology, BBA Management/Finance/Accounting/Marketing, BA Social Work, BA Development Studies, BA Journalism):
  - Tuition 64,800 a semester: 18 credit hours at 3,600.
  - Plus a 16,000 administrative fee, for a total of 80,800 a semester.
- **Science and technology** (e.g. BSc Medical Laboratory, BSc Public Health, BSc Biomedical Sciences, BSc Biology and Chemistry options, BSc Agriculture options, Business Information Systems, Networking):
  - Tuition 68,400 a semester: 18 credit hours at 3,800.
  - Total 89,400 a semester.
- **A further group at 4,200 per credit hour runs on trimesters**, with totals of 104,000, 104,000 and 88,100, and in another variant 83,000, 83,000 and 71,300. The programme name for this group did not extract cleanly (it is probably Nursing), so do not attach it.
- **One-time charges:** CUE 1,000, caution 1,500, orientation 2,500, medical screening 2,500, KUCCPS placement fee 1,500.
- **Other costs:** clubs fee 200 a semester. Boarding 53,680 a semester (optional).
- **HELB split:** the document also prints a "HELB portion" against a "parent/guardian portion" for each group (e.g. 45,150 against 35,650). Those are illustrative allocations, not fees.

**Kabarak University: Self-Sponsored Fee Structure 2025/2026** (READ IN FULL, https://www.kabarak.ac.ke/images/downloads/fee_structure/fee_structure_kabarak_university.pdf, PDF created 17 March 2025; still the file served on 18 Dec 2026, so no 2026/27 version was found)
- **Most degrees:** tuition 65,000 a semester plus administrative fees of 29,350 to 30,850. Examples: Commerce 94,350, BEd Science 95,550, BEd Arts 94,050.
- **Lower rate:** Bachelor of Theology, BA Chaplaincy and Counselling Psychology are **50,000** tuition plus 29,050, for 79,050.
- **Law:** 125,000 + 36,850 = 161,850 a semester.
- **This means the flat 65,000 rate Njia applies to Kabarak does not hold for Theology** (Njia's Kabarak Theology record currently carries a KUCCPS Year 1 cost rather than the flat rate; check that no Kabarak theology or counselling record was priced at 65,000).

**Aga Khan University, East Africa 2025-2026 fees** (READ IN FULL, https://www.aku.edu/admissions/Documents/fee-structure-ea-ke.pdf, created 25 November 2024)
- **BSc Nursing:** KES 222,685 a semester, for both the September 2025–January 2026 and March–July 2026 semesters.
- **Undergraduate Medical Education (MBChB):** KES 431,594 a trimester, three trimesters in 2025/26, plus hostel 94,623 a trimester.
- **One-off and annual charges:** application 1,000; quality assurance 3,200 (once); activity 2,100 (BScN) or 2,247 (UGME) a year; student association 5,300 a year; graduation 1,100; caution 5,300 and health 11,236 (UGME).
- **Period:** these are 2025/26 figures. Separate per-programme PDFs exist (fee-structure-ke-MBChB.pdf, fee-structure-ke-BScM.pdf, seen in search results and not read).

**Aggregator-only, NOT read on the institution's own domain:**
- **Strathmore:** "KSh 230,000–270,000 per semester" for most degrees, and LLB averaging 250,000 a semester with a 2,051,438 programme total. An Excelsior page shows "KES 269,977 first semester incl. 8,000 admin", undated. All SEARCH SUMMARY: https://businessradar.co.ke/university-fees-kenya/ ; https://www.excelsiorscholarships.com/?p=12196 ; https://www.uni2study.com/articles/university-tuition-cost-kenya (gives 150,000–250,000). These disagree, and strathmore.edu did not answer.
- **USIU-Africa:** "BSc Finance / IBA / Accounting 12 units @ 11,000 = 147,750 per semester", attributed to its 2025–26 schedule. SEARCH SUMMARY: https://businessradar.co.ke/usiu-africa-fees/ . The USIU fee-schedule pages returned 404, and a 2024-25 PDF exists at https://www.usiu.ac.ke/assets/file/31d15047-fee-schedule-2024-2025.pdf (not read).
- **MKU:** per semester, MBChB 170,000, Pharmacy 125,000, Nursing 83,500 (three terms a year), Law 85,000, Clinical Medicine 80,000, Medical Lab 70,000, Public Health 67,500. Source: Kenya Times, April 2025, SEARCH SUMMARY: https://thekenyatimes.com/latest-kenya-times-news/mount-kenya-university-courses-offered-fees-location-and-campuses/ . MKU's own SPAS page gives most science bachelor's at 54,550 a semester and Statistics at 59,550 (SEARCH SUMMARY: https://spas.mku.ac.ke/bachelors/). Neither was read in full, and the MKU fees page returned 404.

### Inferences
- **Zetech:** the per-semester tuition is institution-published and current for every Zetech degree in Njia. It is still tuition only, so it fits a "tuition per semester" guidance line, not `total_fees_kes`.
- **Daystar:** its 2026/27 document is an official per-trimester total, including mandatory charges, for programme GROUPS. It is attributable to a named course only through the group label, and no count of trimesters to graduation is published.
- **Pattern:** private universities that publish, publish **per period**, almost never a programme total. The honest card figure is "per semester/trimester, from the institution's schedule, year X". It is never a total.

### Gaps
- No own-domain schedule was read for Strathmore, USIU (404), MKU (404), CUEA, KCA (host down), Riara, ANU, Gretsa, Kenya Highlands, GLUK, Lukenya, Tangaza, Kiriri, St Paul's, Scott Christian or Amref, because the search budget ran out.
- The CUEA, Riara and ANU homepages answered, but their HTML exposed no fee link (ANU has /guide-to-paying-fees/, not read).
- The UEAB 4,200-per-credit group is unnamed in the extracted text.
- Zetech's mandatory non-tuition charges are not on its directory page.

## Q2. New KUCCPS "Year 1 cost" figures for private universities

### Takeaway
None found this pass. statics.kuccps.net returned 403 and www.kuccps.ac.ke did not answer, so the degree-programme PDF could not be re-read. No new KUCCPS Year 1 costs can be reported. Njia's `KUCCPS_YEAR1_COST` holds 75 records (`byCourse`).

### Cited Findings
- Direct fetch of https://statics.kuccps.net: HTTP 403 on 18 Dec 2026, and www.kuccps.ac.ke gave 000. (My test.)

### Inferences
- Zetech, Daystar and UEAB now offer institution-published per-period figures for many of the Njia records that lack a KUCCPS cost. They are a stronger and more current source than the undated KUCCPS list, though a different kind of figure: per period rather than Year 1.

### Gaps
- Next targets on the KUCCPS list are USIU, Strathmore, Amref, Umma, Uzima and Riara's uncovered programmes. Re-try the host later.

## Q3. KMTC and private TVET fee schedules for 2026/27

### Takeaway
No 2026/27 KMTC fee structure is published. KMTC's downloads page still serves the 2025/2026 structure (82,200 in Year 1 and 78,000 a year after, regular students). A May 2026 KMTC FAQ quotes **82,700**, which disagrees with the schedule by 500.

### Cited Findings
- **KMTC Regular Student Fees, effective 2025/2026** (READ IN FULL, https://kmtc.ac.ke/phocadownloadpap/academic-calendar/KMTC%20fees%20structure%2020252026.pdf, created 12 August 2025):
  - **Year 1:** semester 1 43,200 and semester 2 39,000, total **82,200**. Of that, tuition is 15,000 a semester. The rest is registration 2,000, processing 1,500, activity, examination 5,000 a semester, library and ICT, research and development 5,000, transport 6,000, maintenance 5,000, and ID 700.
  - **Years 2 and 3:** 39,000 + 39,000 = **78,000** a year.
  - **Year 1 extras:** skills lab fee for Community Health Nursing 1,500 and Clinical Medicine 2,750; logbook 500 for Nutrition and Environmental Health.
  - **East African students:** 122,200, then 118,000 a year. **Foreign students:** 252,200, then 248,000.
  - **Accommodation:** given only for foreign students (30,000 shared or 50,000 single a semester). For regular students, meals and accommodation are set "at the campuses upon reporting".
- **KMTC's own downloads index** (https://kmtc.ac.ke/resource-center/downloads/13-academic-documents, read 18 Dec 2026) lists "kmtc-fees-structure-2025-2026" and no 2026/2027 structure. The latest documents are the September 2026 Beyond Zero ECHN advert and the March 2026 intake adverts.
- **KMTC FAQs, March 14 2026** (READ IN FULL, http://kmtc.ac.ke/phocadownloadpap/FAQ/KMTC%20FAQs%20March%2014%202026.pdf, created 14 May 2026): "KMTC has a tuition fee of Kshs. 82,700 for Diploma and Certificate Programmes and Kshs. 132,200 for Higher National Diploma programmes per year, which can paid in two instalments." It links the fee structure with "(To update)".
  - **82,700 conflicts with the schedule's 82,200.** It may be a typo, or it may include a skills-lab or other charge; that is unresolved, so report both.
  - **"Tuition fee" in the FAQ means the whole annual charge**, whereas the schedule's tuition line is 30,000 a year.
- **Aggregators repeat 82,200/78,000 for 2025/26** (SEARCH SUMMARY: https://victormatara.com/kmtc-fees-structure-regular-self-sponsored-students/ ; https://educationnewshub.co.ke/2025-2026-kmtc-fees-structure-for-government-and-self-sponsored-students/). One gives "Year 1: 80,700", which is unsupported.
- **Private TVET:** **UEAB TVET Institute 2026/2027** (READ IN FULL, https://ueab.ac.ke/wp-content/uploads/2026/07/Fees-structure-2026-2027-TVET-FINAL.pdf, created 14 July 2026):
  - Diploma (Level 6), craft (Level 5) and artisan (Level 4) all charge tuition 8,000 a term, plus administrative fees of 11,400 (business and social sciences) or 14,400 (ICT, engineering and applied sciences). That gives **19,400 or 22,400 a term**.
  - Optional boarding is 46,970 a term. CDACC booking and assessment are charged at actual cost.
  - Terms per year are not stated in the extracted text.

### Inferences
- Njia's KMTC figures (82,200, then 78,000; Clinical Medicine 82,200 + 2,750) match the latest published schedule. Nothing should change until a 2026/27 schedule appears.
- The FAQ's 82,700 is worth one line in the note. Do not change the figure.

### Gaps
- No 2026/27 KMTC schedule exists in KMTC's downloads as of 18 Dec 2026.
- Terms per year at the UEAB TVET institute are not stated.

## Q4. Public university Schedule II (self-sponsored) fees, and the programme costs behind the SCFM ranges

### Takeaway
UoN, KU, JKUAT, Moi and Egerton Schedule II fees could not be read on their own domains. The aggregator figures are undated, so I found nothing new to report.

The significant find is **MMUST's "Programme costing" sheet, dated 26 May 2026** (read in full). It gives the per-semester programme cost for 73 degrees. Its figures reproduce the SCFM cluster minimum and maximum ranges already in Njia exactly, at 10% and 40% of cost.

### Cited Findings
- **MMUST Programme costing 26.5.2026** (READ IN FULL, https://mmust.ac.ke/wp-content/uploads/2026/05/Programme-costing-26.5.2026.pdf, Office of the Registrar (Academic Affairs), created 26 May 2026). Columns: programme code, name, "Fee per semester", "Total fees per year". Examples:
  - BCom, BEd Arts, Economics, Economics and Statistics, BEd ECE: 75,251.50 a semester (150,503 a year).
  - BSc Computer Science, IT, Industrial Chemistry, Biochemistry, Accounting, Mathematics with IT, Applied Statistics, BEd Science: 116,280 (232,560).
  - BSc Nursing, Medical Laboratory Sciences, Clinical Medicine, Optometry: 144,000 (288,000).
  - Environmental Health, Physiotherapy, Community Health, Animal Production: 130,815 (261,630).
  - Engineering (Electrical and Communication, Mechanical and Industrial, Civil and Structural), Geospatial, BEd Technology: 142,560 (285,120).
  - MBChB: 129,600 a semester in years 1–2 and 223,714.50 in years 3–6.
  - Journalism, Hospitality, Agribusiness, Cosmetology: 96,900. Agricultural Economics, Natural Resources, Fisheries, Sugar Technology: 97,200.
  - Biology, Chemistry, Physics: 106,590. Criminology, Social Work, Disaster Management, Medical Social Work: 69,818. BEd French: 58,140.
  - Building Construction: 129,600. Food Science and Nutrition: 114,007.50.
- **What the sheet does not say:** whether these are self-sponsored fees or the full programme cost to which the SCFM scholarship, loan and household shares apply. The title "Programme costing" and the match below point to the latter.

### Inferences
- **The SCFM ranges look like 10%–40% of programme cost.** This is my arithmetic, a strong inference and not a second source. Every SCFM cluster range in Njia equals exactly 10% (minimum) and 40% (maximum) of an MMUST programme cost:

| Njia SCFM cluster range | MMUST cost per semester | 10% | 40% |
|---|---|---|---|
| Business, 7,525–30,101 | 75,251.50 | 7,525 | 30,100.6 |
| Applied sciences, 11,628–46,512 | 116,280 | 11,628 | 46,512 |
| Built environment, 12,960–51,840 | 129,600 | 12,960 | 51,840 |
| Professional, 9,690–38,760 | 96,900 | 9,690 | 38,760 |
| Public and allied health, 13,082–52,326 | 130,815 | 13,081.5 | 52,326 |
| Basic sciences, 10,659–42,636 | 106,590 | 10,659 | 42,636 |
| Applied humanities, 6,982–27,927 | 69,818 | 6,981.8 | 27,927.2 |

- **Why it matters for method:**
  - The "minimum to maximum per semester" range is the household share from the lowest band to the highest. 40% is Band 5, matching the band shares Njia publishes. 10% matches no published band share, and its meaning is unconfirmed.
  - The underlying programme cost appears to be a national cluster figure. It is likely what a self-sponsored student, or a student with no scholarship or loan, would face, but that is not confirmed by any document read.
  - **The 52,326 vs 52,236 health ceiling dispute** recorded in Njia is settled in favour of 52,326 by this arithmetic: 0.4 × 130,815 = 52,326.
- **Clusters with no range yet in Njia may gain one.** The sheet gives the full cost for clusters Njia lacks a range for, e.g. Engineering 142,560, Nursing/Medical Lab/Clinical Medicine 144,000, MBChB 129,600 and 223,714.50, and Social Work 69,818. These are MMUST's figures, not a national schedule, so they should not be applied to other universities without a second source.

### Gaps
- **Schedule II fees:** UoN, KU, JKUAT, Moi and Egerton were not read; uonbi gave 000 and the Egerton PDF gave 403. Aggregator figures (UoN BCom ~216,000 a year, MBChB 600,000 a year, Pharmacy 450,000 a year: https://businessradar.co.ke/university-of-nairobi-fees/) are undated. A Business Daily report gives a medicine figure of 640,000 (https://www.businessdailyafrica.com/bd/corporate/education/freshmen-hit-uon-implements-new-fees-structure-3526574), also undated. They disagree, so neither should be recorded.
- **What the MMUST figures are** (self-sponsored fee, or SCFM cost base) is unconfirmed.

## Q5. Any 2026/27 change to the consolidated TVET rate (Ksh 67,189) or to the SCFM ranges?

### Takeaway
I found no change. 67,189 a year, effective May 2026 and inclusive of assessment, is still the figure, and Sigalagala's 2026/27 structure applies it. No 2026/27 revision of the SCFM cluster schedule was found.

### Cited Findings
- **Announcement:** CS Ogamba announced on 6 March 2026 a uniform 67,189 a year, inclusive of assessment, effective May 2026. SEARCH SUMMARY: https://peopledaily.digital/news/cs-ogamba-announces-ksh67k-annual-tvet-fee ; https://educationnews.co.ke/government-sets-uniform-annual-fee-for-tvet-programmes-at-ksh67189-starting-may-2026/embed/
- **Sigalagala National Polytechnic, 2026/2027 structure:** 67,189 a year, split Term 1 34,220 and Term 2 32,969. SEARCH SUMMARY via an aggregator: https://educationnewshub.co.ke/sigalagala-national-polytechnic-releases-2026-2027-fee-structure-see-the-amount-every-student-will-pay/ . Only one outlet was seen, so the term split is unconfirmed.
- **Before standardisation:** the Standard reported modular-curriculum TVET fees had risen from about 56,000 to 105,000 a year, a trainers' union figure. https://www.standardmedia.co.ke/business/amp/education/article/2001540117/tvet-fees-double-to-sh105000-tutors-warn-of-dropouts-low-enrollment (SEARCH SUMMARY)
- **SCFM:** the only cluster schedule reported is the 2025 one (Kenyans.co.ke, https://kenyans.co.ke/news/114735-govt-slashes-public-university-fees-part-higher-education-reforms , SEARCH SUMMARY). A Nation report on 2026/27 freshers refers to a funding gap (https://nation.africa/kenya/news/education/more-freshers-less-money-why-parents-face-higher-varsity-costs-amid-sh74bn-funding-gap-11113974 , SEARCH SUMMARY, not read in full) and gives no new cluster figures.

### Inferences
- Njia's 67,189 and its SCFM ranges remain current as far as anything reachable shows.

### Gaps
- No Ministry circular was read for either.
- The Nation "higher varsity costs" article was not read in full. It may describe a 2026/27 change in household share (for example, delayed disbursement shifting cost to parents) and is worth one direct read.
- TEFA's effect on these instruments (enacted December 2026, commencement pending) is not reflected in any fee document seen.
