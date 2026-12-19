# Slice C, private universities: notes (18–19 Dec 2026)

`C_private_uni_findings.json` matches 92 records at 12 institutions. Daystar, Baraton and AKU were left out because the coordinator had already applied them; the Daystar and Baraton readings are recorded below. Every figure was read on the institution's own domain. Riara is the exception: it was read through a search summary of its own pages.

The rule is one figure per record, with its period stated. A rate is not multiplied out into a total; totals appear only where the source prints one (Umma, PUEA).

## Matched

**Umma.** Source: `umma.ac.ke/wp-content/uploads/2025/11/Bachelor-Fee-Structure-2.pdf`, labelled 2024/2025. It prints a whole-programme total over 8 trimesters:

| Programme | Total (Ksh) |
|---|---|
| BSc CS and BSc IT | 634,000 |
| BCom | 554,000 |
| BBM | 538,000 |
| BSc Nursing, direct entry | 1,066,200, plus clinicals of 15,000 × 4 |

- BEd (Arts): the 2025/26 PDF gives 445,000 and supersedes the 2024/25 figure of 424,000.
- Not in any bachelor schedule: c1254 Islamic Banking (only a diploma, DIBF, exists) and c1256 Community Health.

**PUEA.** The Sept 2025 PSSP schedules are scanned, so they were read by OCR.
- General undergraduate group (Theology, Psychology, Criminology, Mass comm, BBA, CS, BBIT, Hospitality and Tourism): "Total Programme cost" Ksh 436,000. This equals the sum of the eight printed semester totals.
- Education group: Ksh 408,000.
- OT: tuition 60,000 per trimester.
- Not matched, because the group does not name them: c1247 Safety and Security, c1248 Public Relations.

**Scott Christian.** `scott.ac.ke/admissions/tuition-fees/` gives regular-mode tuition of 72,700 (bachelor's), 40,300 (diploma) and 38,500 (certificate).
- Conflict on the period: the page heads the table "per academic year", but the bachelor online figure is marked "(6 Units)" and Njia earlier read 72,700 as per semester. Both readings are reported; ask the university.

**Kenya Highlands.** "1st Years' Student Fees Structure 2026/2027", stamped 13 Jul 2026 and read by OCR.
- Most bachelor's degrees: 59,825 per semester (tuition 45,000 + admin 14,825).
- Computing degrees: 62,825.
- BSc Nursing (direct entry): 87,717 per trimester.
- Not matched: c534 Bachelor of Library and Information Science (only a diploma is listed).

**Uzima.** `Revised-Fees-Structure-1-1.pdf`, which the site menu labels "Fees Structure 2024"; the PDF itself was created in June 2023. It gives yearly totals:

| Programme | Per year (Ksh) |
|---|---|
| MBChB | 535,700 |
| BSc Nursing | 274,300 |
| BSc Clinical Medicine | 274,300 |
| Microbiology | 238,300 |
| Diploma in Clinical Medicine and Surgery | 94,900 |
| Certificate in Health Records and IT | 67,500 |

- Not matched: c1230. The source row is "Health Systems Development" (198,600), but the record is "Health Systems Management", so the names differ.
- No counselling programmes appear (c1459, c1461).

**Zetech.** The fee table on `zetech.ac.ke/tuition-fees` gives tuition per semester.
- c1315 Nursing is listed at 122,500 "per semester" beside "12 Trimesters", a conflict on the page itself.
- Not matched: c1308 Journalism, Media and Digital Communication. The source has a separate "Bachelor of Journalism" and a separate "BSc Media and Digital Communication", both at 66,000.

**MKU.** News post `mku.ac.ke/affordable-fees-cost-of-studying-a-degree-course/`, dated 16 May 2023. It gives a fee per term by KUCCPS programme code. It is stale, and a "September 2023 revised fee" post exists whose content would not render.
- Not matched: c1170 BEd Early Childhood, c1171 Enterprise Computing and c1172 Information Science and Knowledge Management. The source has "BSc Information Science" at 55,500, which is a different title.

**CUEA.** The `cuea.edu/fees` page is script-rendered. The 2026/27 cohort PDFs were found through its `feeStructures` JS module, at `/cuea-uploads/fees/2026-2027/*.pdf`. Each gives a per-semester "Tuition & Administrative Fee".
- Philosophy: only the government-sponsored (HEF) schedule exists, at 65,000 a semester.

**AIU.** New Students 2026-27, approved July 2026. The BBA, Development Studies, Counselling Psychology and BEd group pays 92,500 a semester.
- Not matched: c1262 BSc CS (the source has "BSc ICT" at 94,700) and c1261 Communication, Translation and Linguistics.

**St Paul's.** SSP Undergraduate Programs, 2024/2025 (FS-01): 85,700 per semester. It is one schedule for all programmes and names none.

**Strathmore.** The SBS BCom page, modified 6 Nov 2025, lists:

| Mode | Ksh |
|---|---|
| Regular full-time | 1,458,474 |
| Regular full-time with International Module | 1,847,974 |
| Evening | 1,209,264 |
| CPA-exempt | 931,264 |
| ACCA-exempt | 940,150 |

- The period is not stated, but the size of the figures indicates the whole programme.
- Labels and figures sit in separate lists on the page and were aligned in order.
- `strathmore.edu` and `www.strathmore.edu` do not answer (000), so the BBIT, engineering, hospitality, actuarial, ACCA/CPA and cyber security fees are not found.

**Riara.** A search summary of its courses page and the January 2025 brochure gives LLB 136,300 and BSc CS 103,600 per semester.
- Conflict: the CS brochure says 9 semesters and the courses page says 8.
- The brochure PDF returned HTML to curl.

## Applied by the coordinator, for the record

- **Daystar:** Infospot of 27 Aug 2026, 2026/27, per trimester.

  | Programme | Per trimester (Ksh) |
  |---|---|
  | Degree, Athi River | 112,900 (Nairobi campus 124,000) |
  | Nursing | 128,300 |
  | Education | 84,700 |

- **Baraton:** 2026-27, per semester. Art and Business: 80,800. Science and Technology: 89,400.
  - Not assigned, because the category is ambiguous: c529 BEd Science, c778 Agri-Business and c782 Hotel.

## Found but not matched

- **Gretsa.** The `/fees` JS data, labelled 2025/2026, gives "Undergraduate Degree (General)" at 67,000 a semester and "Range: KSh 67,000 – 72,000 depending on school", plus Health Sciences at 72,000. Because it is a range by school, it is not attached to any record.
- **PAC.** `FEE-CHARGES-SCHEDULE-2022-2023.xls` on pacuniversity.ac.ke contains USIU-style programme codes (APT, IST, Pharmacy) and an exchange rate, so it is not attributable to PAC. PAC's fees page lists only a PhD PDF.
- **IUK.** Both fee PDFs (2023/24) return 404.

## Not covered, and why

- **Host does not answer (000):** KCA, GLUK, KAG East, Strathmore main site.
- **Host answers 403/406:** USIU, ILU, Amref (amiu.ac.ke). Kabarak also answers 403, but its LLB was already applied.
- **Host answers but no fee document was found** (WP media and sitemap search, then pages): Africa Nazarene (FAQs only), KeMU, Tangaza, Lukenya, MUA, KWUST, TEAU. These have not had a WebSearch pass yet; it was cut short by the usage limit.
- **Remaining records in covered institutions:** listed above under each institution.
