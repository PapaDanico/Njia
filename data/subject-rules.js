/* Njia — KCSE Subject-Requirement Rules for Kenyan Degree & Diploma Families
 *
 * IMPORTANT BOUNDARY:
 * Njia checks SUBJECT ELIGIBILITY ONLY — it does not offer a cluster
 * calculator and never computes unofficial weighted cluster points.
 * Official weighted cluster points and programme cut-offs are published and
 * computed exclusively by KUCCPS at https://students.kuccps.net.
 *
 * Sources:
 * - KUCCPS Degree Cluster Document (published minimum subject requirements for
 *   university degree clusters)
 * - KMTC Minimum Entry Requirements (kmtc.ac.ke)
 * - TVETA / KNEC / CDACC national craft & diploma entry standards
 *
 * Loaded lazily via PAGE_MODULE.decide / discover / counsellor and cached
 * offline in sw.js CACHE_ASSETS.
 */

const KCSE_SUBJECTS = [
  { id: 'eng', label: 'English' },
  { id: 'kis', label: 'Kiswahili' },
  { id: 'mat', label: 'Mathematics' },
  { id: 'bio', label: 'Biology' },
  { id: 'che', label: 'Chemistry' },
  { id: 'phy', label: 'Physics' },
  { id: 'hum', label: 'Best Humanity / Business (Geo, Hist, CRE, Bus)' },
  { id: 'tech', label: 'Best Applied / Technical (Comp, Agri, Home Sci, etc.)' }
];

/* Each rule checks:
 * - minMean: minimum KCSE mean grade for the family
 * - reqAll: array of { anyOf: [subjectId...], min: grade, label: string }
 *   (every clause in reqAll must be satisfied)
 * - cluster: Njia cluster ID for quick Decide filtering
 * - source: named public source
 */
const SUBJECT_REQUIREMENT_RULES = [
  {
    id: 'medicine',
    name: 'Medicine, Surgery & Dentistry (MBChB / BDS)',
    level: 'degree',
    cluster: 'carer',
    minMean: 'C+',
    reqAll: [
      { anyOf: ['bio'], min: 'B', label: 'Biology (B)' },
      { anyOf: ['che'], min: 'B', label: 'Chemistry (B)' },
      { anyOf: ['mat', 'phy'], min: 'B', label: 'Mathematics or Physics (B)' },
      { anyOf: ['eng', 'kis'], min: 'B', label: 'English or Kiswahili (B)' }
    ],
    note: 'Extremely competitive — official KUCCPS cut-offs routinely require an A- or A mean grade. Confirm the current cycle cluster points on students.kuccps.net.',
    source: 'KUCCPS Degree Cluster 13 (Medicine, Veterinary & Related)'
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy (BPharm)',
    level: 'degree',
    cluster: 'carer',
    minMean: 'C+',
    reqAll: [
      { anyOf: ['che'], min: 'C+', label: 'Chemistry (C+)' },
      { anyOf: ['bio'], min: 'C+', label: 'Biology (C+)' },
      { anyOf: ['mat', 'phy'], min: 'C+', label: 'Mathematics or Physics (C+)' },
      { anyOf: ['eng', 'kis'], min: 'C+', label: 'English or Kiswahili (C+)' }
    ],
    note: 'PPB-regulated degree with a mandatory 1-year internship after graduation. Confirm programme-specific cut-offs on students.kuccps.net.',
    source: 'KUCCPS Degree Cluster 13 & Pharmacy and Poisons Board'
  },
  {
    id: 'nursing_deg',
    name: 'Nursing (BSc Nursing)',
    level: 'degree',
    cluster: 'carer',
    minMean: 'C+',
    reqAll: [
      { anyOf: ['bio'], min: 'C+', label: 'Biology (C+)' },
      { anyOf: ['che'], min: 'C+', label: 'Chemistry (C+)' },
      { anyOf: ['mat', 'phy'], min: 'C+', label: 'Mathematics or Physics (C+)' },
      { anyOf: ['eng', 'kis'], min: 'C+', label: 'English or Kiswahili (C+)' }
    ],
    note: 'Oversubscribed at degree level; if cluster points fall short, KMTC Diploma in Kenya Registered Community Health Nursing (KRCHN) opens the same profession from C plain.',
    source: 'KUCCPS Degree Cluster 13 & Nursing Council of Kenya (NCK)'
  },
  {
    id: 'kmtc_diploma',
    name: 'KMTC Health Diplomas (KRCHN Nursing, Clinical Medicine, Lab, Pharmacy Tech)',
    level: 'diploma',
    cluster: 'carer',
    minMean: 'C',
    reqAll: [
      { anyOf: ['eng', 'kis'], min: 'C', label: 'English or Kiswahili (C)' },
      { anyOf: ['bio'], min: 'C', label: 'Biology (C)' },
      { anyOf: ['che', 'phy', 'mat'], min: 'C-', label: 'Chemistry, Physics or Maths (C-)' }
    ],
    note: 'Clinical Medicine and Pharmaceutical Technology specifically require Chemistry at C; Medical Laboratory requires Biology and Chemistry at C. Confirm exact cadre rules at kmtc.ac.ke.',
    source: 'KMTC Minimum Entry Requirements (kmtc.ac.ke)'
  },
  {
    id: 'engineering_deg',
    name: 'Engineering Degrees (Civil, Electrical, Mechanical, Mechatronic)',
    level: 'degree',
    cluster: 'tech',
    minMean: 'C+',
    reqAll: [
      { anyOf: ['mat'], min: 'C+', label: 'Mathematics (C+)' },
      { anyOf: ['phy'], min: 'C+', label: 'Physics (C+)' },
      { anyOf: ['che'], min: 'C+', label: 'Chemistry (C+)' },
      { anyOf: ['eng', 'kis'], min: 'C+', label: 'English or Kiswahili (C+)' }
    ],
    note: 'Must confirm EBK accreditation for the specific university before enrolling. Without Chemistry or C+ mean, Diploma in Engineering at a National Polytechnic ladders through KETRB.',
    source: 'KUCCPS Degree Cluster 7 (Engineering, Engineering Technology & Related)'
  },
  {
    id: 'architecture',
    name: 'Architecture & Quantity Surveying (BArch / BSc QS)',
    level: 'degree',
    cluster: 'creator',
    minMean: 'C+',
    reqAll: [
      { anyOf: ['mat'], min: 'C+', label: 'Mathematics (C+)' },
      { anyOf: ['phy'], min: 'C+', label: 'Physics (C+)' },
      { anyOf: ['eng', 'kis'], min: 'C+', label: 'English or Kiswahili (C+)' },
      { anyOf: ['hum', 'che', 'tech'], min: 'C+', label: 'Geography/Humanity, Chemistry or Technical (C+)' }
    ],
    note: 'BORAQS-regulated professions requiring 2+ years supervised practice and professional exams after graduation.',
    source: 'KUCCPS Degree Cluster 8 (Architecture, Building Construction & Related)'
  },
  {
    id: 'cs_it',
    name: 'Computer Science, Software Engineering & IT Degrees',
    level: 'degree',
    cluster: 'tech',
    minMean: 'C+',
    reqAll: [
      { anyOf: ['mat'], min: 'C+', label: 'Mathematics (C+)' },
      { anyOf: ['phy', 'che', 'tech'], min: 'C+', label: 'Physics, Chemistry or Computer/Technical (C+)' }
    ],
    note: 'Pure Computer Science at several public universities asks for Physics C+; BSc IT and Business IT are often more flexible on Physics. Confirm per university on students.kuccps.net.',
    source: 'KUCCPS Degree Cluster 9 (Computing, IT & Related)'
  },
  {
    id: 'law',
    name: 'Bachelor of Laws (LLB)',
    level: 'degree',
    cluster: 'people_leader',
    minMean: 'C+',
    reqAll: [
      { anyOf: ['eng', 'kis'], min: 'B', label: 'English or Kiswahili (B plain)' }
    ],
    note: 'Statutory requirement under the Legal Education Act (CLE): minimum B plain in English or Kiswahili, plus C+ mean grade. Followed by Kenya School of Law (ATP) and 6-month pupillage.',
    source: 'KUCCPS Degree Cluster 1 (Law) & Council of Legal Education'
  },
  {
    id: 'business_actuarial',
    name: 'Commerce, Accounting, Finance & Economics Degrees',
    level: 'degree',
    cluster: 'numbers',
    minMean: 'C+',
    reqAll: [
      { anyOf: ['mat'], min: 'C', label: 'Mathematics (C plain; B for Actuarial Science)' },
      { anyOf: ['eng', 'kis'], min: 'C', label: 'English or Kiswahili (C)' }
    ],
    note: 'Actuarial Science and Quantitative Economics typically require Mathematics B or B+. Professional accounting practice requires KASNEB CPA exams and ICPAK registration.',
    source: 'KUCCPS Degree Cluster 2 (Business, Hospitality & Related)'
  },
  {
    id: 'education',
    name: 'Bachelor of Education (Arts / Science)',
    level: 'degree',
    cluster: 'people_leader',
    minMean: 'C+',
    reqAll: [
      { anyOf: ['eng', 'kis', 'hum', 'mat', 'bio', 'che', 'phy'], min: 'C+', label: 'At least C+ in your two intended teaching subjects' }
    ],
    note: 'TSC registers teachers only if you hold C+ in BOTH teaching subjects. Remember: ~369,000 trained teachers are already waiting for TSC permanent recruitment.',
    source: 'KUCCPS Degree Cluster 19 (Education) & Teachers Service Commission (TSC)'
  },
  {
    id: 'agriculture_vet',
    name: 'Agriculture, Agribusiness & Veterinary Medicine',
    level: 'degree',
    cluster: 'maker',
    minMean: 'C+',
    reqAll: [
      { anyOf: ['bio'], min: 'C+', label: 'Biology (C+)' },
      { anyOf: ['che', 'tech'], min: 'C', label: 'Chemistry or Agriculture/Technical (C; Chem C+ for Vet Med)' }
    ],
    note: 'Veterinary Medicine (BVM) requires Biology C+, Chemistry C+, and Mathematics or Physics C+, plus Kenya Veterinary Board (KVB) registration.',
    source: 'KUCCPS Degree Cluster 11 & 13 (Agriculture / Veterinary)'
  },
  {
    id: 'tvet_diploma_craft',
    name: 'TVET Diplomas (C-), Craft Certificates (D) & Artisan Courses (E / Open)',
    level: 'diploma',
    cluster: 'maker',
    minMean: 'E',
    reqAll: [],
    note: 'TVET placement is continuous. Technical diplomas generally require C- (with Maths/Physics or Chemistry for engineering diplomas); Craft Certificates start from D plain; Artisan Level 4 and VTC trades are open from E or KCPE.',
    source: 'KUCCPS TVET Placement Guidelines & KNQA / TVETA Standards'
  }
];

function evaluateSubjectReadiness(meanGrade, subjectGrades) {
  const order = ['E', 'D-', 'D', 'D+', 'C-', 'C', 'C+', 'B-', 'B', 'B+', 'A-', 'A'];
  const rank = (g) => order.indexOf(g);
  const grades = subjectGrades && typeof subjectGrades === 'object' ? subjectGrades : {};

  return SUBJECT_REQUIREMENT_RULES.map((rule) => {
    const meanProvided = !!meanGrade && rank(meanGrade) !== -1;
    const meanMet = !meanProvided ? null : rank(meanGrade) >= rank(rule.minMean);

    const clauses = rule.reqAll.map((cl) => {
      const providedValues = cl.anyOf.map((id) => grades[id]).filter((g) => g && rank(g) !== -1);
      if (!providedValues.length) {
        return { label: cl.label, status: 'unknown' };
      }
      const best = Math.max(...providedValues.map(rank));
      return { label: cl.label, status: best >= rank(cl.min) ? 'met' : 'missed' };
    });

    const missedClauses = clauses.filter((c) => c.status === 'missed');
    const unknownClauses = clauses.filter((c) => c.status === 'unknown');

    let status = 'check';
    if (meanMet === false || missedClauses.length > 0) {
      status = 'missed';
    } else if ((meanMet === true || rule.minMean === 'E') && unknownClauses.length === 0) {
      status = 'met';
    }

    return {
      rule,
      status,
      meanMet,
      clauses,
      missedLabels: [
        ...(meanMet === false ? [`Mean grade ${rule.minMean}`] : []),
        ...missedClauses.map((c) => c.label)
      ],
      unknownLabels: [
        ...(meanMet === null && rule.minMean !== 'E' ? [`Mean grade ${rule.minMean}`] : []),
        ...unknownClauses.map((c) => c.label)
      ]
    };
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { KCSE_SUBJECTS, SUBJECT_REQUIREMENT_RULES, evaluateSubjectReadiness };
}
