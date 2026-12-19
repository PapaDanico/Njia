# Slice D: private colleges, fee sweep notes (18 December 2026)

Records: 75 across 27 institutions. Matched in `D_private_colleges_findings.json`: 27 records
at 11 institutions. Every match was read in full from the institution's own domain (HTML, a
PDF, or the site's own JSON or JavaScript bundle). No archive, proxy or cache service was used.

**Strength of the matches.** Fifteen are clean: the same award, a stated period, and what the
fee covers. The other twelve carry a caveat in their `remark`:
- **St Kizito (5):** no period is stated.
- **KBTC (4):** the site says "per term" on one page and "per semester" on another.
- **KRCTI c367, NIBS c067, KQ c362:** the award name differs from the Njia record.

The orchestrator should decide on those twelve, not treat them as clean.

## Matched

### AIC Kijabe College of Health Sciences: c1084, c1449
- Source: https://kchs.ac.ke/admissions/fees, read in full.
- The table says: "All fees shown are tuition only and are charged per semester (6 months)."
- KRCHN: 65,000. Clinical Medicine and Surgery (KCMS): 65,000. Both are listed as 3.0 years.
- Conflicts with Njia:
  - Njia records the KRCHN at 42 months; the college lists 3.0 years.
  - Njia's earlier note reported 56,000 a semester; the site now says 65,000.
- A businessradar blog (third party) also gives 65,000.

### Drone Space: c1424
- Source: https://dronespace.co.ke/ (homepage, December 2026 intake banner).
- "Course Fee: Ksh. 136,000 (excl. medical & exam fees)". One week of theory and one of practical.

### ADMI: c1432, c1511, c1512, c1513 matched; c1514 not matched
- Source: each course page at https://admi.africa/courses/<slug>. admi.ac.ke now redirects to admi.africa.
- Each page carries a header of "100,000 Per Semester", a spec line of "Tuition Fees KES 100,000 per semester", and structured data with priceValidUntil 2027-01-01.
- **c1514, Graphic Design, is a conflict and was not matched.** The same page says "Tuition Fees KES 100,000 per semester" and, in its FAQ, "Tuition is KES 85,000 per semester". Both readings are reported; neither is picked.
- The 85,000 that appears on the Music and Sound pages is the Foundation Certificate, not the diploma.

### Sagana TTI: c502–c506
- Source: https://saganatechnical.ac.ke/wp-content/uploads/2025/10/ARTISAN-FEES-STRUCTURE-1.pdf, read in full with pdftotext.
- **Per term:** Term 1 is 23,050 and Terms 2 and 3 are 16,950 each. Tuition is 8,000 of each term.
- **Extra:** boarding is 20,000 a term, and the KNEC exam fee is charged separately.
- **Scope:** the sheet names all five trades in the slice (plus plumbing).
- **Date:** the PDF was created on 2 Nov 2023 and uploaded in Oct 2025. It is the sheet the Downloads page currently links.
- **Same page, also linked:** CRAFT, DIPLOMA and LEVEL-5 and -6 sheets (not needed for this slice). The LEVEL-4 sheet carries the same figures.

### Kenya Airways Pride Centre: c362 and c363 matched; c361 and c364 not matched
- Pride Stars pages are at https://www.kqpridecentre.com/en/courses/pride-stars/... All give a next intake of June 2027.
- **c363, Certificate in Flight Dispatch:** tuition 315,000. The college lists 9 months including attachment; Njia records 12.
- **c362:** the college's "Certificate In Airline Passenger Services" is 6 months (including a 3-month internship), with tuition 185,000, exam fee USD 420 and application 2,000. Its name differs from Njia's "Passenger Service and Ground Handling".
- **c361 (not matched):** Njia's record is a 12-month "Diploma in Cabin Crew Operations". KQ offers only a 3-month "Certificate In Airline Cabin Crew" at tuition 225,000, which is a different award. A 2018 blog gave 220,000 for that certificate.
- **c364 (not matched):** no 6-month AVSEC certificate is listed. Basic Aviation Security Initial is 11 days at USD 900, and Awareness is 2 days.
- The FAQ says the minimum entry for all courses is C-, and that fees can be paid in instalments.

### Carlile College (Church Army Africa): c1346
- Source: the Church Army Africa combined brochure, a 2-page PDF modified 25 Feb 2026: https://carlilecollege.churcharmyafrica.net/carlile/uploads/CHURCH%20ARMY%20AFRICA%20COMBINED%20BRONCHURE.pdf
- **Fees by programme:**
  - Certificate in Christian Mission: 1 year, D+, tuition 36,250 a semester.
  - Diploma in Christian Mission: 48,250 a semester.
  - All other School of Mission diplomas: 36,250 a semester.
- **Extra charges:** application 1,500 and student ID 500; hostel is separate.
- carlilecollege.ac.ke redirects to carlilecollege.churcharmyafrica.net/carlile/. Its `uploads/course_guide.pdf` link returns an HTML page, not a PDF.

### Kenya Baptist Theological College: c1561–c1564
- The site is a JavaScript single-page app, so the figures were read from its bundle `https://kbtc.ac.ke/assets/index-CrBooH5a.js`, which renders /fees and /academics.
- **Fees page, Diploma of Theology:**
  - Tuition 16,500.
  - IT 1,000, library 1,500, accommodation 1,000, meals 6,500.
  - "Total per term" 26,000.
- **Programme cards:** the same four diplomas show `cost:"Ksh 16,500/sem"`.
- **The unit word conflicts:** term on one page, semester on the other. The figure agrees.
- **Other programmes:** Certificate of Theology 11,000; Bachelor of Theology 18,000 tuition (27,000/sem on its card); Online Diploma 147,000 for the full programme.

### Kenya Institute of Management: c069 matched; c068 not matched
- **c069** source: https://kim.ac.ke/kimsom/courses/diploma-in-project-management-1544796316-u37kbeu
- **c069 fees by module:**
  - Module I: 30,000
  - Module II: 35,000
  - Module III: 35,000
  - Module IV (project and attachment): 10,000
- **c069 conflicts and caveats:**
  - KIM says 24 months; Njia records 12.
  - The page is undated, and its ID timestamp suggests it was created in Dec 2018.
  - The category listing prints "KES." with no figure.
- **c068 (CPA Foundation), not matched:** the CPA and KASNEB pages carry no figure.
- **Third-party readings, not used:**
  - educationnewshub gives "Fee 10,000/-" for the diploma, which is in fact only the Module IV line.
  - Jitimu (2024) gives modules of 3,000 / 35,000 / 35,000 / 10,000 for the Business Management diploma, which differs from the 30,000 Module I above.
- admissions.kim.ac.ke is a login and enquiry portal with no fees.

### NIBS: c067 (award caveat)
- **Fee:** "Business Management - Level 6 (CDACC)", 7 terms, tuition 19,000 a term.
  - Source: https://nibs.ac.ke/programmes/business-management-level-6-cdacc
- **One-off admission charges** (https://nibs.ac.ke/admissions):
  - registration 2,000, ID 400, maintenance 2,000
  - insurance 750, activity 500, library 1,000, internal exam 2,000
  - industrial mentorship fee of 10,000 for CDACC students
  - hostel 27,000
- **Award caveat:** the site files this programme under "Certificate", although KNQF Level 6 is the diploma tier. NIBS lists no programme named "Diploma in Business Management". Level 5 is a separate page, not read for a figure.

### Kenya Red Cross Training Institute: c367 (name caveat)
- **Fee:** https://krcti.ac.ke/academic-programmes lists "Certificate in Advanced Emergency Medical Technician", 12 months, "Fee KES 135,000". The detail page agrees; intakes are January, May and September. No period word is given.
- **Name caveat:** Njia's record is "Certificate in Emergency Medical Technician (Paramedic)", and earlier reported figures (90,000 a year, 115,000 total) differ.
- **Other programmes on the same page:**
  - Diploma in Paramedicine: 300,000, 24–30 months
  - Disaster Management diploma: 240,000
  - Health Care Assistant: 70,000
  - Fire Management: 60,000
  - Fire and Rescue L5: 120,000
  - EMR: 40,000
- **Licence status:** CLAUDE.md records KRCTI's TVETA licence as expired on 3 Nov 2026, so the card's licence line still applies.

### St Kizito VTI: c217–c221 (no period)
- **Source:** the site's own JSON at https://stkizito.ac.ke/api/public/programmes (records dated 2026-11-30), which feeds /programmes/<slug>.
- **Fees as listed:**
  - Carpentry and cabinet making: KSh 25,000
  - Plumbing and metal work: 25,000
  - Electrical installation and electronics: 30,000
  - Automotive technology: 25,000
  - ICT: 25,000
- **Caveats:**
  - The source gives no period (term, year or course).
  - The pages are programme families, not the artisan awards. They list CDACC Level 4 and 5 and NITA Grade III-I.
  - The `fee_structure` field is empty.
- **Downloads:** the only file is a January intake poster (OCR'd; no fees on it).

## Not matched, with what was tried

- **Harmonics Air Centre (c375):** https://www.harmonicsaircentre.com/fee-structure ("2025 / 2026 Academic Year") has two rows that could be this record:
  - "Aircraft Maintenance Engineering (Part-66)": 85,000 per semester
  - "Diploma in Aircraft Maintenance": 75,000 per semester
  The course pages don't settle which one is Njia's 30-month diploma. The maintenance page names a 1-year "Diploma in Aircraft Line Maintenance" and a 3-year "Higher Diploma in Aircraft Maintenance Engineering"; /courses/aircraft-maintenance-engineering is a "KAMEL B1/B2" diploma with no length. Both figures are reported; neither is picked. Other rows: KNEC Diploma in Aeronautical Engineering 60,000 a semester; Cabin Crew diploma 50,000 a semester (3 semesters); application fee 5,000.
- **College of Insurance (c431, c432, c1450):**
  - www.coi.ac.ke/academics/courses/ lists only application fees (1,000 each; course lengths CCI 1 year, COP 3 months, Diploma 2 years, "Jan 2026").
  - The site's own "More" links (/course/craft-course-in-insurance-cci/ and others) return a WordPress "Page not found"; WebFetch got 404.
  - A search summary says the CCI page lists compulsory charges totalling 6,250 (activity 1,000, personal accident 500, ID 250, exam registration 2,000, library 1,500 a semester). Those are not tuition and could not be read directly.
  - Finstock Evarsity (an affiliate) shows a CCI table totalling KES 65,000. That is a third party, so it is not used.
- **Baraka Agricultural College (c399–c402):** the diploma and certificate pages carry no fees. One search found nothing.
- **Don Bosco Boys Town (c197–c202):** donboscoboystown.org returns 403 to both curl and WebFetch. Searches found only "fees vary per programme, contact admissions".
- **CITC Nairobi (c203–c206) and CITC Mombasa (c207–c212, c1283):** citcmombasa.co.ke and citc.or.ke return 000 (no connection). Searches found no figure. (NITA's own centre fees surfaced and are a different institution.)
- **YMCA NTI Shauri Moyo (c213–c216):** www.ymca-nti.org returns 000. Search found nothing.
- **Kilifi Saidia College (c253, c254):** no website in the register, and kilifisaidia.ac.ke returns 000. Search returned other Kilifi VTCs only.
- **Tenwek (c1085, c1086):** the cohs, diploma and downloads pages carry no fees ("confirm current intake dates and fees with Admissions"). Search found nothing; the only lead is a 2020 application form.
- **Clive Irvine / PCEA Chogoria (c1087):** the site carries no fees. businessradar.co.ke (one outlet) gives Year 1 at 53,480 + 47,980 = 101,460 and Years 2–3 at 99,960 each. These are not corroborated, so they are not used.
- **Methodist College, Maua (c1088):** mchs.ac.ke's Fees.html shows only bank details, and its brochure PDF has no fees. Search found nothing.
- **PCEA Kikuyu (c1089):** the nursing-school page has no fees. Search found nothing.
- **Catherine McAuley / Mater (c1090):** the course page has no fees (intakes April and September). Search found nothing.
- **Manna Bible Institute (c1320–c1322):** the site and its sister domains have no fees. Search found nothing.
- **Moffat Bible College (c1323, c1324):**
  - /admissions/fees says "Contact Admissions for the current fees structure".
  - The 2027-28 application packet PDF (dated 27 May 2026) carries only the 500 admission fee and the sponsor terms.
- **TSMHS (c1451, c1452):**
  - Own domain: the fees policy says the schedule is sent on request after registering an account, so no figure is public.
  - businessradar.co.ke gives Diploma in Medical Laboratory Sciences 35,500 a term (9 terms) and Nutrition and Dietetics 32,000 a term (9 terms), "from January 2026". Two pages on one site count as one outlet, so these are not used.
- **KIM c068:** see above.
- **KUCCPS:** not used. statics.kuccps.net returns 403 and www.kuccps.ac.ke returns 000. CLAUDE.md also records that KUCCPS's diploma and certificate cost lists cover none of Njia's private colleges.

## Reachability, tested 18 Dec 2026

- **Answered (200):** nibs.ac.ke, kim.ac.ke, stkizito.ac.ke, kqpridecentre.com, krcti.ac.ke, harmonicsaircentre.com, barakaagricollege.ac.ke, coi.ac.ke, saganatechnical.ac.ke, kchs.ac.ke, tenwekhospitalcollege.ac.ke, pceachogoriahospital.org, mchs.ac.ke, pceakikuyuhospital.org, materkenya.org, mannabibleinstitute.org, moffatbiblecollege.org, carlilecollege.ac.ke, dronespace.co.ke, admi.africa, tsmhs.ac.ke, kbtc.ac.ke.
- **Refused (403):** donboscoboystown.org.
- **No connection (000):** citcmombasa.co.ke, citc.or.ke, ymca-nti.org, kilifisaidia.ac.ke.

## Verified social media

No official Facebook or Instagram fee posters were found for the uncovered institutions. Searches
aimed at Don Bosco and Tenwek posters returned only directories and news. The St Kizito intake
poster (on its own domain) was OCR'd and carries no fees.
