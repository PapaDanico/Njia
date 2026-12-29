/* Njia — Kenyan statutory regulators & professional licensing bodies.
 *
 * WHY THIS FILE IS LAZY-LOADED (AND NOT INSIDE data/courses.js).
 *
 * Many regulated Kenyan careers require a SECOND gate after graduation:
 * licensing exams, supervised internship, pupillage, or registration with a
 * statutory council before you are legally permitted to practise. Putting a
 * statutory-body prose block on every course record would inflate courses.js
 * past its payload budget; matching by verified course title pattern at render
 * time keeps courses.js lean while ensuring every health, engineering, law,
 * teaching, accounting, aviation, maritime, energy and construction course
 * surfaces its regulator, post-graduation gate and official register URL.
 *
 * Loaded lazily alongside Decide (PAGE_MODULE.decide) and cached offline in
 * sw.js CACHE_ASSETS.
 */

const REGULATORS = [
  {
    id: 'nck',
    name: 'Nursing Council of Kenya (NCK)',
    act: 'Nurses and Midwives Act (Cap. 257)',
    requirement: 'NCK licensing examination and indexing during training; BSc Nursing graduates also complete a mandatory 1-year supervised clinical internship before full registration.',
    url: 'https://nckenya.go.ke',
    match: '\\bnursing\\b|midwifery|community health nursing'
  },
  {
    id: 'kmpdc',
    name: 'Kenya Medical Practitioners and Dentists Council (KMPDC)',
    act: 'Medical Practitioners and Dentists Act (Cap. 253)',
    requirement: 'Mandatory 1-year supervised medical or dental internship after graduation and KMPDC registration/licensing before independent practice.',
    url: 'https://kmpdc.go.ke',
    match: '(?<!clinical )medicine and (bachelor of )?surgery|\\bmbchb\\b|dental surgery|\\bdentistry\\b',
    levels: ['degree']
  },
  {
    id: 'coc',
    name: 'Clinical Officers Council (COC)',
    act: 'Clinical Officers (Training, Registration and Licensing) Act, 2017',
    requirement: 'Mandatory 1-year clinical internship and COC licensing examination before registration to practise as a clinical officer.',
    url: 'https://clinicalofficerscouncil.org',
    match: 'clinical medicine'
  },
  {
    id: 'ppb',
    name: 'Pharmacy and Poisons Board (PPB)',
    act: 'Pharmacy and Poisons Act (Cap. 244)',
    requirement: 'PPB pre-registration examination and mandatory 1-year internship (BPharm) or enrolment/licensing (Diploma in Pharmaceutical Technology) before practising.',
    url: 'https://web.pharmacyboardkenya.org',
    match: '\\bpharmacy\\b|pharmaceutical technology'
  },
  {
    id: 'kmlttb',
    name: 'Kenya Medical Laboratory Technicians and Technologists Board (KMLTTB)',
    act: 'Medical Laboratory Technicians and Technologists Act (Cap. 253A)',
    requirement: 'KMLTTB indexing, board licensing examination and annual practising licence before working in a clinical laboratory.',
    url: 'https://kmlttb.org',
    match: 'medical laboratory'
  },
  {
    id: 'kndi',
    name: 'Kenya Nutritionists and Dieticians Institute (KNDI)',
    act: 'Nutritionists and Dieticians Act (Cap. 253B)',
    requirement: 'KNDI indexing during training, national licensure examination and registration to practise as a nutritionist or dietician.',
    url: 'https://kndi.institute',
    match: 'nutrition and dietetics|human nutrition|clinical nutrition'
  },
  {
    id: 'phote',
    name: 'Public Health Officers and Technicians Council (PHOTC)',
    act: 'Public Health Officers (Training, Registration and Licensing) Act, 2013',
    requirement: 'PHOTC registration and annual practising licence for public health and environmental health practitioners.',
    url: 'https://photc.go.ke',
    match: 'public health|environmental health'
  },
  {
    id: 'ebk',
    name: 'Engineers Board of Kenya (EBK)',
    act: 'Engineers Act, 2011',
    requirement: 'Check that your specific university engineering degree is EBK-accredited before enrolling; register as a Graduate Engineer on graduation, then complete supervised experience for Professional Engineer registration.',
    url: 'https://ebk.go.ke',
    match: '(civil|electrical|mechanical|mechatronic|agricultural|chemical|geospatial|biosystems|aeronautical|marine|industrial|petroleum|telecommunication|mining|structural).*engineering',
    levels: ['degree']
  },
  {
    id: 'ketrb',
    name: 'Kenya Engineering Technology Registration Board (KETRB)',
    act: 'Engineering Technology Act, 2016',
    requirement: 'Registration as an Engineering Technologist (BTech/Higher Diploma) or Engineering Technician (Diploma/Certificate) to practise legally in Kenya.',
    url: 'https://ketrb.go.ke',
    match: 'engineering technology|(civil|electrical|mechanical|automotive|telecommunication|refrigeration|mechatronic|instrumentation).*engineering',
    levels: ['diploma', 'certificate', 'artisan']
  },
  {
    id: 'boraqs',
    name: 'Board of Registration of Architects and Quantity Surveyors (BORAQS)',
    act: 'Architects and Quantity Surveyors Act (Cap. 525)',
    requirement: 'At least 2 years of supervised post-graduation practical experience and BORAQS professional examinations before registration as an Architect or Quantity Surveyor.',
    url: 'https://boraqs.or.ke',
    match: '\\barchitecture\\b|architectural studies|quantity surveying'
  },
  {
    id: 'cle',
    name: 'Council of Legal Education (CLE) & Law Society of Kenya (LSK)',
    act: 'Legal Education Act, 2012 & Advocates Act (Cap. 16)',
    requirement: 'After an LLB degree, complete the Advocates Training Programme (ATP) at the Kenya School of Law, pass the Bar examinations and complete 6 months of pupillage before admission as an Advocate.',
    url: 'https://cle.or.ke',
    match: '\\blaws?\\b|\\bllb\\b',
    levels: ['degree']
  },
  {
    id: 'icpak',
    name: 'KASNEB & Institute of Certified Public Accountants of Kenya (ICPAK)',
    act: 'Accountants Act, 2008',
    requirement: 'A commerce or accounting degree does not make you a practising accountant on its own; complete KASNEB CPA examinations and register with ICPAK for statutory audit and accounting practice.',
    url: 'https://icpak.com',
    match: '\\baccountancy\\b|\\baccounting\\b|\\bcpa\\b|certified public accountant'
  },
  {
    id: 'tsc',
    name: 'Teachers Service Commission (TSC)',
    act: 'Teachers Service Commission Act, 2012',
    requirement: 'Mandatory TSC registration (meeting subject-combination and KCSE grade rules) before you can legally teach in any public or private school in Kenya.',
    url: 'https://www.tsc.go.ke',
    match: 'bachelor of education|b\\.?ed\\b|teacher education|primary teacher|secondary teacher|early childhood.*education|ecde|special needs education'
  },
  {
    id: 'kvb',
    name: 'Kenya Veterinary Board (KVB)',
    act: 'Veterinary Surgeons and Veterinary Para-Professionals Act, 2011',
    requirement: 'KVB internship/registration and annual retention licence to practise as a veterinary surgeon (BVM) or animal health para-professional (Diploma/Certificate).',
    url: 'https://kenyavetboard.or.ke',
    match: 'veterinary medicine|\\bbvm\\b|animal health'
  },
  {
    id: 'kcaa',
    name: 'Kenya Civil Aviation Authority (KCAA)',
    act: 'Civil Aviation Act, 2013',
    requirement: 'Training must be at a KCAA Approved Training Organisation (ATO), followed by KCAA licensing examinations and ratings for aircraft maintenance, air traffic control or flight dispatch.',
    url: 'https://kcaa.or.ke',
    match: 'aeronautical|aircraft maintenance|air traffic|flight dispatch|aviation|cabin crew'
  },
  {
    id: 'kma',
    name: 'Kenya Maritime Authority (KMA)',
    act: 'Merchant Shipping Act, 2009',
    requirement: 'STCW mandatory safety certification, approved sea-time and KMA Certificate of Competency examinations for seafaring and marine engineering officers.',
    url: 'https://kma.go.ke',
    match: '\\bmaritime\\b|marine engineering|nautical science|seafarer'
  },
  {
    id: 'epra',
    name: 'Energy and Petroleum Regulatory Authority (EPRA)',
    act: 'Energy Act, 2019',
    requirement: 'EPRA electrical worker or solar PV technician licensing (Class C2 up to A1 / T1–T3) after trade qualification and supervised field experience to sign off installations.',
    url: 'https://www.epra.go.ke',
    match: 'electrical installation|electrical wireman|solar pv|solar photovoltaic'
  },
  {
    id: 'nca',
    name: 'National Construction Authority (NCA)',
    act: 'National Construction Authority Act, 2011',
    requirement: 'NCA accreditation for site supervisors and skilled construction workers (plumbers, masons, carpenters, steel fixers) alongside TVET/NITA trade certification.',
    url: 'https://nca.go.ke',
    match: '\\bmasonry\\b|\\bplumbing\\b|carpentry|building technology|building and construction|construction management|welding and fabrication'
  }
];

/* Return the primary statutory regulator for a course record, or null when no
 * specific licensing body applies. Order in REGULATORS resolves overlap (e.g.
 * marine engineering matches EBK/KETRB or KMA — we check KMA/KCAA first via
 * explicit priority check so maritime/aviation never get swallowed). */
function matchRegulator(course) {
  if (!course || !course.name) return null;
  const name = String(course.name);
  const level = course.level || '';
  /* Priority check for aviation and maritime before general engineering */
  const priorityIds = ['kcaa', 'kma', 'epra'];
  for (const pid of priorityIds) {
    const reg = REGULATORS.find((r) => r.id === pid);
    if (reg && new RegExp(reg.match, 'i').test(name)) {
      if (!reg.levels || reg.levels.includes(level)) return reg;
    }
  }
  for (const reg of REGULATORS) {
    if (priorityIds.includes(reg.id)) continue;
    if (reg.levels && !reg.levels.includes(level)) continue;
    if (new RegExp(reg.match, 'i').test(name)) return reg;
  }
  return null;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { REGULATORS, matchRegulator };
}
