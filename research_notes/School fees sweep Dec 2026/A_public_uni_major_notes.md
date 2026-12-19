# Slice A: major public universities. Notes, 18 December 2026

72 of the 265 records were matched, all from the institutions' own domains: KU 23, JKUAT 13, Chuka 12, MMUST 11, TU-K 7, MMU 6. Each finding is in `A_public_uni_major_findings.json`. Six institutions have no finding: UoN, Moi, Egerton, Maseno, Kisii, DeKUT. TUM's own figures are reported below only. No figure was put into a search query.

General points:
- Every amount is the university's **self-sponsored** (Module II / SSP) or published programme fee. Nothing here is the SCFM government-sponsored household share.
- **KUCCPS programme cost:** `statics.kuccps.net` returned HTTP 500 and 403 on 18 Dec 2026. Njia's `KUCCPS_YEAR1_COST` seam lists private universities only, so no KUCCPS per-programme cost was found for this slice.
- **Pattern worth knowing, but not used to fill any record:** KU's 2026/27 self-sponsored fees, MMUST's 26 May 2026 "programme costing" sheet and MMU's first-year totals share the same figures for similar programmes:
  - 139,636, 150,503/150,504, 193,800, 232,560, 259,200, 285,120, 288,000, 447,429 a year.
  - These look like the national programme-cost figures that the 2025 SCFM schedule is built on.
  - Never carry a figure from one institution to another.

## Kenyatta University: 23 matched
- **Source:** https://www.ku.ac.ke/programmes, read in full with curl. The site was redesigned and the old `/course/<slug>/` pages now 404.
  - Each programme shows "Academic year 2026/2027" and "Full Time; Fees KSh X, [Digital KSh Y,] Non East Africans KSh Z p.a.".
  - It does not say whether other charges are included.
- **Not matched, and why:**
  - c822 Communication and Media Technology: KU lists "BA in Communication and Media Studies" at 193,800. That is a different name.
  - c810 BSc Nursing: KU lists "BSc in Nursing and Public Health" at 288,000. Is that the same award? Unconfirmed.
  - c825 Public Health: KU lists Population Health, Community Health and Health Promotion at 261,630 each, but no "Public Health".
  - c1520 BSc Real Estate: KU lists "Bachelor of Real Estate Management" at 259,200. Name differs.
  - c1516 Exercise and Sports Science: not listed. "Recreation and Sports Management" is 193,800, a different award.
  - c1428 and c1429, Hearing Health: not on the page.
- **Other KU rates, not used:** Digital/ODEL rates are lower, e.g. BEd Science Digital 193,800. Non-East African rates are about 20% higher. KU diplomas are 75,248–82,748 a year; certificates 60,449–84,507.

## JKUAT: 13 matched (undated pages)
- **Source:** programme pages under https://www.jkuat.ac.ke/<slug>/, listed from https://www.jkuat.ac.ke/programmes-bachelor/. curl gets 000 from this host, so the pages were read through WebFetch.
  - Each says "Tuition fees per academic year: Kshs X".
  - **No page carries a date.** The footer says "© 2024".
  - The Karen campus has a dated 2025/26 single-programme PDF (BSc Revenue Administration: 96,100 + 101,200 = 197,300), which shows JKUAT does publish dated sheets. None was found for slice programmes.
- **Conflicts. Not written; both readings reported:**
  - c1140 BSc IT: `bachelor-of-science-information-technology/` says "Kshs. 164,137/=", and its words read "one hundred sixty four thousand nine hundred thirty seven" (164,937). `bachelor-of-science-in-information-technology/` says "Tuition fees first year: Kshs. 306,000/=". So there are three different readings.
  - c1541 Medical Biochemistry: the figure is "205, 009/=", but the words say "Two hundred and five thousand only" (205,000).
  - c1526 Physiotherapy: the figure is "258,762/=", but the words say "two hundred fifty eight thousand, seven hundred and two" (258,702).
  - c1544 Medical Social Work: the figure is "243,762/=", but the words say "two hundred forty three thousand, seven hundred and seventy two" (243,772).
  - c1284 Radiography: the 277,002 a year on `bachelor-of-radiography-81/` belongs to the **Upgrading Module (2.5 years, part-time)**, per the biomedical school page `school/biomedical/?page_id=17804`. The 4-year direct-entry programme shows no fee. Do not attach this figure to c1284.
- **Name differs (not matched):**
  - c1134 BSc Nursing: the page "Bachelor of Nursing" shows 320,061 a year, 4 years.
  - c1535 Clinical Medicine and Community Health: the page "BSc. Clinical Medicine" shows 322,911 a year, 4 years.
- **Range only:** c054 Actuarial and c1139 Biotechnology. Both pages say "Ranges between Kshs. 130,000/= and Kshs. 160,000/=". A range is not a fee.
- **No fee on page:** c1133 MBChB, c1130 EEE.
- **Not checked:** c1543 Health Information Management. The page JKUAT lists is "Health Records and Information Management", a different name.

## Chuka University: 12 matched
- **Source:** the self-sponsored advert at https://www.chuka.ac.ke/storage/2026/07/CU-Advert-May-2026-F-1-1_compressed.pdf, "Issued Date: July, 2026", column "TUITION FEES ONLY". The May 2026 issue gives the same figures.
- **Not matched:**
  - c559 Animal Science and Animal Health: the advert has "BSc Animal Science" and "BSc Animal Health Production", 55,000 each. Neither name is Njia's.
  - c561 Horticulture and Crop Protection: the advert has "BSc Horticulture" and "BSc Crop Protection and Management", 55,000 each.
- **Other figures in the advert:** BSc Nursing (Upgrading) 58,000 a trimester; LLB 74,300 a semester; diplomas 35,000 a semester.

## MMUST: 11 matched
- **Source:** https://mmust.ac.ke/wp-content/uploads/2026/05/Programme-costing-26.5.2026.pdf. "Programme costing", Registrar (Academic Affairs), file dated 26 May 2026, giving "Fee per semester" and "Total fees per year".
  - It is a **programme cost** sheet. It does not say "self-sponsored".
  - Njia already notes, in CLAUDE.md, that its SCFM ranges are 10% and 40% of this cost.
- **Stale:** MMUST's page of "Privately Sponsored Students Fee Structures" (https://mmust.ac.ke/undergraduate-fee-structures/) links to `oldsite.mmust.ac.ke/.../School-of-*-Fees-Structure.pdf`. All of them are titled **2018/2019** (e.g. BSc Nursing 70,000 × 3 = 210,000 a year). Not used.
- **Not matched:** c1152 Environmental Management and Conservation, c1148 Peace and Conflict Studies, c1153 Public Health, c055 Diploma in Statistics. None is on the costing sheet.

## Multimedia University: 6 matched
- **Source:** self-sponsored first-year fee sheets linked from https://www.mmu.ac.ke/fee-structure/. They are scanned images, so they were OCR'd with tesseract at 300 dpi. The figures read cleanly.
- **Conflict (c1124, Applied Optics and Lasers):** the single sheet `SSP_FOST_BSc-Applied-Optics-and-Lasers.pdf` and page 1 of `FOST-Fee-Structure-1.pdf` give tuition of 151,000 (total 194,400). Page 3 of the same FOST file lists Applied Optics in the 189,160 group (total 232,560). Not written.
- **Not matched:**
  - c1127 Procurement and Supply Chain: MMU's sheet names "Bachelor of Procurement and Logistics Management" (tuition 107,103 by OCR, partly garbled; total 150,503).
  - c1126 Mathematics and Computer Science: not on any sheet.
  - c019 Diploma Data Science: not on the sheets read.
  - c010 Diploma in Film Production: the sheet names "Diploma in Film Production & Animation", tuition 62,200 and total 90,000 for two terms. Name differs, so this is a possible match only.

## TU-K: 7 matched
- **Source:** the online application portal, `https://intake.tukenya.ac.ke/index.php?prog=<id>&r=courseApplication%2Fdefault%2Fhome`, read with curl.
  - Each page has "Approx. Fees - Day time/Integrated (Applies to those joining with K.C.S.E)", by semester, from Feb 2026.
  - Recorded as the Year 1 Semester 1 amount, with Semester 2 in the remark.
- **Not matched:**
  - c1115 Real Estate and Property Management: prog 314 says "Currently not available/coming soon".
  - c014 Diploma in Supply Chain Management: the nearest is prog 60, "Diploma in Procurement and Supply Chain Management", also "not available".
  - c007 Certificate in Journalism: not found in the portal list.
- **Not useful:** the September 2026 intake advert (`tuk-september-intake-advert-2026-080726-2-1.pdf`) carries no tuition figures.

## TUM: figures found but stale. Not written.
- **Source:** https://www.tum.ac.ke/downloads?cat=12, "KUCCPS/SSP Fee Structures 2024/2025". Each sheet is titled "FEE STRUCTURE FOR DEGREE PROGRAMMES FOR KUCCPS PLACED STUDENTS FOR 2024/2025 INTAKE".
  - These predate the September 2025 national fee schedule and are labelled for KUCCPS-placed students.
- **Per-semester figures in those sheets:**
  - BSc Civil, Mechanical and EEE Engineering: 168,300.
  - BTech Marine Engineering (Njia's c859 says BSc Marine Engineering): 168,300.
  - BSc Computer Science: 153,000. BSc IT: 122,400.
  - BSc Environmental Health Sciences (Public Health), Bachelor of Medical Laboratory Sciences, BSc Community Health, BSc Marine Resource Management: 137,700 each.
  - BCom and BBA: 91,800.
  - BSc Information Science, BSc Tourism Management, BTech Hospitality Management: 102,000.
  - Architecture: 183,600.
- **No 2025/26 or 2026/27 SSP sheet found** on tum.ac.ke.

## University of Nairobi: not covered (only a 2021/22 schedule)
- **Access:** www.uonbi.ac.ke gives curl 000, but WebFetch works.
- **The only schedule:** https://www.uonbi.ac.ke/schedules-academic-fees says the schedules are for the **"August/September 2021/2022 Academic Year intake"**. Schedule II, the bachelor's fees (https://www.uonbi.ac.ke/sites/default/files/SCHEDULE-II-FEES-FOR-BACHELOR-PROGRAMMES.pdf), was created on 24 May 2021. Annual fees in it:
  - MBChB 600,000; BDS 576,000; BVM 468,000; Pharmacy 450,000.
  - Architecture Part 2: 432,000; Part 1: 360,000.
  - Civil/EEE/Mechanical/Geospatial/Biosystems Engineering and Quantity Surveying: 396,000.
  - Real Estate, BA Planning, Computer Science: 360,000.
  - Agriculture group, Food Science, Medical Laboratory, Nursing: 324,000.
  - Industrial/Analytical Chemistry, Astronomy, Microprocessor Technology, Geology, Meteorology, BEd (Science), Biochemistry, Microbiology, Statistics, Actuarial Science: 288,000.
  - Biology, Chemistry, Mathematics: 264,000.
  - Travel and Tourism, Hospitality, Journalism, Interior Design: 240,000.
  - BCom, Finance and Accounting, LLB, Economics, BEd (Arts): 216,000.
- **Effect on Njia's cards:** Njia already reports the MBChB, LLB, BCom and Civil Engineering figures from this schedule on four UoN cards as "undated". **They are 2021/22**, and those cards should now say so.
- **Not usable:** UoN department pages give per-programme Module II figures, but they are older still, e.g. BEd (ICT) Year 1 at 167,500 a year.

## Moi University: not covered
- **Access:** curl 000 for www.mu.ac.ke. WebFetch returned 503 for the 2024/25 PSSP advert at `oldsite.mu.ac.ke/images/Announcements/2024/March/PSSP_advert_2024_2025_FINAL.pdf`.
- **Programme pages:** the LLB page says fees "vary depending on the mode of admission" and points to an official structure, which was not found.
- **Not covered:** all 33 records.

## Egerton University: not covered (host returns 403)
- **Access:** every egerton.ac.ke PDF returns **HTTP 403 Forbidden** to both curl (including with a browser user-agent) and WebFetch. Hosts tried: www, bare domain, stage2, ntc.
- **Files that exist but could not be read:**
  - `approved_fees_2024_final_28_2_2024-bachelors-diplomas_2024.pdf`, effective 2023/24.
  - `REVISED FEES STRUCTURE/final fee structure regular.pdf`, which is 2025-26 but for "regular" (government-sponsored) students.
  - `detailed_fee_structure.pdf`.
- **Search summaries only:**
  - An undated Nakuru Town Campus flyer (`ntc.egerton.ac.ke/images/egerton_university/forms/programmes.pdf`) gives BSc Nursing (Pre-Service) at "Ksh. 200,000 Per Academic Year".
  - The in-service nursing page gives 180,000 a year.
  - The 2023/24 structure gives Community Development at 90,000 a semester.
  - eCampus courses are 5,900 per course unit.
  - None is dated to 2025/26, so none was written. c1104 could take the 200,000 if a dated source confirms it.

## Maseno University: not covered
- **Access:** virtual.maseno.ac.ke/fee.html, the page linking the "Self Sponsored Bachelor of Pharmacy" and "Self Sponsored MBChB" files, returned 503 to WebFetch, and curl got no response.
- **What is on maseno.ac.ke:**
  - The LLB programme page links an SSP fee PDF in `2023-04` (the 2022/23 May intake). It is a scanned image with no text.
  - The July 2024 brochure says to "visit the website" for fees and gives none.
  - The July 2025 new-student information has accommodation (14,000 and 24,000 a year) and medical (2,500) only.

## Kisii University: not covered
- **Access:** kisiiuniversity.ac.ke gives curl 000.
- **Programme list:** https://digital.kisiiuniversity.ac.ke/academic/programmes (WebFetch) shows **"Will be updated soon"** in the tuition field for all 117 bachelor's programmes.
- **Older files:** per-programme fee PDFs exist at `kisiiuniversity.ac.ke/node/66`, undated and not readable from here.

## DeKUT: not covered
- **Access:** dkut.ac.ke answers.
- **Nothing published:** no self-sponsored tuition figure was found on its domain. The application forms give only application fees (1,000 for a degree). `admissions.dkut.ac.ke/site/download?file=undergraduate` returned HTML, not the PDF.
