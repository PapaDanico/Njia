/* Njia — /after-kcse/: what to do in the weeks after KCSE results.
 *
 * WHAT THIS FILE HOLDS.
 *
 * The sourced facts behind the page, and the page's sections. Every external
 * fact (a date, a fee, a rule, a portal address) is a record in `facts`, with
 * its source, publisher, the date it was checked and how it was read. Section
 * items either point at a fact by id or carry Njia's own plain advice, which
 * may not state a figure or a date. tools/build-after-kcse.mjs renders the
 * page; tests/after-kcse.test.js guards it.
 *
 * RULES.
 *
 * - A dated claim names its year in the same sentence. The KCSE 2026 results
 *   are due in January 2027 with no day announced, and every KUCCPS date on
 *   the page is from the 2026 cycle. Those are marked `last_year: true` and
 *   the page shows them under a heading that says they are last year's dates,
 *   for orientation only.
 * - `read: 'full'` means the publisher's own page or document was read in full
 *   (a PDF extracted with pdftotext counts). `read: 'own_domain_summary'`
 *   means the publisher's own page was read through a fetch summary. `read:
 *   'summary'` means a news report, and then `corroborated_by` must name a
 *   second outlet that agrees.
 * - Nothing here works out cluster points or predicts a placement. KUCCPS says
 *   self-calculated points are wrong, and the page says so.
 * - Grade counts are NOT in this file. The generator reads them from
 *   data/courses.js, so they cannot go stale against the catalogue.
 */

const CHECKED = '2026-12-12';
const f = (o) => Object.assign({ checked: CHECKED, corroborated_by: null, year: null, last_year: false }, o);

const KNEC_SPEECH = {
  source_name: 'Cabinet Secretary for Education, speech on the release of the 2025 KCSE results (9 January 2026)',
  source_url: 'https://www.education.go.ke/sites/default/files/CS%20SPEECH%20-KCSE%20RELEASE%20OF%202025%20RESULTS.pdf',
  publisher: 'Ministry of Education',
  read: 'full'
};
const KNEC_FAQ = {
  source_name: 'KNEC frequently asked questions (undated page)',
  source_url: 'https://www.knec.ac.ke/faq-page/',
  publisher: 'Kenya National Examinations Council (KNEC)',
  read: 'own_domain_summary'
};
const KUCCPS_FAQ_PAGE = {
  source_name: 'KUCCPS frequently asked questions',
  source_url: 'https://kuccps.net/node/139',
  publisher: 'KUCCPS',
  read: 'full'
};
const KUCCPS_OPENING = {
  source_name: 'KUCCPS news: application window for 2026 placement opens (8 April 2026)',
  source_url: 'https://kuccps.net/node/309',
  publisher: 'KUCCPS',
  read: 'full'
};
const KUCCPS_RELEASE_MAY = {
  source_name: 'KUCCPS media release: final call as the application portal closes (6 May 2026)',
  source_url: 'https://www.kuccps.net/sites/default/files/2026-05/Media%20Release%20-%20KUCCPS%20Final%20Urgent%20Call%20for%20Applications%20-%206.5.2026%20C.pdf',
  publisher: 'KUCCPS',
  read: 'full'
};
const KUCCPS_FAQ_PDF = {
  source_name: '2026 KUCCPS applications: frequently asked questions (May 2026)',
  source_url: 'https://www.kuccps.net/sites/default/files/2026-05/2026%20KUCCPS%20APPLICATIONS%20FREQUENTLY%20ASKED%20QUESTIONS.pdf',
  publisher: 'KUCCPS',
  read: 'full'
};
const KUCCPS_PLACEMENT_SPEECH = {
  source_name: 'Cabinet Secretary for Education, speech on the release of 2026/27 KUCCPS placement results (8 July 2026)',
  source_url: 'https://kuccps.net/sites/default/files/2026-07/CS%20Speech%20-%202026%20Release%20of%20Placement%20Results.pdf',
  publisher: 'KUCCPS',
  read: 'full'
};
const HEF_HOME = {
  source_name: 'Higher Education Financing portal, home page',
  source_url: 'https://www.hef.co.ke/',
  publisher: 'Higher Education Financing (HEF)',
  read: 'full'
};

const AFTER_KCSE = {
  facts: [
    /* ---- Results ---- */
    f({ id: 'results_2026_due', year: 2027,
      text: 'The Cabinet Secretary for Education said on 20 November 2026 that the 2026 KCSE results are targeted for January 2027. No release day had been announced when this page was checked on 12 December 2026.',
      source_name: 'Report of the Cabinet Secretary’s statement at the close of the 2026 KCSE examinations (20 November 2026)',
      source_url: 'https://allafrica.com/stories/202611200414.html',
      publisher: 'AllAfrica (Capital FM)', read: 'summary',
      corroborated_by: 'Nation; Kenyans.co.ke (both 20 November 2026)' }),
    f({ id: 'results_2025_day', year: 2026, last_year: true,
      text: 'Last year, the 2025 KCSE results were released on 9 January 2026.',
      ...KNEC_SPEECH }),
    f({ id: 'results_2025_channel',
      text: 'For the 2025 results, the release speech said each candidate’s results would be online at results.knec.ac.ke (also linked from the KNEC website), opened with the index number and any one of the names used at registration.',
      ...KNEC_SPEECH }),
    f({ id: 'results_2025_sms', year: 2026,
      text: 'News reports in January 2026 said the SMS short code was not offered for the 2025 results, although some online guides still advertised one. KNEC announces the channel on release day: use what it names, not a number forwarded on WhatsApp.',
      source_name: 'How to check 2025 KCSE results (11 January 2026)',
      source_url: 'https://www.the-star.co.ke/news/2026-01-11-how-to-check-2025-kcse-results',
      publisher: 'The Star', read: 'summary',
      corroborated_by: 'Capital FM (January 2026)' }),
    f({ id: 'result_slips',
      text: 'KNEC’s own FAQ says printed result slips go to schools through the Sub-County Directors of Education, and that certificates reach schools some months after the examination. Your school is where you collect them.',
      ...KNEC_FAQ }),
    f({ id: 'no_remarking',
      text: 'KNEC’s FAQ page says: “Currently KNEC does not do remarking.”',
      ...KNEC_FAQ }),

    /* ---- Clusters ---- */
    f({ id: 'cluster_definition',
      text: 'Weighted cluster points measure your performance in the four subjects a degree asks for, against the best candidates of your KCSE year. A cut-off point is the weighted cluster points of the last student placed in that programme.',
      ...KUCCPS_FAQ_PAGE }),
    f({ id: 'cluster_no_self',
      text: 'KUCCPS advises applicants not to work out their own cluster points, because doing so gives incorrect points. It computes them using performance indices from KNEC that candidates are not given, and shows each applicant their own points in the KUCCPS student portal.',
      ...KUCCPS_FAQ_PAGE }),

    /* ---- The KUCCPS cycle, as it ran in 2026 ---- */
    f({ id: 'kuccps_open_2026', year: 2026, last_year: true,
      text: 'In 2026, the KUCCPS application for universities, colleges and TVET opened on 7 April 2026 and ran until 6 May 2026.',
      ...KUCCPS_OPENING }),
    f({ id: 'kuccps_revision_2026', year: 2026, last_year: true,
      text: 'After the main window closed, KUCCPS reopened for a Second Revision from 16 to 22 May 2026, for applicants who missed the deadline or did not secure their first choices.',
      ...KUCCPS_RELEASE_MAY }),
    f({ id: 'kuccps_final_2026', year: 2026, last_year: true,
      text: 'The final degree application window closed on 1 June 2026, and the TVET application round of May and June 2026 closed on 8 June 2026.',
      ...KUCCPS_FAQ_PDF }),
    f({ id: 'kuccps_results_2026', year: 2026, last_year: true,
      text: 'The 2026/27 placement results were released on 8 July 2026.',
      ...KUCCPS_PLACEMENT_SPEECH }),
    f({ id: 'kuccps_basket_2026', year: 2026,
      text: 'In May 2026 KUCCPS warned that many applicants had put courses in the “Course Basket” without pressing the final submit button: “Adding programmes in the basket is not an application.”',
      ...KUCCPS_RELEASE_MAY }),
    f({ id: 'kuccps_fee',
      text: 'KUCCPS states its application fee as Ksh 1,500, and a revision of choices uses the same payment transaction code, so you do not pay again.',
      ...KUCCPS_FAQ_PAGE }),
    f({ id: 'kuccps_choices',
      text: 'You can apply for up to six degree courses, and up to four diploma, certificate and artisan courses.',
      ...KUCCPS_FAQ_PAGE }),
    f({ id: 'kuccps_eligibility_2026', year: 2026,
      text: 'In the 2026 cycle, anyone who sat KCSE from 2000 to 2025 could apply for TVET programmes with any grade from A to E, while degree applications were open to 2025 candidates with C+ and above.',
      ...KUCCPS_FAQ_PDF }),
    f({ id: 'tvet_continuous_2026', year: 2026,
      text: 'KUCCPS described TVET placement as continuous in 2026: TVET applicants could report to college from May 2026, while degree students joined universities from September 2026.',
      ...KUCCPS_OPENING }),
    f({ id: 'kuccps_capacity_2026', year: 2026,
      text: 'For 2026 placement, KUCCPS reported 322,396 approved degree places in universities and 1,132,531 places in middle-level colleges for diplomas, certificates and artisan courses.',
      ...KUCCPS_OPENING }),
    f({ id: 'kcse_2025_split',
      text: 'Of 980,444 eligible 2025 KCSE candidates, KUCCPS reported 268,700 with C+ and above, and 711,744 with C plain to E who qualified for public colleges and other TVET institutions.',
      ...KUCCPS_OPENING }),
    f({ id: 'kuccps_sponsorship',
      text: 'KUCCPS describes its mandate as placing students in public and private universities and colleges under Government sponsorship.',
      ...KUCCPS_RELEASE_MAY }),

    /* ---- Not placed ---- */
    f({ id: 'self_sponsored',
      text: 'Universities also admit self-sponsored students who apply to them directly, outside KUCCPS. The University of Nairobi, for example, takes self-sponsored applications online, and says it uses no agents.',
      source_name: 'University of Nairobi, Department of Finance and Accounting: how to apply',
      source_url: 'https://financeaccounting.uonbi.ac.ke/basic-page/how-apply',
      publisher: 'University of Nairobi', read: 'own_domain_summary',
      corroborated_by: 'K24 Digital, “Can you join university or college without KUCCPS?” (9 July 2026)' }),
    f({ id: 'late_degree_request',
      text: 'KUCCPS says a candidate who qualified for a degree in an earlier year but did not apply should email info@kuccps.ac.ke with their name, KCSE index number, KCSE year and the reason, and KUCCPS will advise on next steps.',
      ...KUCCPS_FAQ_PDF }),
    f({ id: 'transfer_two_years',
      text: 'KUCCPS says a student placed in a diploma or certificate who qualified for a degree can, within two years of placement, apply for an inter-institutional transfer to a degree programme.',
      ...KUCCPS_FAQ_PDF }),
    f({ id: 'kmtc_repeat_2026', year: 2026,
      text: 'In April 2026 KUCCPS said candidates who had repeated specific subjects to qualify for KMTC programmes were eligible to apply for the KMTC September 2026 intake.',
      ...KUCCPS_OPENING }),
    f({ id: 'repeat_rules',
      text: 'KNEC’s FAQ says a repeat candidate can only sit subjects taken at the first attempt, and that repeating some subjects (fewer than seven) does not change the mean grade from the first sitting.',
      ...KNEC_FAQ }),
    f({ id: 'repeat_register',
      text: 'To re-sit KCSE as a private candidate, you register at the Sub-County Director of Education office after paying the KNEC fee. For the 2026 examination that registration closed on 31 March 2026, with no extension.',
      ...KNEC_FAQ,
      year: 2026,
      corroborated_by: 'Nairobi Leo (7 March 2026)' }),

    /* ---- Paying for it ---- */
    f({ id: 'hef_after_placement',
      text: 'The HEF portal requires an official admission letter from the university or TVET college where you were placed before you apply. Funding combines scholarships, loans and a household contribution, on a scale set by your assessed level of need.',
      ...HEF_HOME }),
    f({ id: 'hef_window_2026', year: 2026, last_year: true,
      text: 'In 2026 the HEF portal opened to first-time applicants in July 2026, after KUCCPS released placement results.',
      source_name: 'Universities Fund opens 2026/27 scholarship applications (13 July 2026)',
      source_url: 'https://the-star.co.ke/news/2026-07-13-universities-fund-opens-2026-27-scholarship-applications',
      publisher: 'The Star', read: 'summary',
      corroborated_by: 'The Kenya Times (8 July 2026); Capital FM' }),
    f({ id: 'hef_free',
      text: 'HEF’s own portal warns: “Do not fall prey to online fraud. Our services are free.”',
      ...HEF_HOME }),

    /* ---- Where to check ---- */
    f({ id: 'kuccps_contacts',
      text: 'KUCCPS: www.kuccps.ac.ke; student portal students.kuccps.net (log in with your KCSE index number, KCSE year and a password); phone 020 5137400 or 0713 924444; email info@kuccps.ac.ke. Its official social accounts are @KUCCPS_Official on X and @The.Placement.Service on Facebook.',
      ...KUCCPS_FAQ_PAGE }),
    f({ id: 'kuccps_huduma',
      text: 'KUCCPS listed free application help at its 59 Huduma Centres and at its offices in ACK Garden House, Nairobi, during the 2026 cycle.',
      ...KUCCPS_FAQ_PDF, year: 2026 })
  ],

  /* Sections in reading order. `njia` items are Njia's own advice: no figure,
     no date, links only to Njia pages ([text](/path/)). The grade table is
     drawn by the generator between the intro and the items of 'grade'. */
  sections: [
    { id: 'first-48-hours', title: 'The first 48 hours',
      items: [
        { fact: 'results_2026_due' },
        { fact: 'results_2025_channel' },
        { fact: 'results_2025_sms' },
        { njia: 'Write down your index number and your mean grade, and the grade in each subject. Subject grades matter: many courses ask for a grade in English, Maths or a science as well as a mean grade.' },
        { fact: 'result_slips' },
        { fact: 'no_remarking' },
        { njia: 'Do not pay anyone who offers to change, remark or “upgrade” a result. Do not pay anyone for a list of courses or a cluster score: KUCCPS shows your own cluster points on its student portal when applications open.' },
        { njia: 'You do not have to decide anything this week. Last year the KUCCPS application did not open until April 2026 (see the dates below). Use the time to look at what your grade opens, and to talk it through at home.' }
      ] },
    { id: 'grade', title: 'What your grade opens',
      items: [
        { fact: 'kcse_2025_split' },
        { fact: 'kuccps_capacity_2026' },
        { njia: 'Most people who sit KCSE score below C+, and there is a real route at every grade. Pick your grade in the table to see every course Njia lists that is open to it, with fees where they are published. Check the subject requirements on each course, not only the mean grade.' },
        { fact: 'cluster_definition' },
        { fact: 'cluster_no_self' },
        { njia: 'So Njia does not offer a cluster calculator, and you should not pay for one. Read [what a cut-off point really is](/help/#what-is-a-cut-off-point-really) and [how to find your own cluster points](/help/#how-do-i-find-my-own-cluster-points).' }
      ] },
    { id: 'deadlines', title: 'The next deadlines to watch',
      intro: 'No date for this year’s KUCCPS application has been announced. The dates below are last year’s, so you know roughly what happens and in what order. Do not plan around them as this year’s dates.',
      subhead: 'Last year’s dates, for orientation only',
      items: [
        { fact: 'results_2025_day' },
        { fact: 'kuccps_open_2026' },
        { fact: 'kuccps_revision_2026' },
        { fact: 'kuccps_final_2026' },
        { fact: 'kuccps_results_2026' },
        { fact: 'hef_window_2026' }
      ],
      after: [
        { fact: 'kuccps_basket_2026' },
        { fact: 'kuccps_fee' },
        { fact: 'kuccps_choices' },
        { njia: 'Watch kuccps.ac.ke and the official KUCCPS accounts for this year’s dates. When a window opens, apply early and press submit: a course in the basket is not an application. Read [how to order your choices](/help/#how-should-i-order-my-choices-on-the-form).' }
      ] },
    { id: 'paying', title: 'Paying for it',
      items: [
        { fact: 'hef_after_placement' },
        { njia: 'So the order is: apply through KUCCPS, get placed, download your admission letter from the institution, then apply on the HEF portal. Read [how government funding works now](/help/#how-does-government-funding-work-now) and what a [public university will actually charge](/help/#a-public-university-shows-no-fee-so-what-will-i-actually-pay).' },
        { njia: 'Two more sources reach students at every grade: the [NG-CDF bursary](/help/#ng-cdf) in your constituency and your county bursary. Their windows are short, so ask your constituency office early. Gather your documents now: see [what to have ready before any funding window](/help/#what-documents-should-i-have-ready-before-any-funding-window), and whether you can [combine funding sources](/help/#can-i-stack-funding-sources).' },
        { njia: 'If you are placed but the money is not there, read [what your options are](/help/#i-have-been-placed-but-we-cannot-raise-the-money-what-are-my).' }
      ] },
    { id: 'not-placed', title: 'If you were not placed, or missed the cut-off',
      items: [
        { njia: 'Missing a cut-off is common and it is not the end of the road. Here are the routes the official sources describe.' },
        { fact: 'kuccps_eligibility_2026' },
        { fact: 'tvet_continuous_2026' },
        { fact: 'kuccps_sponsorship' },
        { fact: 'self_sponsored' },
        { fact: 'transfer_two_years' },
        { fact: 'late_degree_request' },
        { njia: 'Private colleges and county vocational training centres take applications directly. Before you pay any of them, [check the college is licensed](/help/#how-do-i-check-a-college-is-licensed-before-i-pay). See also [I missed the main KUCCPS window: is it over?](/help/#i-missed-the-main-kuccps-window-is-it-over) and [is a trade worth it, or should I retake?](/help/#is-a-trade-actually-worth-it-or-should-i-retake)' },
        { fact: 'kmtc_repeat_2026' },
        { fact: 'repeat_rules' },
        { fact: 'repeat_register' }
      ] },
    { id: 'scams', title: 'Scams to avoid',
      items: [
        { fact: 'hef_free' },
        { njia: 'No genuine scholarship asks you to pay to apply. Nobody can sell you a placement, a better cut-off or a changed result. An admission letter that asks you to call a WhatsApp number, or to send a “service fee” to a personal M-Pesa number, is a warning sign. Read [does any real scholarship ask me to pay a registration fee?](/help/#does-any-real-scholarship-ask-me-to-pay-a-registration-fee)' },
        { njia: 'Pay KUCCPS only through its own portal, and only the fee it states. If someone contacts you first, hang up and find the official number yourself.' }
      ] },
    { id: 'check', title: 'Where to check everything',
      items: [
        { fact: 'kuccps_contacts' },
        { fact: 'kuccps_huduma' },
        { njia: 'KNEC publishes results; KUCCPS places students; HEF handles government scholarships and loans; the [official sources page](/research/sources/) lists each body and what it can and cannot confirm. Njia is independent and is not affiliated with any of them.' }
      ] }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { AFTER_KCSE };
}
