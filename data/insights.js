/* Njia — /insights/: what the national authorities report about Kenya.
 *
 * WHAT THIS FILE IS, AND WHAT IT IS NOT.
 *
 * Every other data file here describes Njia's own catalogue. This one does
 * not. It holds a small set of national figures (KNEC, KUCCPS, KNBS, the
 * Ministry of Education), each read from the publisher's own document or
 * corroborated by two independent outlets agreeing to the digit, and five
 * short briefs that stand on them. tools/build-insights.mjs renders the page;
 * tests/insights.test.js guards it.
 *
 * Research notes: research_notes/Platform audit December 2026/insights_evidence.md
 *
 * RULES.
 *
 * - A figure appears in a brief only as a {{stat_id}} placeholder. The
 *   generator substitutes the formatted value, so a paragraph cannot carry a
 *   number that is not in `stats`. The test bans raw thousands and percentages
 *   in paragraph text.
 * - `read: 'full'` means the publisher's own document (or a KNBS data table)
 *   was read. `read: 'summary'` means a search summary or news page, and then
 *   `corroborated_by` must name a second outlet that agrees to the digit.
 * - No derived totals. Where the notes give arithmetic (for example placed
 *   minus eligible), the prose says so in words or leaves it out.
 * - Where sources conflict, the primary figure is shown and the conflict goes
 *   in a caveat. Nothing is resolved by guessing.
 * - `checked` is the date the figure was last read. A guard fails once a
 *   figure is older than 180 days, because these perish.
 */

const KNEC_SPEECH = {
  source_name: 'Cabinet Secretary for Education, speech on the release of the 2025 KCSE results (9 January 2026)',
  source_url: 'https://www.education.go.ke/',
  publisher: 'Ministry of Education / KNEC'
};
const KUCCPS_SPEECH = {
  source_name: 'Cabinet Secretary for Education, speech on the release of 2026/27 KUCCPS placement results (8 July 2026)',
  source_url: 'https://kuccps.net/sites/default/files/2026-07/CS%20Speech%20-%202026%20Release%20of%20Placement%20Results.pdf',
  publisher: 'KUCCPS'
};
const KUCCPS_BULLETIN = {
  source_name: 'KUCCPS Bulletin, July 2026',
  source_url: 'https://kuccps.net/',
  publisher: 'KUCCPS'
};
const KNBS_ES = {
  source_name: 'Economic Survey 2026, Chapter 15 data tables (Table 15.19a and 15.19b, 15.22b, 15.13a)',
  source_url: 'https://www.knbs.or.ke/',
  publisher: 'Kenya National Bureau of Statistics (KNBS)'
};
const KNBS_ES_LABOUR = {
  source_name: 'Economic Survey 2026, Chapter 3 data tables (Table 3.1)',
  source_url: 'https://www.knbs.or.ke/',
  publisher: 'Kenya National Bureau of Statistics (KNBS)'
};
const KNBS_CPI = {
  source_name: 'Consumer Price Indices and Inflation Report, November 2026 (released 30 November 2026)',
  source_url: 'https://www.knbs.or.ke/',
  publisher: 'Kenya National Bureau of Statistics (KNBS)'
};
const KNBS_CENSUS = {
  source_name: '2026 Mapping and Census of TVET Institutions (published November 2026), as reported',
  source_url: 'https://www.knbs.or.ke/',
  publisher: 'Kenya National Bureau of Statistics (KNBS)'
};
const MOE_KJSEA = {
  source_name: 'Principal Secretary, statement on the KJSEA results and Grade 10 placement (21 December 2025)',
  source_url: 'https://www.education.go.ke/',
  publisher: 'Ministry of Education'
};

const CHECKED = '2026-12-12';
const s = (o) => Object.assign({ checked: CHECKED, corroborated_by: null }, o);

const INSIGHTS = {
  stats: [
    /* ---- KCSE 2025 and the 2026/27 placement ---- */
    s({ id: 'kcse_sat', value: 993226, unit: 'candidates', label: 'candidates sat KCSE', period: 'KCSE 2025',
        ...KNEC_SPEECH, read: 'full', corroborated_by: 'Citizen Digital; The Standard' }),
    s({ id: 'kcse_cplus', value: 270715, unit: 'candidates', label: 'reached a mean grade of C+ or above', period: 'KCSE 2025',
        ...KNEC_SPEECH, read: 'full', corroborated_by: 'The Standard; Citizen Digital' }),
    s({ id: 'kcse_cplus_share', value: 27.18, unit: '%', label: 'of candidates reached C+ or above', period: 'KCSE 2025',
        ...KNEC_SPEECH, read: 'full', corroborated_by: 'The Standard; Citizen Digital' }),
    s({ id: 'kcse_cminus', value: 507131, unit: 'candidates', label: 'reached C- or above', period: 'KCSE 2025',
        ...KNEC_SPEECH, read: 'full' }),
    s({ id: 'kuccps_eligible', value: 980535, unit: 'candidates', label: 'eligible to apply for placement', period: '2026/27 placement',
        ...KUCCPS_SPEECH, read: 'full' }),
    s({ id: 'kuccps_qualified', value: 268729, unit: 'candidates', label: 'qualified for a degree (C+ and above), as counted for placement', period: '2026/27 placement',
        ...KUCCPS_SPEECH, read: 'full' }),
    s({ id: 'kuccps_placed', value: 293869, unit: 'students', label: 'placed across degree, diploma, craft and artisan programmes', period: '2026/27 placement',
        ...KUCCPS_SPEECH, read: 'full', corroborated_by: 'KUCCPS July 2026 Bulletin' }),
    s({ id: 'kuccps_degree', value: 202133, unit: 'students', label: 'placed to degree programmes', period: '2026/27 placement',
        ...KUCCPS_SPEECH, read: 'full', corroborated_by: 'The Standard, 9 July 2026' }),
    s({ id: 'kuccps_nondegree_choice', value: 8915, unit: 'students', label: 'degree-qualified students who chose non-degree programmes', period: '2026/27 placement',
        ...KUCCPS_SPEECH, read: 'full', corroborated_by: 'The Standard, 9 July 2026' }),
    s({ id: 'kcse_chem_cplus', value: 13, unit: '%', label: 'of the 2025 class scored C+ or above in Chemistry', period: 'KCSE 2025',
        ...KUCCPS_BULLETIN, read: 'full' }),
    s({ id: 'kcse_bio_cplus', value: 17, unit: '%', label: 'scored C+ or above in Biology', period: 'KCSE 2025',
        ...KUCCPS_BULLETIN, read: 'full' }),
    s({ id: 'kcse_math_cplus', value: 19, unit: '%', label: 'scored C+ or above in Mathematics', period: 'KCSE 2025',
        ...KUCCPS_BULLETIN, read: 'full' }),

    /* ---- HELB loans, 2024/25 to 2025/26 (KNBS tables, provisional) ---- */
    s({ id: 'tvet_loan_benef_2425', value: 285306, unit: 'trainees', label: 'TVET trainees given a HELB loan', period: '2024/25',
        ...KNBS_ES, read: 'full' }),
    s({ id: 'tvet_loan_appl_2425', value: 305224, unit: 'applicants', label: 'TVET HELB loan applicants', period: '2024/25',
        ...KNBS_ES, read: 'full' }),
    s({ id: 'tvet_loan_benef_2526', value: 157376, unit: 'trainees', label: 'TVET trainees given a HELB loan', period: '2025/26, provisional',
        ...KNBS_ES, read: 'full' }),
    s({ id: 'tvet_loan_appl_2526', value: 339726, unit: 'applicants', label: 'TVET HELB loan applicants', period: '2025/26, provisional',
        ...KNBS_ES, read: 'full' }),
    s({ id: 'tvet_nfm_benef', value: 89683, unit: 'trainees', label: 'TVET trainees funded with a loan under the new funding model', period: '2025/26, provisional',
        ...KNBS_ES, read: 'full' }),
    s({ id: 'tvet_nfm_appl', value: 323683, unit: 'applicants', label: 'TVET applicants under the new funding model', period: '2025/26, provisional',
        ...KNBS_ES, read: 'full' }),
    s({ id: 'uni_nfm_scholarships', value: 355140, unit: 'students', label: 'public-university students given a government scholarship', period: '2025/26, as at 31 December 2025',
        ...KNBS_ES, read: 'full' }),

    /* ---- Jobs and prices ---- */
    s({ id: 'jobs_new', value: 822100, unit: 'jobs', label: 'new jobs recorded', period: '2025, provisional',
        ...KNBS_ES_LABOUR, read: 'full', corroborated_by: 'The Star, 30 April 2026' }),
    s({ id: 'jobs_new_informal', value: 716800, unit: 'jobs', label: 'of the new jobs were in the informal sector', period: '2025, provisional',
        ...KNBS_ES_LABOUR, read: 'full' }),
    s({ id: 'jobs_total', value: 21.6, unit: 'million', label: 'people in recorded employment', period: '2025, provisional (30 June)',
        ...KNBS_ES_LABOUR, read: 'full', corroborated_by: 'The Star' }),
    s({ id: 'jobs_informal', value: 18.1, unit: 'million', label: 'of them in the informal sector', period: '2025, provisional (30 June)',
        ...KNBS_ES_LABOUR, read: 'full' }),
    s({ id: 'jobs_informal_share', value: 83.8, unit: '%', label: 'of recorded employment is informal', period: '2025, provisional',
        ...KNBS_ES_LABOUR, read: 'full' }),
    s({ id: 'gdp_2025', value: 4.6, unit: '%', label: 'GDP growth', period: '2025',
        source_name: 'Economic Survey 2026', source_url: 'https://www.knbs.or.ke/', publisher: 'Kenya National Bureau of Statistics (KNBS)',
        read: 'full' }),
    s({ id: 'gdp_q2_2026', value: 5.1, unit: '%', label: 'GDP growth, second quarter', period: 'Q2 2026',
        source_name: 'Quarterly Gross Domestic Product report, Q2 2026, as reported', source_url: 'https://www.knbs.or.ke/', publisher: 'Kenya National Bureau of Statistics (KNBS)',
        read: 'summary', corroborated_by: 'Nation; Business Radar' }),
    s({ id: 'cpi_nov', value: 7.6, unit: '%', label: 'annual inflation', period: 'November 2026',
        ...KNBS_CPI, read: 'full' }),
    s({ id: 'cpi_food', value: 10.8, unit: '%', label: 'food inflation', period: 'November 2026',
        ...KNBS_CPI, read: 'full' }),
    s({ id: 'cpi_transport', value: 16.9, unit: '%', label: 'transport inflation', period: 'November 2026',
        ...KNBS_CPI, read: 'full' }),

    /* ---- TVET: census and returns ---- */
    s({ id: 'census_institutions', value: 4679, unit: 'institutions', label: 'training institutions mapped by the first TVET census', period: '2026',
        ...KNBS_CENSUS, read: 'summary', corroborated_by: 'Kenyans.co.ke, 26 November 2026; The Star, 28 November 2026' }),
    s({ id: 'census_unlicensed', value: 530, unit: 'institutions', label: 'neither licensed nor registered', period: '2026',
        ...KNBS_CENSUS, read: 'summary', corroborated_by: 'Kenyans.co.ke, 26 November 2026; The Star, 28 November 2026' }),
    s({ id: 'census_trainers_accredited', value: 39.1, unit: '%', label: 'of trainers were TVETA-accredited', period: '2026',
        ...KNBS_CENSUS, read: 'summary', corroborated_by: 'Kenyans.co.ke, 26 November 2026; The Star, 28 November 2026' }),
    s({ id: 'tveta_enrolment', value: 825484, unit: 'trainees', label: 'enrolled in TVETA-registered institutions (excludes KMTC and teacher colleges)', period: '2025, provisional',
        ...KNBS_ES, read: 'full' }),

    /* ---- The CBE transition ---- */
    s({ id: 'kcse_2026_registered', value: 1048355, unit: 'candidates', label: 'registered for the 2026 KCSE, the second-last 8-4-4 sitting', period: 'KCSE 2026 (November count)',
        source_name: 'KNEC registration figures, as reported in November 2026', source_url: 'https://www.knec.ac.ke/', publisher: 'KNEC',
        read: 'summary', corroborated_by: 'Citizen Digital; Nation' }),
    s({ id: 'kjsea_2025', value: 1130459, unit: 'candidates', label: 'sat the first KJSEA (Grade 9)', period: '2025',
        source_name: 'Ministry of Education KJSEA figures, as reported', source_url: 'https://www.education.go.ke/', publisher: 'Ministry of Education',
        read: 'summary', corroborated_by: 'Several outlets agreeing to the digit' }),
    s({ id: 'kjsea_2026', value: 1202720, unit: 'candidates', label: 'sat the 2026 KJSEA and enter Grade 10 in January 2027', period: '2026',
        source_name: 'Ministry of Education KJSEA results (9 December 2026), as reported', source_url: 'https://www.education.go.ke/', publisher: 'Ministry of Education',
        read: 'summary', corroborated_by: 'Kenyans.co.ke; The Standard; Kenya Times' }),
    s({ id: 'cbe_kjsea_weight', value: 60, unit: '%', label: 'weight of the Grade 9 KJSEA in Grade 10 placement (KPSEA and school-based assessment 20% each)', period: 'From 2025',
        ...MOE_KJSEA, read: 'full' })
  ],

  briefs: [
    {
      id: 'c-plus-floor',
      title: 'One in four: who the C+ floor leaves out',
      dek: 'Most of the 2025 KCSE class did not reach the degree minimum. Their route runs through diploma, craft and artisan courses.',
      stat_ids: ['kcse_sat', 'kcse_cplus', 'kcse_cplus_share', 'kcse_cminus', 'kuccps_eligible', 'kuccps_placed', 'kuccps_degree', 'kuccps_nondegree_choice', 'kcse_chem_cplus', 'kcse_bio_cplus', 'kcse_math_cplus'],
      paragraphs: [
        'According to the Cabinet Secretary for Education, {{kcse_sat}} candidates sat KCSE in 2025. {{kcse_cplus}} of them, or {{kcse_cplus_share}}, reached a mean grade of C+ or above, the minimum for a degree. {{kcse_cminus}} reached C- or above, the usual minimum for a diploma.',
        'KUCCPS counted {{kuccps_eligible}} candidates as eligible to apply in 2026. It placed {{kuccps_placed}} across degree, diploma, craft and artisan programmes, of whom {{kuccps_degree}} went to degrees. It also reported that {{kuccps_nondegree_choice}} students who qualified for a degree chose a non-degree course instead.',
        'The mean grade is not the only door. The KUCCPS July 2026 Bulletin reports that only {{kcse_chem_cplus}} of the 2025 class scored C+ or above in Chemistry, {{kcse_bio_cplus}} in Biology and {{kcse_math_cplus}} in Mathematics. Many health, engineering and science courses ask for those subject grades as well as the mean.',
        'Put together, these figures say that for most school-leavers the realistic first step is a certificate or diploma, and that subject grades decide as much as the mean grade does.'
      ],
      choosing_now: 'Start from your actual grade, not from the degree list. [See every course open at each KCSE grade](/grades/), and check the subject grades each card asks for before you apply.',
      caveats: [
        'Three counts of degree-qualified candidates exist and do not agree: KNEC gives 270,715 with C+ and above, the KUCCPS placement speech gives 268,729 eligible to apply, and several outlets give 270,508. This page shows KNEC’s figure for the exam result and KUCCPS’s for placement, and does not choose between the third.',
        'KUCCPS has not published how the 2026/27 non-degree placements split between diploma, craft and artisan, because TVET applications now follow a separate process.'
      ]
    },
    {
      id: 'tvet-loan-squeeze',
      title: 'The TVET loan squeeze',
      dek: 'More TVET trainees applied for a HELB loan in 2025/26, and far fewer got one.',
      stat_ids: ['tvet_loan_benef_2425', 'tvet_loan_appl_2425', 'tvet_loan_benef_2526', 'tvet_loan_appl_2526', 'tvet_nfm_benef', 'tvet_nfm_appl', 'uni_nfm_scholarships'],
      paragraphs: [
        'KNBS tables in the Economic Survey 2026, drawn from HELB, show {{tvet_loan_appl_2425}} TVET applicants for a HELB loan in 2024/25 and {{tvet_loan_benef_2425}} trainees funded. In 2025/26 applicants rose to {{tvet_loan_appl_2526}}, but only {{tvet_loan_benef_2526}} were funded. That is fewer than half of applicants, after a year in which most were funded.',
        'Under the new funding model the picture is similar. {{tvet_nfm_benef}} TVET trainees received a loan out of {{tvet_nfm_appl}} applicants. Public universities, by contrast, report {{uni_nfm_scholarships}} students on a government scholarship in the same year.',
        'Two things follow for a family planning TVET. First, a loan application is not a loan: budget as if the loan may be smaller than the fee, or may not come at all. Second, not every public college is covered the same way. Students at colleges run by ministries other than Education, KMTC among them, can apply for the HELB loan but not the government scholarship.',
        'The 2025/26 figures are provisional, and no official count for 2026/27 has been published yet.'
      ],
      choosing_now: 'Apply for HELB as early as the window allows, and plan for a shortfall. [Read how HELB and the scholarship work, and who qualifies](/help/#helb).',
      caveats: [
        'Figures are provisional KNBS tables for 2025/26. No official 2026/27 beneficiary count exists yet.',
        'Outlets disagree on the 2026/27 HELB budget allocation, so no budget figure is quoted here.'
      ]
    },
    {
      id: 'jobs-outside-payroll',
      title: 'Jobs are being made, mostly outside payroll',
      dek: 'Kenya added hundreds of thousands of jobs in 2025. Most were informal.',
      stat_ids: ['jobs_new', 'jobs_new_informal', 'jobs_total', 'jobs_informal', 'jobs_informal_share', 'gdp_2025', 'gdp_q2_2026', 'cpi_nov', 'cpi_food', 'cpi_transport'],
      paragraphs: [
        'The KNBS Economic Survey 2026 records {{jobs_new}} new jobs in 2025, and {{jobs_new_informal}} of them were in the informal sector: small businesses, self-employment and casual work. Of the {{jobs_total}} people in recorded employment, {{jobs_informal}} work informally, which is {{jobs_informal_share}} of the total.',
        'The economy is growing. KNBS gives GDP growth of {{gdp_2025}} for 2025, and {{gdp_q2_2026}} for the second quarter of 2026 as reported by two outlets. Prices are rising faster than they were: annual inflation was {{cpi_nov}} in November 2026, with food at {{cpi_food}} and transport at {{cpi_transport}}. Transport matters to anyone commuting to a college.',
        'For a school-leaver this means a first job is more likely to be self-employment or casual work than a salaried post. A trade certificate together with basic business skills is a realistic plan, not a fallback.',
        'Kenya publishes no employment or earnings figures for individual courses, so none of this says which course leads to which job.'
      ],
      choosing_now: 'Look at which trades and services are growing where you live, and budget for transport as well as fees. [See what each county offers and where the gaps are](/analysis/).',
      caveats: [
        'Employment figures are provisional and count jobs at 30 June 2025. New jobs are the change in that count from the year before.',
        'Kenya has no current official youth unemployment rate; the 2026 Kenya Integrated Labour Force Survey is still under way.'
      ]
    },
    {
      id: 'first-tvet-census',
      title: 'Kenya’s first TVET census: what it counted',
      dek: 'KNBS counted every training institution it could find. Some were not licensed.',
      stat_ids: ['census_institutions', 'census_unlicensed', 'census_trainers_accredited', 'tveta_enrolment'],
      paragraphs: [
        'In 2026 KNBS ran its first census of technical and vocational training institutions, published in November. As reported by two outlets that agree to the digit, it mapped {{census_institutions}} institutions, including vocational training centres, technical colleges, medical training colleges, teacher colleges and driving schools.',
        'The same reports say {{census_unlicensed}} of those institutions were neither licensed nor registered, and that {{census_trainers_accredited}} of trainers were accredited by TVETA, the TVET regulator.',
        'The census gives Kenya its first count of TVET institutions from a single survey. Before it, the main figure came from TVETA returns: the Economic Survey 2026 gives {{tveta_enrolment}} trainees in 2025. The two are not the same measure. The returns leave out KMTC and teacher colleges, while the census covers them and driving schools too. One does not correct the other.',
        'The practical lesson is simple. A college can advertise, take fees and still not be licensed. Checking the licence before you pay protects you.'
      ],
      choosing_now: 'Before you pay any fee, check the college on the TVETA register. [Here is how to check a college is licensed](/help/#how-do-i-check-a-college-is-licensed-before-i-pay).',
      caveats: [
        'Census figures are read from news reports of the KNBS report, not from the report itself, which could not be opened from Njia’s build. They will be re-read from the KNBS document.',
        'The census trainee count is reported at about 965,000, but the two outlets do not agree to the digit, so Njia does not quote it.',
        'A reported figure for qualifications not registered on the national framework comes from one outlet only and is not quoted.'
      ]
    },
    {
      id: 'double-cohort',
      title: 'The double cohort: 2027 to 2029',
      dek: 'The last 8-4-4 candidates and the first CBE learners will meet at the college gate.',
      stat_ids: ['kcse_2026_registered', 'kjsea_2025', 'kjsea_2026', 'cbe_kjsea_weight'],
      paragraphs: [
        'The 2026 KCSE is the second-last sitting of the 8-4-4 exam, and 2027 is the last. {{kcse_2026_registered}} candidates were registered for the 2026 sitting, according to November reports.',
        'Behind them come the CBE learners. {{kjsea_2025}} sat the first Grade 9 assessment, the KJSEA, in 2025 and are now in senior school. A second group of {{kjsea_2026}} sat it in 2026 and enter Grade 10 in January 2027. The Ministry of Education says the KJSEA counts for {{cbe_kjsea_weight}} of Grade 10 placement, with the Grade 6 assessment and school-based work making up the rest.',
        'The first CBE group finishes senior school in 2028 and applies to college and university in 2029. The KUCCPS chief executive has said placement will then follow the senior-school pathways, and that a fixed C+ minimum may no longer apply. No criteria have been published.',
        'Njia’s own reading, stated as a reading: in 2029 KUCCPS will place the first CBE group while some 8-4-4 repeaters and private candidates may still apply. Places will be contested by two systems at once.'
      ],
      choosing_now: 'If your child is in CBE, choose a senior-school pathway with the courses they may want in mind, and expect the rules to be confirmed later. [See how the KCSE and CBE routes lead to each kind of course](/pathways/).',
      caveats: [
        'An earlier June report gave 1,049,276 registered for the 2026 KCSE. The November figure is shown as the exam-time count; the difference has not been explained.',
        'Reported shares of Grade 10 learners by pathway come from one paywalled source and are not quoted.',
        'The Ministry statement on CBE weighting describes the split as 20-20-60 in its heading but says forty percent for the Grade 6 assessment in one sentence. Njia reads it as 20 percent.'
      ]
    }
  ],

  cannot_tell_yet: [
    'The youth unemployment rate. KNBS has published no current figure; the 2026 Kenya Integrated Labour Force Survey is still under way.',
    'How many university students sit in each funding band. No count per band has been published for any year.',
    'How many students were funded in 2026/27, and how that splits between scholarship and loan. Only 2025/26 figures are official, and reported budget lines disagree.',
    'How the 2026/27 KUCCPS placements split between diploma, craft and artisan. KUCCPS has not released it.',
    'How Grade 10 learners split between the three pathways. Only one paywalled source reports it.',
    'Employment or earnings by course. Kenya publishes none.',
    'TVET enrolment of 1.2 million, a figure reported in May 2026. It matches no official series and Njia does not use it.',
    'Third-quarter 2026 GDP. KNBS had not published it on 12 December 2026.'
  ]
};

/* One formatter, used by the generator and the test, so "the page shows every
 * figure as rendered" checks the exact string a reader sees. */
function formatInsightStat(stat) {
  const n = (v) => Number(v).toLocaleString('en-GB', { maximumFractionDigits: 2 });
  if (stat.unit === '%') return `${n(stat.value)}%`;
  if (stat.unit === 'million') return `${n(stat.value)} million`;
  return n(stat.value);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { INSIGHTS, formatInsightStat };
}
