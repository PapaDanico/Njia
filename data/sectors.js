/* Njia — data/sectors.js — the industry view of the catalogue.
 *
 * WHY THIS IS SHIPPED, WHEN THE REGISTER IT GREW FROM IS NOT.
 *
 * tests/sector-register.js exists to check the catalogue against itself: which
 * industries Njia covers, who awards each qualification, which fee regime each
 * institution is on. That is a QA artefact and its header says so — it stays in
 * tests/ and no user sees it.
 *
 * This file is the part a reader needs, and it is a different job. A learner
 * choosing between a course in health and a course in mining is choosing
 * between two positions in an economy, and until now Njia had nothing at all to
 * say about that. It could tell you a course costs Ksh 67,189 and needs a C-.
 * It could not tell you that the sector it leads into grew 14.9% last year
 * while the one everybody recommends grew 3.1%.
 *
 * WHAT IS DELIBERATELY ABSENT.
 *
 * A figure is here only if it was sourced. KNBS publishes national-accounts
 * growth for its own activity classifications, which do not map one-to-one onto
 * training sectors, and several of the series Njia would want were not
 * obtained. Those carry `mapping: 'unsourced'` and render as an explicit "not
 * sourced" rather than an estimate, a proxy or a plausible-looking blank.
 *
 * `mapping` is the honesty field:
 *   exact       The KNBS series and this training sector describe the same
 *               activity. The growth figure is that sector's.
 *   component   This training sector is one part of a broader published series.
 *               The figure is the parent's and is labelled as such — aviation
 *               is inside transportation and storage, not equal to it.
 *   unsourced   KNBS publishes a relevant series; Njia has not sourced its 2025
 *               figure. Nothing is shown.
 *
 * WHAT GROWTH DOES NOT MEAN. A sector growing fast is not a job offer, and
 * Njia must never let it read as one. Mining grew 14.9% off a 7.8% contraction
 * the year before — a rebound, on a small base, and most of the work is
 * informal quarrying. Every record below carries `caution` for exactly this
 * reason, and the UI is required to render it beside the figure, not behind a
 * disclosure.
 */

/* KNBS Economic Survey 2026, reporting calendar year 2025. The whole-economy
 * baseline: a sector figure is only meaningful against it. */
const ECONOMY = {
  year: 2025,
  gdpGrowth: 4.6,
  prevGdpGrowth: 4.7,
  /* Shares of GDP by broad grouping. These three are the only shares sourced;
   * per-sector shares are not published in the summary Njia could reach. */
  broadShares: [
    { id: 'services', label: 'Services', share: 55.0 },
    { id: 'agriculture', label: 'Agriculture', share: 23.2 },
    { id: 'industry', label: 'Industry', share: 16.3 }
  ],
  /* THE FIGURE THAT REFRAMES EVERY OTHER ONE ON THIS PAGE. Two headlines
   * circulated from the same survey — "822,100 new jobs" and "717,000 new
   * jobs" — and they are the same number. 87.2% of 822,100 is 716,871. One
   * outlet reported the total, the other the informal share. Njia states both
   * and reconciles them, because a learner told only the first will plan for a
   * formal job that, on these figures, roughly one new post in eight is. */
  newJobs: 822100,
  informalSharePct: 87.2,
  /* Deliberately NOT stored. The formal remainder is 822,100 less 87.2% of
   * itself, and writing the answer down as a fixed figure means storing a
   * number that has to be kept in step with two others by hand — the first
   * version of this file said 105,200 where the arithmetic gives 105,229.
   * It is derived at render time and rounded to the nearest hundred, because
   * 87.2% is itself a rounded share and a figure like 105,229 claims a
   * precision the input does not have. */
  wageEmployment: 3320000,
  prevWageEmployment: 3210000,
  wagePrivate: 2250000,
  wagePublic: 1070000,
  totalEmployment: 21600000,
  prevTotalEmployment: 20800000,
  /* Largest formal employers by headcount, of the sectors reported. Not a
   * ranking of all sectors — only those Njia sourced. */
  largestFormalEmployers: [
    { label: 'Manufacturing', workers: 366600 },
    { label: 'Education', workers: 251100 }
  ],
  source: 'KNBS Economic Survey 2026 (figures for calendar year 2025), cross-reported August 2026.',
  /* Newer than the Survey, and dated so it can be seen going stale. Quarterly
   * GDP is not comparable to the annual figure above: it is one quarter against
   * the same quarter a year earlier. Read directly from KNBS Quarterly GDP
   * Report Second Quarter 2026 and corroborated by Cytonn and Reuters (October
   * 2026); matches data/insights.js. */
  latestQuarter: {
    period: 'Q2 2026', gdpGrowth: 5.1, sameQuarterLastYear: 4.9,
    leaders: [
      { label: 'electricity and water supply', growth: 7.7 },
      { label: 'accommodation and food service', growth: 7.4 },
      { label: 'information and communication', growth: 7.2 }
    ],
    agriculture: 3.5,
    source: 'KNBS Quarterly Gross Domestic Product Report, Second Quarter 2026 (released October 2026), corroborated by Cytonn and Reuters.'
  },
  /* A fee read in 2025 is not a late-2026 price. Read directly from KNBS
   * Consumer Price Indices and Inflation Rates for November 2026 (released
   * 30 November 2026); matches data/insights.js. */
  inflation: {
    month: 'November 2026', rate: 7.6, prevRate: 7.3, food: 10.8, transport: 16.9,
    source: 'KNBS Consumer Price Indices and Inflation Rates, November 2026 (knbs.or.ke, released 30 November 2026).'
  }
};

/* The formal remainder of the year's new jobs, to the nearest hundred. */
function formalNewJobs() {
  return Math.round((ECONOMY.newJobs * (1 - ECONOMY.informalSharePct / 100)) / 100) * 100;
}

/* A sector below this many catalogue records does not get a share quoted.
 *
 * Borrowed from a sister tool's auction analytics, which refuses to publish a
 * median from fewer than a handful of prints on the grounds that a median of
 * two numbers is an anecdote. The same applies here and Njia was not doing it:
 * mining has one record, and "0.3% of the catalogue" invites a reader to
 * conclude something about mining rather than about our sourcing. Below the
 * floor the UI states the raw count and says coverage is thin, full stop. */
const MIN_SECTOR_SAMPLE = 8;

/* Sectors are the industry view, not the interest-cluster view. Clusters
 * (carer, creator, numbers...) describe a learner; these describe an economy.
 *
 * `match` is the single source of truth for which courses belong to a sector
 * and is shared with tests/sector-register.js, which loads this file rather
 * than keeping a second copy. Order matters: the first match wins, so the
 * narrow sectors are listed before the broad ones they would otherwise be
 * swallowed by (maritime before transport, aviation before engineering).
 */
const SECTORS = [
  {
    id: 'aviation',
    name: 'Aviation',
    broad: 'services',
    /* `air cargo`, `ground handling` and `passenger service` were added after
     * three catalogue records turned out to belong to no sector at all — two of
     * them the ground-handling courses this register was extended to cover in
     * the first place. The old pattern had `passenger handling`, and the
     * catalogue says "Passenger Service and Ground Handling". */
    match: /aviation|aeronautic|aircraft|avionic|cabin crew|flight|air traffic|airport operations|passenger (?:handling|service)|air cargo|ground handling|navaids|surveillance engineering|dispatch|drone|remote pilot/i,
    awardingBodies: ['Kenya Civil Aviation Authority', 'IATA'],
    knbs: { series: 'Transportation and storage', mapping: 'component', growth: 3.7 },
    caution: 'Aviation is a small part of a broad transport series, so the 3.7% is the parent\'s and not aviation\'s own. Licensing sits with KCAA and is separate from the college award — budget for the licence as well as the course.'
  },
  {
    id: 'maritime',
    name: 'Maritime and the blue economy',
    broad: 'services',
    match: /maritime|marine|seafar|port operations|shipping|deck|nautical/i,
    awardingBodies: ['Kenya Maritime Authority', 'Kenya Ports Authority', 'STCW'],
    knbs: { series: 'Transportation and storage', mapping: 'component', growth: 3.7 },
    caution: 'Statutory STCW certification, medicals and endorsements sit outside the tuition figure and are not costed in this catalogue.'
  },
  {
    id: 'mining',
    name: 'Mining, quarrying and extractives',
    /* `pipeline instrumentation` is deliberately narrow rather than a bare
     * `pipeline`. MIOG runs five pipeline awards and a bare token would pull
     * all five in - four of which already sit in Energy, oil, gas and
     * geothermal, where they belong. Only this one was asked for, so only this
     * one moves. Mining precedes ict and engineering in this array, so the
     * token wins on order without a precedence function. */
    broad: 'industry',
    match: /mining|quarry|geolog|earth science|extract|drilling|petroleum|mineral processing|metallurg|pipeline instrumentation/i,
    awardingBodies: ['TVET CDACC', 'State Department for Mining'],
    knbs: { series: 'Mining and quarrying', mapping: 'exact', growth: 14.9, prev: -7.8 },
    caution: 'The fastest-growing sector in the survey — and a rebound from a 7.8% contraction the year before, on a small base, driven largely by minerals for cement. Most quarrying work is informal and unwaged. Read this as movement, not as vacancies.'
  },
  {
    id: 'hospitality',
    name: 'Hospitality and tourism',
    broad: 'services',
    match: /hospitality|hotel|culinary|food and beverage|food production|front office|housekeep|accommodation|baking|pastry|bakery|confection|tour|travel/i,
    awardingBodies: ['Kenya Utalii College', 'TVET CDACC', 'Tourism Regulatory Authority'],
    knbs: { series: 'Accommodation and food service activities', mapping: 'exact', growth: 15.6 },
    caution: 'The strongest growth of any sector reported, but hospitality is seasonal and heavily casualised, and a good year for arrivals is not the same as a permanent contract.'
  },
  {
    id: 'built',
    name: 'Built environment and construction',
    broad: 'industry',
    match: /building|construction|masonry|plumb|carpent|architect|quantity survey|land survey|cartograph|photogrammetr|real estate|land econom|civil|concrete|painting and decoration/i,
    awardingBodies: ['National Construction Authority', 'Engineers Board of Kenya', 'TVET CDACC', 'NITA'],
    knbs: { series: 'Construction', mapping: 'exact', growth: 6.8, prev: -0.7 },
    caution: 'A rebound from a contraction, not a run of growth. Certified trades earn day rates rather than salaries, so the money is real but the month is not guaranteed.'
  },
  {
    id: 'admin',
    name: 'Administration, HR and public service',
    broad: 'services',
    match: /human resource|office administration|public administration|public policy|international relations|diplomacy|humanitarian|disaster management|emergency management|peace and conflict|secretar|records|librar|information science|archiv|project management|project planning|project development|development policy|spatial planning|urban planning|regional planning|arts in planning|governance|events management|security|emotional intelligence|leadership|disaster management|disaster risk|resilience|political science|criminolog|penolog|security studies|librar|information science|archiv|cctv|alarm/i,
    awardingBodies: ['TVET CDACC', 'IHRM'],
    knbs: { series: 'Public administration and defence', mapping: 'component', growth: 8.3 },
    caution: 'Growth in public administration is measured as government activity, and hiring into it is capped by the wage bill rather than by demand. Most administrative work is in the private sector, which this series does not cover.'
  },
  {
    id: 'finance',
    name: 'Business, finance and accountancy',
    broad: 'services',
    /* `insur` added after the College of Insurance records were claimed by no
     * sector at all — the pattern had `financ` and `actuarial` but nothing that
     * matched the word insurance itself, so two records went invisible to both
     * the register and the landing table. */
    match: /account|financ|insur|bank|tax|credit|econom|statistic|actuarial|mathematic|audit|commerce|business management|business administration|business studies|sales|marketing|entrepreneur|customs|co-?operative|sacco|microfinance/i,
    awardingBodies: ['KASNEB', 'TVET CDACC'],
    knbs: { series: 'Financial and insurance activities', mapping: 'exact', growth: 6.5 },
    caution: 'The sector grows faster than the economy, but entry is gated by professional papers — the KASNEB ladder runs years past the college award and costs money at each stage.'
  },
  {
    id: 'ict',
    name: 'ICT and digital',
    broad: 'services',
    /* `comput`, not `computer`: the catalogue holds a "Mathematics and
     * Computing" degree that matched nothing.
     *
     * `instrumentation` and `control technician` used to live here and now sit
     * in the engineering pattern below. ICT precedes engineering, so while they
     * were here they won on order and filed five records - an artisan
     * electrical-installation award, a pipeline control technician, two degrees
     * and a craft certificate - under ICT, even where the award name says
     * Engineering outright. Instrumentation and control is an engineering
     * family; the ordering was doing the deciding. */
    match: /information\s+(?:and\s+)?communication|information technology|comput|software|cyber|data sci|data analy|ict|telecom|information systems|networking|digital/i,
    awardingBodies: ['TVET CDACC', 'KNEC', 'ICT Authority'],
    knbs: { series: 'Information and communication', mapping: 'exact', growth: 4.8 },
    caution: 'Close to the whole-economy rate, despite being the sector most often described as booming. The online and platform work actually absorbing young Kenyans sits largely outside this measure — and outside any formal qualification Njia can point at.'
  },
  {
    id: 'supplychain',
    name: 'Procurement, supply chain and logistics',
    broad: 'services',
    match: /supply chain|procure|logistic|storekeep|store keep|stores|purchasing|supplies|clearing|forward/i,
    awardingBodies: ['TVET CDACC', 'KISM'],
    knbs: { series: 'Transportation and storage', mapping: 'component', growth: 3.7 },
    caution: 'Procurement is a component of a broad transport and storage series rather than a series of its own, so this figure describes the neighbourhood, not the job.'
  },
  {
    id: 'transport',
    name: 'Rail, roads and transport infrastructure',
    broad: 'services',
    match: /railway|highway|road construction|transport|plant operation|driving instruct|driving school/i,
    awardingBodies: ['Railway Training Institute', 'KIHBT', 'TVET CDACC'],
    knbs: { series: 'Transportation and storage', mapping: 'exact', growth: 3.7 },
    caution: 'Below the whole-economy rate. Much of the training here is run by state corporations for their own intake rather than open entry.'
  },
  {
    id: 'agriculture',
    name: 'Agriculture and agribusiness',
    broad: 'agriculture',
    match: /agri|agro-?ecosystem|agronom|farm|horticultur|dryland|range management|natural resource|environmental science|environmental management|environmental studies|geograph|climate|conservation|wildlife|forestr|silvicultur|agroforestr|wood science|timber|bamboo|animal|veterinar|food techn|food science|crop protection|fisher|livestock|range management|pastoral|dairy|meat|abattoir|apicultur|aquacultur|tractor|fisher/i,
    awardingBodies: ['TVET CDACC', 'public universities'],
    knbs: { series: 'Agriculture, forestry and fishing', mapping: 'exact', growth: 3.1, share: 23.2 },
    caution: 'Nearly a quarter of the entire economy and the largest single employer in the country, growing slower than the economy as a whole. Most of that work is on smallholdings and is not waged employment — which is the argument for agribusiness and processing rather than against agriculture.'
  },
  {
    id: 'engineering',
    name: 'Engineering, manufacturing and trades',
    broad: 'industry',
    match: /engineering|\bengine\b|mechanic|electric|electronic|automotive|weld|fitter|\bfitting\b|turning|machinist|fabricat|refrigerat|metal|(?<!bio)chemist|(?<!bio)chemistry|processing technology|printing technology|map reproduction|plant technician|instrumentation|control technician/i,
    awardingBodies: ['Engineers Board of Kenya', 'TVET CDACC', 'NITA'],
    knbs: { series: 'Manufacturing', mapping: 'unsourced' },
    caution: 'Manufacturing is the largest formal employer in the country at 366,600 workers, and its share of the economy has been drifting down for over a decade. Njia did not source its 2025 growth figure, so none is shown.'
  },
  {
    id: 'health',
    name: 'Health and care',
    broad: 'services',
    match: /nursing|clinical|health|medical|medicine|surgery|dental|dentist|mortuar|mortician|orthopaed|orthoped|optometr|vision science|physiotherap|physical therap|speech and language|audiolog|occupational therap|radiograph|imaging|anatomy|physiolog|nutrition|pharm|laborator|biolog|biochem|hiv|counsell|psycholog|anthropolog|sports science|social work|social science|development studies|community develop|child and youth|youth studies/i,
    awardingBodies: ['KMTC', 'Nursing Council of Kenya', 'Clinical Officers Council', 'TVET CDACC'],
    knbs: { series: 'Human health and social work activities', mapping: 'unsourced' },
    caution: 'Njia lists more health courses than any other sector, because KMTC runs some forty campuses and every one is catalogued. That is the shape of Kenya\'s public training estate, not a measure of demand, and it must not be read as one.'
  },
  {
    id: 'education',
    name: 'Education and teacher training',
    broad: 'services',
    match: /teacher education|education|teaching|sign language|braille|special needs/i,
    awardingBodies: ['KNEC', 'TSC (registration)'],
    knbs: { series: 'Education', mapping: 'unsourced' },
    caution: 'Education employs 251,100 people formally, second only to manufacturing — and roughly 369,000 trained teachers are already TSC-registered and waiting for a post. The bottleneck is funded posts, not qualified people.'
  },
  {
    id: 'creative',
    name: 'Creative, media and design',
    broad: 'services',
    match: /journalis|media|film|television|music|graphic|design|fashion|photograph|animation|fine art|visual art|performing art|creative art|art and design|mass communication|public communication|corporate communication|social communication|arts in communication|public relations/i,
    awardingBodies: ['KIMC', 'TVET CDACC', 'Media Council of Kenya'],
    knbs: { series: 'Information and communication', mapping: 'component', growth: 4.8 },
    caution: 'Broadcast and film sit inside the information and communication series; design, fashion and craft do not, and are spread across manufacturing and other services. No single published figure covers this sector.'
  },
  {
    id: 'energy',
    name: 'Energy, oil, gas and geothermal',
    broad: 'industry',
    match: /oil and gas|pipeline|geothermal|steamfield|solar|energy|electrical power/i,
    awardingBodies: ['TVET CDACC', 'Kenya Pipeline (MIOG)', 'KenGen GTC', 'NEBOSH'],
    knbs: { series: 'Electricity and water supply', mapping: 'unsourced' },
    caution: 'Training here is largely run by state corporations, much of it short-course and industry-sponsored rather than open entry, and neither MIOG nor the KenGen centre publishes a fee schedule.'
  },
  {
    id: 'water',
    name: 'Water and sanitation',
    broad: 'industry',
    match: /water|sanitation|irrigation/i,
    awardingBodies: ['Kenya Water Institute', 'TVET CDACC'],
    knbs: { series: 'Water supply, sewerage and waste management', mapping: 'unsourced' },
    caution: 'KEWI publishes no verifiable tuition schedule, so every fee in this sector is unconfirmed.'
  },
  {
    id: 'legal',
    name: 'Law and governance',
    broad: 'services',
    match: /law|legal|paralegal/i,
    awardingBodies: ['Council of Legal Education', 'Kenya School of Law'],
    knbs: { series: 'Professional, scientific and technical activities', mapping: 'unsourced' },
    caution: 'Only the degree route is catalogued, and the Advocates Training Programme that follows it is a further mandatory year with its own fee. There is no sourced route into legal work below degree level.'
  },
  {
    id: 'sciences',
    name: 'Physical sciences and research',
    broad: 'services',
    match: /astronom|astrophys|meteorolog|\bphysics\b|optic|laser|photonic|physical science|pure science|research science|science \(general\)|\bbachelor of science\b|general science|basic science|biotechnolog|biochemist|parasitolog|microbiolog/i,
    awardingBodies: ['Commission for University Education'],
    knbs: { series: 'Professional, scientific and technical activities', mapping: 'unsourced' },
    caution: 'Njia holds no employment or earnings data for research careers in Kenya, and there is no TVET tier beneath these programmes - the route is a degree and then postgraduate study or a research institute. Read the absence of a figure here as an absence of published data, not as an absence of work.'
  },
  {
    id: 'humanities',
    name: 'Languages, humanities and religious studies',
    broad: 'services',
    match: /arabic|islamic studies|sharia|religious studies|theolog|biblical|\bbible\b|intercultural studies|church educational|christian ministr|christian mission|urban mission|chaplainc|divinity|spirituality|religious formation|linguistic|literature|\bfrench\b|kiswahili|language and communication|philosoph|ethic|\bbachelor of arts\b/i,
    awardingBodies: ['Commission for University Education'],
    knbs: { series: 'Professional, scientific and technical activities', mapping: 'unsourced' },
    caution: 'These programmes most often lead into teaching, translation, media or further study, and Kenya publishes no graduate-outcome data for any of them. Where teaching is the intended destination, read the note on the education sector too - entry to the classroom runs through the TSC employment queue.'
  },
  {
    id: 'personal',
    name: 'Beauty, personal care and services',
    broad: 'services',
    match: /beauty|hairdress|cosmetolog|barber|tailor|garment|clothing|dressmak|leather/i,
    awardingBodies: ['TVET CDACC', 'NITA'],
    knbs: { series: 'Other service activities', mapping: 'unsourced' },
    caution: 'Almost all of this work is self-employment or informal, which national wage statistics do not capture at all. The absence of a figure here is a fact about the statistics, not about the earnings.'
  }
];

/* Which sector a course belongs to. First match wins — see the ordering note on
 * SECTORS. Returns null rather than a catch-all "other": a course no sector
 * claims is a gap in the register, and a test says so. */
/* A teaching award belongs to education whatever subject it names. SECTORS is
 * first-match-wins over an ordered array, and `business` sits ahead of
 * `education`, so a Bachelor of Education (Mathematics) resolved to "Business,
 * finance and accountancy" and one in Guidance and Counselling to "Health and
 * care" - shipped, invisible, and exactly the theology-in-law shape: a guard
 * sees a course with NO sector and never one with the WRONG one. The award
 * decides, not the subject in the brackets. */
/* A JOURNALISM AWARD IS CREATIVE EVEN WHEN IT NAMES A TECHNOLOGY.
 *
 * Same shape as TEACHING_AWARD below, found the same way - by printing the
 * resolved sector on insert. `ict` sits ahead of `creative` and its pattern
 * holds a bare `digital`, so "Bachelor of Arts in Journalism, Media and
 * Digital Communication" resolved to "ICT and digital" while the other
 * thirteen journalism-family records resolved to Creative correctly. The
 * differentiator was one word in the award name, not anything about the
 * course.
 *
 * Deliberately narrow, and checked against the catalogue before it was
 * written: it moves exactly one record, and the three "media technology"
 * names that are genuinely about production tooling already resolve to
 * Creative and do not match it. */
const JOURNALISM_AWARD = /\b(journalis|mass communication|media studies|broadcast|animation|sound engineering)/i;
/* `sound engineering` joined it in November 2026: ADMI's Diploma in Sound
 * Engineering resolved to Engineering on the word. It is studio and live audio,
 * a creative trade. */

/* A CYBER SECURITY AWARD IS ICT, NOT SECURITY SERVICES.
 *
 * The admin pattern holds `security` for criminology and security studies, so
 * every cyber and information security record - OUK, KCA, Strathmore, Embu -
 * resolved to public administration and security. Found by printing the
 * resolved sector on insert, like every case above it; three were already
 * shipped. Narrow: it moves only records naming cyber or information
 * security, and leaves criminology, safety and aviation security alone. */
const CYBER_AWARD = /\bcyber|\binformation security\b/i;

/* AGRIBUSINESS IS AGRICULTURE, AND THE SECTOR'S OWN NAME SAYS SO.
 *
 * Third instance of the wrong-sector shape, found the same way - by printing
 * the resolved sector on insert. `business` sits ahead of `agriculture`, so
 * seven "BSc Agribusiness Management" records and a "Diploma in Agribusiness
 * Management and Marketing" resolved to "Business, finance and accountancy",
 * while the sector they belong to is literally called "Agriculture and
 * agribusiness". Shipped and invisible, because nothing re-checks a record
 * that already has A sector.
 *
 * `entrepreneurial agricultur` is here for the same reason: the business
 * pattern holds a bare `entrepreneur`.
 *
 * Narrow on purpose, and checked against the catalogue before writing: it
 * moves eight records. The four Agricultural Economics degrees are LEFT in
 * business deliberately - that is a genuinely dual field, and moving it would
 * be a judgement with no source behind it. */
const AGRIBUSINESS_AWARD = /\bagribusiness\b|\bentrepreneurial agricultur/i;

/* A PIPELINE AWARD IS OIL AND GAS, WHATEVER ELSE ITS NAME CONTAINS.
 *
 * The energy pattern already held `pipeline`, so MIOG's operations,
 * maintenance and fire-and-safety awards resolved correctly. Its Certificate
 * in Pipeline Laboratory Technologist did not: `health` precedes `energy` in
 * the array and grabbed it on `laborator`, so a petroleum-product testing
 * award was filed under Health and care. Ordering was doing the deciding,
 * which is the same shape as the teaching and journalism cases below.
 *
 * `laborator` is NOT removed from health - fifteen medical laboratory records
 * depend on it and they are correct. The precedence lifts the pipeline case
 * out instead, which is the fix the register keeps arriving at: the answer to
 * a course in the wrong sector is the right sector, never a narrower word in
 * the wrong one.
 *
 * THE EXCLUSION IS A SEPARATE, DELIBERATE RULING. A precedence runs before
 * the array, so without it this would also capture c336 - the Certificate in
 * Pipeline Instrumentation and Control Technician - which the maintainer
 * placed in Mining, quarrying and extractives. That record keeps its home,
 * and tests/sector-coverage.test.js fails if it stops doing so. */
const PIPELINE_AWARD = /\bpipeline\b/i;
const PIPELINE_EXTRACTIVES = /instrumentation|control technician/i;

/* A theology award belongs to religious studies whatever its specialism names.
 * "Diploma of Theology in Pastoral Ministry" filed under Agriculture because the
 * agriculture pattern holds `pastoral` for pastoralism: first-match-wins order,
 * the same shape as TEACHING_AWARD below. Found by printing the resolved sector
 * on insert (27 November 2026). */
const THEOLOGY_AWARD = /\btheolog|\bdivinity\b|\bbiblical\b|\bministry\b/i;

const TEACHING_AWARD = /\b(bachelor|master|diploma|certificate) (of|in) education\b|\beducation \(/i;

function sectorForCourse(course) {
  if (!course) return null;
  const hay = `${course.name || ''} ${course.field || ''}`;
  if (PIPELINE_AWARD.test(course.name || '') && !PIPELINE_EXTRACTIVES.test(course.name || '')) {
    return SECTORS.find((s) => s.id === 'energy') || null;
  }
  if (THEOLOGY_AWARD.test(course.name || '')) {
    return SECTORS.find((s) => s.id === 'humanities') || null;
  }
  if (TEACHING_AWARD.test(course.name || '')) {
    return SECTORS.find((s) => s.id === 'education') || null;
  }
  if (JOURNALISM_AWARD.test(course.name || '')) {
    return SECTORS.find((s) => s.id === 'creative') || null;
  }
  if (CYBER_AWARD.test(course.name || '')) {
    return SECTORS.find((s) => s.id === 'ict') || null;
  }
  if (AGRIBUSINESS_AWARD.test(course.name || '')) {
    return SECTORS.find((s) => s.id === 'agriculture') || null;
  }
  return SECTORS.find((s) => s.match.test(hay)) || null;
}

/* Sector growth read against the whole economy, which is the only reading that
 * means anything. Returns null where nothing was sourced. */
function sectorPace(sector) {
  const g = sector && sector.knbs && typeof sector.knbs.growth === 'number' ? sector.knbs.growth : null;
  if (g === null) return null;
  const diff = g - ECONOMY.gdpGrowth;
  return {
    growth: g,
    diff,
    level: diff >= 3 ? 'well-ahead' : diff >= 0.5 ? 'ahead' : diff > -0.5 ? 'in-line' : 'behind',
    label: diff >= 3 ? 'Growing well ahead of the economy'
      : diff >= 0.5 ? 'Growing ahead of the economy'
        : diff > -0.5 ? 'Growing in line with the economy'
          : 'Growing more slowly than the economy'
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ECONOMY, SECTORS, MIN_SECTOR_SAMPLE, sectorForCourse, sectorPace, formalNewJobs };
}
