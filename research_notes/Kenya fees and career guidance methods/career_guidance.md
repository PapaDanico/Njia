# Career selection and preparation methods: what the evidence says, and what Njia can adopt honestly

Researched 18 December 2026. About 18 tool calls. Labels: **[full]** means I read or extracted the primary document myself. **[summary]** means the claim comes from a search-result summary or a secondary page, not the original. Nothing in the repository was edited except this file.

What Njia already does and has already ruled out, read from the repo on 18 Dec 2026:
- `js/discover.js`: the Four Elements scoring is fixed arithmetic. Seven clusters, per-question weights, ties reported as ties, the margin shown, free text never scored.
- `/diagnostic/`: says "not a validated psychological test", cites Rounds & Tracey and Morgan & de Bruin, and links to O*NET rather than copying it.
- `/pathways/`: CBE facts are given only as reported by outlets, and placement weights are not quoted.

## 1. Effective ingredients of career interventions, and which a self-guided web tool can deliver

### Takeaway
The best-replicated finding is Brown & Ryan Krane's five "critical ingredients": written exercises, individualised interpretation and feedback, world-of-work information, modelling, and building support. Effects rose with each ingredient added. A static offline tool can deliver three of the five well (written exercises, interpretation, world-of-work information) and one partly (support, by prompting a conversation with a parent or teacher). OECD longitudinal work adds that what teenagers *do* to explore work predicts adult outcomes better than any test result.

### Cited Findings
- The five ingredients are workbooks or written exercises, individualised interpretation and feedback, world-of-work information, modelling, and attention to building support. Studies with none of them averaged an effect of .22; with one, two and three ingredients the averages were .45, .61 and .99. No study had more than three. — [summary] [Career Vision summary](https://careervision.org/critical-ingredients-career-interventions/) (undated); the same five are listed in a [Taylor & Francis chapter](https://www.taylorfrancis.com/books/9781315714769/chapters/10.4324/9781315714769-3) [summary]. Original: Brown & Ryan Krane (2000), Handbook of Counseling Psychology; follow-up Brown et al. (2003), J. Vocational Behavior. I did not read either original, so **the .22/.45/.61/.99 figures are secondary and should be checked before quoting**.
- Brown et al. (2003) coded 62 intervention studies and identified 18 components. — [summary] [FSU / IDEALS search results](https://www.ideals.illinois.edu/items/16881/bitstreams/60599/data.pdf)
- NCDA guidance says the five were confirmed by Whiston et al. — [summary] [NCDA](https://ncda.org/aws/NCDA/pt/sd/news_article/436070/_PARENT/CC_layout_details/false)
- Whiston, Li, Mitts & Wright, "Effectiveness of career choice interventions: a meta-analytic replication and extension", June 2017. — [summary] [EconBiz record](https://econbiz.de/Record/effectiveness-of-career-choice-interventions-a-meta-analytic-replication-and-extension-whiston-susan/10011720945)
- A secondary citation says Whiston et al. 2017 found three critical elements: counsellor support, values clarification and psycho-educational interventions. — [summary] search result, no primary seen. **Unverified.**
- A Frontiers review says the 2017 meta-analysis found larger effects on career decision-making self-efficacy. — [summary] [PMC11650720](https://pmc.ncbi.nlm.nih.gov/articles/PMC11650720). No numeric effect size was found.
- Older meta-analyses (Oliver & Spokane 1988; Whiston, Sexton & Lasoff 1998) found career interventions moderately to very effective. Career classes and individual counselling were the most effective; the largest effect, d = .79, was among middle-school students. — [summary] search results (Sage encyclopedia; FSU). Self-directed and computer-only interventions are commonly reported as less effective than counsellor-involved ones, but I **did not find** a primary figure for that this session.
- OECD Career Readiness project: across longitudinal data from 8 countries (Working Paper No. 258, EDU/WKP(2021)15), teenagers who "explore, experience and think about their futures in work" later had lower unemployment, higher wages and more career satisfaction. There is international support for **11 of 14** candidate indicators. — [summary] [OECD publication page](https://www.oecd.org/en/publications/indicators-of-teenage-career-readiness_cec854f8-en.html). The working-paper PDF returned HTTP 403, so **I could not get the list of the 11 indicators**. OECD has separate policy briefs on job shadowing and on career talks. — [summary] [OECD career readiness resources](https://search.oecd.org/education/career-readiness/resources)
- An earlier OECD paper (EDU/WKP(2020)29, "Career Ready?") found career readiness varies especially with disadvantage. — [summary] [OECD](https://one.oecd.org/document/EDU/WKP(2020)29/en/pdf)

### Inferences
- **Each Brown & Ryan Krane ingredient, and how Njia could deliver it:**
  - *Written exercises*: Njia already has them (`id_5`, `ho_2`, the Odyssey plan). Keep them, and consider a short "what I learnt / what I'll ask" worksheet at the end of the report.
  - *Individualised interpretation*: the "why this result" rows and the margin. That is the honest offline version. The risk is that the interpretation reads as a verdict, so keep the current hedging.
  - *World-of-work information*: Njia's catalogue, fees and funding are its strongest asset under this ingredient.
  - *Modelling*: weakest offline. Short sourced profiles of real routes would serve ("KMTC certificate → diploma → work", built from catalogue ladders), but invented testimonials must never be used.
  - *Building support*: a printable "talk this through with…" sheet with questions for a parent, teacher or bursary committee. Njia's print report already partly does this.
- Because effects compound, the method improves most by adding the missing ingredients around the questionnaire, not by making the questionnaire more precise.
- OECD's finding points at *behaviours*: talks, visits, job shadowing, part-time work. Njia cannot provide these, but it can prompt them. One example is a checklist: "before applying, speak to one person doing this job; visit one campus."

### Gaps
- The exact list of 11 OECD indicators, which were unsupported, and their effect sizes (403 on the PDF).
- Primary effect sizes for Whiston et al. 2017, and whether self-directed online tools work as well as counselling.
- I found no RCT of a self-guided career web tool in sub-Saharan Africa.

## 2. Free, openly licensed interest and values instruments, their licences, and African validation

### Takeaway
Free instruments exist, but "free" is not the same as "public domain". O*NET's Interest Profiler Short Form and Mini-IP can be copied unmodified under CC BY-ND 4.0, and modifying them needs a separate developer licence. Rounds' RIASEC Markers and Basic Interest Markers are distributed free but copyrighted by their authors. No Kenyan validation exists for any of them. African evidence on the Holland structure is mixed to promising: Ghanaian university students support the circumplex, and South Africa has built its own inventory.

### Cited Findings
- O*NET Career Exploration Tools licence. Option 1: copy without modification under CC BY-ND 4.0, with attribution to the US DOL/ETA. Option 2: modify or extend under the O*NET Tools Developer License. Users are also bound by a "Special Notice: User's Agreement". The Short Form and Mini-IP are current; the Long Form, Computerized IP and Work Importance Profiler are retired. — [summary] [O*NET licence](https://www.onetcenter.org/license_tools.html), [IP page](https://www.onetcenter.org/IP.html), [Developer licence](https://onetcenter.org/license_toolsdev.html). This matches Njia's existing ruling.
- The RIASEC Markers (Armstrong, Allison & Rounds) are brief scales built from O*NET Interest Profiler items and job titles, made because commercial measures are long and copyrighted. The Basic Interest Markers (Liao, Armstrong & Rounds 2008, JVB) are 31 scales and 337 items. The WSU permissions page says the BIMs are copyrighted by the authors, so "public domain" describes free availability, not a waiver. — [summary] [WSU CAW scales](https://labs.wsu.edu/caw/scales/), [Liao et al. 2008 PDF](https://labs.wsu.edu/caw/documents/2023/09/liao_et_al_jvb_2008.pdf), [Illinois Experts record](https://experts.illinois.edu/en/publications/development-and-initial-validation-of-brief-public-domain-riasec-/). **The licence terms for RIASEC Markers were not confirmed from a primary page.**
- Morgan & de Bruin (2018), "Structural validity of Holland's circumplex model of vocational personality types in Africa", J. Career Assessment 26(2), 275–290, doi 10.1177/1069072717714549. — [summary] search result. **The "28 countries" figure on Njia's `/diagnostic/` page was not confirmed this session**; the abstract was not reached. Re-check it.
- The African Career Interest Inventory was tested on 617 Ghanaian university students, and its circumplex structure was supported. — [summary] search result citing [Springer](https://link.springer.com/10.1007/s10775-021-09499-8). The sample is university students, not school-leavers.
- The South African Career Interest Inventory (SACII, Morgan et al.) was built to replace outdated local measures, with promising reliability in diverse South African samples. Du Toit & de Bruin (2002) found a significant but poor fit of the hexagon. — [summary] [JVR Psychometrics blog](https://jvrpsychometrics.co.za/blog/are-vocational-interests-valid-in-south-africa), [Springer](https://link.springer.com/10.1007/s10775-019-09387-2)
- Kenya's own policy notes that counsellors are trained "with emphasis on psychometric testing and assessment" but with "little or no attention paid to career guidance competencies including labour market structures". There is no specific framework for career counsellors. — [full] National Policy Framework for Career Guidance in Kenya 2023, §2.6.2 ([PDF](https://www.kstvet.ac.ke/wp-content/uploads/2025/03/National-Policy-Framework-on-Career-Guidance-in-Kenya-2023.pdf))

### Inferences
- **The honest options for Njia have not changed:**
  - (a) keep its own unvalidated questionnaire, labelled as such (current);
  - (b) link to the O*NET IP (current);
  - (c) embed the O*NET Mini-IP *verbatim* under CC BY-ND, with attribution. It would still be US-normed and unvalidated in Kenya, and it could not be translated or adapted without the developer licence;
  - (d) build on the Rounds markers once their licence is confirmed in writing.
  No option yields a "validated for Kenya" claim.
- Values clarification has some support as an ingredient (the secondary Whiston 2017 citation). A values card-sort is cheap, needs no licence if self-built, and makes no psychometric claim. It could be added as an exercise rather than a score.
- The strongest honest framing is the one already used: the tool is a structured conversation starter. Its value comes from the ingredients around it, not its measurement precision.

### Gaps
- No Kenyan validation study of any interest inventory was found, which matches Njia's earlier finding.
- The current IPIP-specific RIASEC item set and its licence were not confirmed.
- No openly licensed *values* instrument with African validation was found.

## 3. Kenya: official framework and materials, current as of December 2026

### Takeaway
The governing document is the **National Policy Framework for Career Guidance in Kenya (2023)**, from the Ministry of Labour and Social Protection (State Department for Labour and Skills Development), not the Ministry of Education. It names weak ICT integration, no national career-information website, no Kiswahili career information and inaccessible labour-market information as key problems. These are gaps a free offline tool like Njia addresses directly. KUCCPS's career work is outreach (talks, conferences, bulletins). For CBE, senior-school pathway selection runs on a Ministry digital system, and the official guideline text was not reached.

### Cited Findings (policy document [full], extracted locally from the KSTVET-hosted PDF, 56 pages)
- Foreword signed by Cabinet Secretary Florence K. Bore, Ministry of Labour and Social Protection. Developed by the State Department for Labour and Skills Development under Executive Order No. 2 of 2023. Five thematic areas: "governance and management, career education, career counselling, career information and career guidance practitioners." Cites ILO R195-2004 and C142-1975. — [full] [PDF](https://www.kstvet.ac.ke/wp-content/uploads/2025/03/National-Policy-Framework-on-Career-Guidance-in-Kenya-2023.pdf); also [KIPPRA repository](https://repository.kippra.or.ke/handle/123456789/5062)
- Approval date given as 13 December 2023 — [summary] a Machakos University career information brief, March 2026 ([PDF](https://careerservices.mksu.ac.ke/wp-content/uploads/2026/05/CAREER-INFORMATION-BRIEF-MARCH-2026.pdf)). Only one source; not checked in the policy itself.
- Definitions: "Career counselling helps individuals explore their interests, aspirations, aptitudes, personality, skills and competencies; and links them to career information…". Career information "includes information on learning opportunities, labour market information and skills needs anticipation." — [full] §1
- Offices of Career Services (OCS): 57 of 2,204 tertiary institutions have one (universities 19/68, national polytechnics 7/12, TVCs 21/985, VTCs 10/1,139; Ministry of Education 2022). "OCSs are yet to be established in basic education." Of those 57, 36 run career education, and **only 2 (3.5%) had access to labour market information**. — [full] §2.3.1, §2.5.1, Table 2, Fig. 2
- "Career guidance is provided largely through the face-to-face model… services cannot be accessed out of standard office hours." Key issues include "Mobile phones need to be used to expand career guidance access." — [full] §2.2.7
- Key issues for career information: "Lack of a national career information website", "Inadequate career information in Kiswahili", "Labour market information is not simplified for use by the youth." — [full] §2.5
- Policy actions: "Develop a national career information website"; "Provide career information in the national languages"; "Provide paper-based career information for people that do not have access to digital technology"; "Simplify labour market information for use by the youth"; braille and assistive-device formats; "Develop and enforce national quality standards for career information management." — [full] §3.11.1–3.11.4
- Career booklets have been developed by KNEC and KUCCPS. KLMIS "has been established to provide information on current jobs… top occupations per quarter, skills supply and demand, training institutions and programmes…" — [full] §2.5.1
- Access to career education is held back by "negative attitudes of parents/guardians towards career education" and "negative media coverage of the career prospects related to university education" (OCS M&E Report 2021). — [full] §2.3.1
- The National Guidelines on Career Guidance require quarterly reporting by education and training institutions and public employment agencies. — [summary] [labour.go.ke career guidance reporting](https://www.labour.go.ke/index.php/career-guidance-reporting); guidelines PDF hosted at [TU-K](https://www.tukenya.ac.ke/images/2025/National%20Guidelines%20on%20Career%20Guidance%20in%20Kenya.pdf) (not read).
- Brookings (Irene Muinde, 18 Sep 2026) says provision remains "weak and uneven in practice" and that a gap "remains between policy and practice". It cites OECD data that two in five 15-year-olds report no clear career plans. It presents no Kenyan evidence on what works. — [full] [Brookings](https://www.brookings.edu/articles/career-guidance-school-to-work-transitions-kenya/)
- KUCCPS runs a career guidance outreach programme (officers in schools, career days) and joint sessions with KCB Foundation from 19 Feb 2026 in Mombasa. It held a career conference at KICC on 28 Jan 2026 and is reported to be planning "a structured career guidance programme" for CBE learners. The Standard, 29 Jan 2026, is paywalled after the intro and names the CEO inconsistently ("Agness" in the caption, "Mercy" in the tags). — [summary] [kuccps.net node/242](https://kuccps.net/node/242), [The Standard](https://www.standardmedia.co.ke/education/article/2001539580/kuccps-eye-schools-for-early-career-guidance-ahead-of-placements) [partial full]
- KUCCPS publishes career bulletins, including "Story za Careers" (July 2026), which suggests Kiswahili-flavoured career content. — [summary] [kuccps.net PDF](https://kuccps.net/sites/default/files/2026-08/Story%20za%20Careers%20JUL2026.pdf) (not opened)
- **CBE Grade 9 → 10 pathway selection** (all [summary], news only):
  - Head teachers select a pathway per learner on a Ministry automated system (the "Grade 10 School and Career Pathway Selection System"), choosing 12 schools across 4 clusters. ([Nation](https://nation.africa/kenya/news/education/senior-school-guidelines-and-selection-pathways-released--5073994))
  - Four compulsory subjects, plus three chosen by pathway and "career interests, aptitude".
  - Reported placement weights: 20% KPSEA, 20% school-based assessment and 60% KJSEA (The Standard). Njia already declines to quote these.
  - A Ministry sensitisation campaign was run.
  - Experts dispute whether 14–15-year-olds can choose this early; a 2026 UNESCO Kenya journal article is critical. ([UNESCO KNATCOM journal](https://journals.unesco.go.ke/index.php/jknatcom/article/download/575/303/742))
  - The official portal, selection.education.go.ke, returned HTTP 503 on 18 Dec 2026.
- **KNQA levels:** not researched further this session. `/pathways/` already cites KNQA for the ten levels, and the per-qualification level mapping is still unpublished per CLAUDE.md.

### Inferences
- Njia maps closely onto named policy actions: a career information site, simplified LMI for youth, mobile access, paper-based (printable) information, and national-language content. That fit is worth stating on `/docs/` for funders, phrased as "addresses issues the 2023 policy names", never as endorsement.
- **Kiswahili** is a named policy gap and a concrete, defensible methodology improvement, at least for the questionnaire and the report.
- The policy's own complaint that counselling leans on psychometric testing while neglecting labour markets supports Njia's emphasis on courses, fees and funding over a test score.
- For CBE learners, the defensible addition is a pathway-to-subject-requirements checker, built from published course subject requirements rather than placement weights.

### Gaps
- Official text of the Ministry's CBE pathway selection guidelines (portal down; news only).
- Whether KUCCPS's structured CBE guidance programme includes any assessment instrument.
- Contents of the National Guidelines on Career Guidance (not read).

## 4. Career preparation: work exposure, LMI use, decision aids, presenting uncertainty and cost

### Takeaway
The international longitudinal evidence (OECD) favours real exposure: talks, visits, job shadowing. Experimental evidence from low- and middle-income countries shows that information about the returns to education changes behaviour cheaply, but only slightly on average, and individuals may over- or under-estimate returns. Presenting a figure honestly, with its provenance, is consistent with this evidence, and Njia's no-invented-figure rule is what makes its information intervention trustworthy.

### Cited Findings
- Jensen (Dominican Republic): eighth-grade boys underestimated the returns to completing secondary school. Telling them the measured returns raised schooling by about 0.2 years over four years. — [summary] [J-PAL](https://www.povertyactionlab.org/print/pdf/node/1727)
- Evans & Mendez Acosta (2024 working-paper meta-analysis, LMICs, about a dozen studies) found small but significant average effects of returns information, roughly 0.02–0.05 SD, cheap to deliver. Averages hide variation, and some people overestimate returns, which could reduce investment. Their set includes information on returns to different fields and colleges. — [summary] [IDB blog](https://blogs.iadb.org/educacion/en/?p=11004), [IDB](https://socialdigital.iadb.org/en/node/20586)
- OECD's separate policy briefs summarise evidence that teenage career talks and job shadowing are linked to better adult employment outcomes. — [summary] [OECD resources](https://search.oecd.org/education/career-readiness/resources). Effect sizes not obtained.
- Kenya's policy lists "Limited work-based learning opportunities" and "Weak education and training - industry linkages" as key issues for career education. — [full] §2.3.1
- Among employed K-YES respondents (Kenya Youth Employment and Skills), exactly half worked outside their field of training. The largest sectors were hospitality (21%), retail (16%) and agri-business (13%). — [summary] [Brookings 2017](https://www.brookings.edu/blog/future-development/2017/09/19/schools-dont-track-their-alumni-very-well-in-kenya-it-matters/amp)

### Inferences
- **Presenting cost and uncertainty:** the evidence supports showing real figures with their basis (Njia's five fee bases) rather than ranges invented for neatness. Pure information has small effects, so pairing figures with an action makes them count more; the action is ringing the registrar with the right question.
- **Work exposure prompts:** a short, sourced "before you apply" checklist (talk to a practitioner, visit the campus, check the regulator) operationalises the OECD exploration behaviours without Njia claiming to provide them.
- **Field mismatch (half work outside their field):** Njia should keep framing results as directions, not destinies. The same finding argues for showing ladders and transferable routes.
- **Decision aids:** I found no specific evidence on decision-aid formats (pros/cons grids, comparison tables) for school-leavers this session.

### Gaps
- Effect sizes for job shadowing and career talks (OECD briefs not opened).
- Evidence on how to present fee uncertainty to parents specifically; none found.
- Kenyan RCTs of career information. Field-specific returns information in Kenya was not found.

## 5. Labour-market information for Kenya: KNBS, KLMIS, graduate tracer studies with per-field outcomes

### Takeaway
KLMIS exists and in policy terms covers jobs, top occupations and skills supply and demand. The government now requires tertiary institutions to compute a **Graduate Employability Rate** from tracer studies. But no published per-field employment table from KLMIS or the Ministry was found. Per-field evidence exists only in scattered institution or study-level tracer reports (UoN engineering, Moi, K-YES). Njia's refusal to publish per-course employment rates remains correct.

### Cited Findings
- KLMIS description and the 3.5% LMI-access figure — [full] policy §2.5.1 (see section 3).
- Ministry of Labour: all tertiary institutions must compute a Graduate Employability Rate (GER = employed graduates in cohort ÷ cohort size × 100) from Graduate Tracer Studies, using a standardised questionnaire (employment status, job satisfaction, skills relevance) available via labour.go.ke and the Kenya Skills Hub. — [summary] April 2026 Career Information Brief on labour.go.ke ([URL](https://labour.go.ke/sites/default/files/2026-05/CAREER%20INFORMATION%20BRIEF%20APRIL%202026.pdf)), which returned **HTTP 404** when fetched. Not verified in the primary.
- Brookings (2017) says the ILO describes Kenya's LMI as "inconsistent, incomplete, and outdated". — [summary] [Brookings 2017](https://www.brookings.edu/blog/future-development/2017/09/19/schools-dont-track-their-alumni-very-well-in-kenya-it-matters/amp)
- An employer-perception study reports that only 25.3% of graduates find employment within six months. — [summary] search result. Source study not identified, so **do not quote it**.
- Institution tracer studies exist: University of Nairobi engineering graduates, 2021 ([PDF](https://geospatial.uonbi.ac.ke/sites/geospatial.uonbi.ac.ke/files/Tracer%20final%20good.pdf), not read), and a UCL author version of a Graduate Destinations Survey in Kenya ([UCL](https://discovery-pp.ucl.ac.uk/id/eprint/1546311/1/Graduate%20Destinations%20Survey%20in%20Kenya%2C%20author%20version.pdf), not read). — [summary]
- KNBS: no per-field graduate outcomes were found this session. CLAUDE.md records the Economic Survey and the TVET census (May–June 2026) as the national sources.

### Inferences
- The GER requirement means per-institution employability rates *may* start appearing on institution sites. Each would be institution-reported with its own method, so the most Njia could do is report them with source and cohort, never compare them across institutions or impute them per course.
- Watch for a national GER compilation by the Ministry of Labour or the Kenya Skills Hub. That would be the first defensible per-field source.

### Gaps
- No KLMIS per-field or per-occupation outcome table was found or read. The KLMIS site itself was not tested this session.
- The April 2026 brief is a 404 at the URL search returned. Re-search labour.go.ke for current Career Information Briefs.
- None of the tracer-study PDFs above were read; their per-field figures are unknown.

## Summary: what Njia could adopt, honestly, as a free, offline, no-account tool
1. **Add the missing critical ingredients around the questionnaire.** These are a short written reflection/action worksheet, a "talk it through" support sheet with questions for parents and teachers (building support), and sourced route examples from catalogue ladders (modelling, with no invented people). This is evidence-based (Brown & Ryan Krane; secondary figures, verify before quoting).
2. **Add a values card-sort as an exercise, not a score.** It can be self-built, needs no licence and makes no validity claim.
3. **Add exploration prompts** (talk to a practitioner, visit, check the regulator), which operationalise the OECD indicators.
4. **Kiswahili versions** of the questionnaire and report, which close a gap the 2023 policy names explicitly.
5. **Keep refusing per-course employment rates.** No per-field national LMI is published; the GER regime is a lead to watch.
6. **Optional:** embed the O*NET Mini-IP verbatim under CC BY-ND with attribution. It would stay unvalidated in Kenya and could not be translated or adapted. Linking, as now, is simpler and equally honest.
7. **Fix to check:** re-verify the "28 African countries" claim about Morgan & de Bruin (2018) on `/diagnostic/` against the abstract; this session could not confirm it.
