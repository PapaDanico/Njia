/* Njia — the Application Clock must not count down to a date that has passed,
 * and must not run out of dates without telling anyone.
 *
 * WHY THIS FILE EXISTS.
 *
 * The Application Clock sits in the landing hero, above the fold, and is the
 * only thing on the site that tells a reader they have to act by a particular
 * day. It is computed from PLACEMENT_CALENDAR rather than written as prose,
 * and the comment above openPlacementWindows() explains why: "a hardcoded
 * 'applications close in May' quietly becomes a lie in June".
 *
 * That reasoning was right and the implementation had two holes in it, both
 * found by simulating dates in a real browser rather than by reading the code.
 *
 * ONE — NEGATIVE ZERO KEPT CLOSED WINDOWS ON SCREEN.
 *
 * The filter was `daysLeft >= 0` where daysLeft came from Math.ceil(). For a
 * window that closed within the previous 24 hours the quotient is a small
 * negative, and Math.ceil() of a small negative is -0. In JavaScript
 * `-0 >= 0` is true and `-0 === 0` is true, so the row survived the filter AND
 * matched the "Closes today" branch. On 15 August the hero rendered:
 *
 *     Inter-institutional transfer
 *     Closes today · closes 2026-08-14
 *
 * A row contradicting itself, where the half a reader acts on is the wrong
 * one, on the day after the deadline — the single day the mistake costs the
 * most, because it is the day someone still believes they can make it.
 *
 * TWO — THE CALENDAR EXPIRES AND NOTHING SAYS SO.
 *
 * Every window is a fixed date and the last one closes 2026-12-31. Simulated
 * at 2027-02-01 the clock does not crash; it silently falls back to four
 * funding rows reading "Rolling, opens with each intake" and "Varies — check
 * annually". No error, no notice, no test — the most time-critical component
 * on the site degrades to vagueness and looks completely healthy doing it.
 *
 * A silent expiry is a manual step nobody wrote down. This file turns it into
 * a build failure with a runway, so the calendar gets refreshed before it runs
 * out rather than after somebody notices.
 */
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const { PLACEMENT_CALENDAR, PLACEMENT_NEXT_CYCLE_CHECK } = require(path.join(root, 'data', 'placement.js'));

/* Same brace-matching reader the fee-basis guards use, so the function under
   test is the one the app ships rather than a copy written for the test. */
function extractFn(source, name) {
  const at = source.indexOf(`function ${name}(`);
  if (at === -1) throw new Error(`${name}() not found`);
  let depth = 0;
  for (let i = source.indexOf('{', at); i < source.length; i++) {
    if (source[i] === '{') depth++;
    else if (source[i] === '}') { depth--; if (depth === 0) return source.slice(at, i + 1); }
  }
  throw new Error('unbalanced braces');
}
const appSource = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
const openPlacementWindows = vm.runInNewContext(
  `${extractFn(appSource, 'openPlacementWindows')}; openPlacementWindows`,
  { PLACEMENT_CALENDAR, Date }
);

const DAY = 24 * 60 * 60 * 1000;

test('a window that has already closed is never shown', () => {
  /* Walked across each window's closing date at several times of day, because
     the bug was invisible at some hours and not others: the quotient only
     lands in the (-1, 0) interval that Math.ceil turns into -0 while "now" is
     less than a day past the close. */
  const bad = [];
  for (const w of PLACEMENT_CALENDAR) {
    const closesAt = new Date(`${w.closes}T23:59:59`).getTime();
    for (const offsetHours of [0.001, 1, 6, 12, 18, 23.9]) {
      const now = new Date(closesAt + offsetHours * 60 * 60 * 1000);
      const shown = openPlacementWindows(now).find((x) => x.name === w.name);
      if (shown) {
        bad.push(`${w.name} (closed ${w.closes}) still shown ${offsetHours}h later as `
          + `"${shown.daysLeft === 0 ? 'Closes today' : `${shown.daysLeft} days left`}"`);
      }
    }
  }
  assert.deepEqual(bad, [],
    `a closed placement window is still on the Application Clock: ${bad.slice(0, 3).join('; ')}. `
    + 'Filter on the millisecond difference, not on Math.ceil()\'s output — `-0 >= 0` is true.');
});

test('daysLeft is never negative zero', () => {
  /* Named separately from the filter test because the two failures are
     independent: a future refactor could filter correctly and still format
     -0 into the "Closes today" branch. Object.is is the only comparison that
     can see the difference. */
  const offenders = [];
  for (const w of PLACEMENT_CALENDAR) {
    const closesAt = new Date(`${w.closes}T23:59:59`).getTime();
    for (const ms of [-1, -1000, -DAY / 2, 0, 1000, DAY]) {
      for (const x of openPlacementWindows(new Date(closesAt - ms))) {
        if (Object.is(x.daysLeft, -0)) offenders.push(`${x.name} at offset ${ms}ms`);
      }
    }
  }
  assert.deepEqual(offenders, [],
    `daysLeft came out as -0, which renders as "Closes today" for a deadline that has passed: `
    + `${offenders.slice(0, 3).join('; ')}`);
});

test('an open window still counts down correctly', () => {
  /* The converse. A fix that dropped everything would also pass the two tests
     above, and the failure mode — an empty clock — looks like "no intakes are
     open" rather than like a bug. */
  const w = PLACEMENT_CALENDAR[0];
  const closesAt = new Date(`${w.closes}T23:59:59`).getTime();
  const opensAt = new Date(w.opens).getTime();
  const mid = new Date(Math.max(opensAt, closesAt - 10 * DAY));
  const shown = openPlacementWindows(mid).find((x) => x.name === w.name);
  assert.ok(shown, `${w.name} is not shown while it is open`);
  assert.ok(shown.daysLeft >= 0 && shown.daysLeft <= 11,
    `${w.name} shows ${shown.daysLeft} days left ten days before it closes`);
});

test('the placement calendar has not run out', () => {
  /* THE ONE THAT MATTERS MOST, because it is the only failure here that no
     amount of correct code prevents. Every window is a fixed date; when the
     last one passes, the Application Clock silently becomes four lines of
     "Varies — check annually" and nothing anywhere says the data expired.
     Simulated at 2027-02-01 that is exactly what it does.

     Ninety days of runway rather than zero: refreshing the calendar means
     finding the next KUCCPS and KMTC cycle dates, which is research against
     hosts this build cannot reach, so the warning has to arrive while there is
     still time to do it by hand. */
  const RUNWAY_DAYS = 90;
  const last = PLACEMENT_CALENDAR
    .map((w) => new Date(`${w.closes}T23:59:59`).getTime())
    .sort((a, b) => b - a)[0];
  const daysLeft = Math.floor((last - Date.now()) / DAY);

  /* Inside the runway, the honest state may be that the next cycle simply has
     not been announced - inventing an early-January window to satisfy this
     test would be the fabricated KMTC deadline all over again. A dated record
     of the search satisfies it, and expires after 30 days so the dates are
     still looked for every month. */
  const check = typeof PLACEMENT_NEXT_CYCLE_CHECK !== 'undefined' ? PLACEMENT_NEXT_CYCLE_CHECK : null;
  const checkAge = check ? Math.floor((Date.now() - new Date(check.checked).getTime()) / DAY) : Infinity;
  if (daysLeft > 0 && check && check.finding && check.source && checkAge <= 30) return;

  assert.ok(daysLeft > RUNWAY_DAYS,
    `the last placement window closes in ${daysLeft} days `
    + `(${new Date(last).toISOString().slice(0, 10)}). When it passes, the Application Clock in the `
    + 'landing hero stops showing any dated deadline and falls back to "Rolling, opens with each '
    + 'intake" — a silent drop in the most time-critical thing on the site. Add the next cycle\'s '
    + 'KUCCPS, KMTC and TVET dates to PLACEMENT_CALENDAR in data/placement.js.');
});

test('every calendar entry opens before it closes', () => {
  const inverted = PLACEMENT_CALENDAR
    .filter((w) => new Date(w.opens) > new Date(`${w.closes}T23:59:59`))
    .map((w) => `${w.name}: opens ${w.opens}, closes ${w.closes}`);
  assert.deepEqual(inverted, [],
    `these windows close before they open, so they can never appear: ${inverted.join('; ')}`);
});

/* A DATE IS A CLAIM, AND NOTHING WAS CHECKING WHO MADE IT.
 *
 * Everything above this point guards the ARITHMETIC on the calendar — that a
 * closed window cannot render, that -0 cannot say "Closes today", that the
 * list cannot silently run dry. All four passed, in every scheme and at every
 * simulated hour, while `KMTC September intake` carried the dates 1 July to
 * 30 September 2026. KUCCPS actually opened that window on 24 July and closed
 * it on 11 August. On 8 September the landing hero counted down "23 days left"
 * to a deadline four weeks gone, and no test could see it, because the guards
 * only ever asked whether the app handled the numbers correctly — never where
 * the numbers came from.
 *
 * The rest of this project already knows the answer to that. A fee is either
 * sourced or absent, and the strongest badge is a declared claim rather than a
 * fall-through. These two tests are that rule applied to time, which perishes
 * faster than a fee and is read by someone with a portal to reach.
 *
 * The second is the one with teeth: a stale CLOSED window is invisible to
 * every reader, but a stale OPEN one is an instruction to go somewhere that
 * will not take them. So the freshness requirement is scoped to the windows
 * that can still render, and 120 days is chosen against the 90-day expiry
 * runway above — a window must be re-checked before the calendar it sits in
 * starts warning that it is about to run out. */
test('every placement window says where its dates came from', () => {
  const unsourced = PLACEMENT_CALENDAR
    .filter((w) => !w.source || !String(w.source).trim() || !w.verified)
    .map((w) => `${w.name} (${!w.source ? 'no source' : 'no verified date'})`);
  assert.deepEqual(unsourced.join('; '), '',
    'these windows carry a date with nothing behind it: ' + unsourced.join('; ')
    + '. A confident deadline with no citation is indistinguishable from a researched one, '
    + 'and the KMTC September window proved it can be wrong by seven weeks. Add `source` '
    + '(who published it) and `verified` (YYYY-MM-DD you last read it) to data/placement.js.');
});

test('a window that can still render has been checked recently', () => {
  const STALE_DAYS = 120;
  const now = Date.now();
  const stale = PLACEMENT_CALENDAR
    .filter((w) => new Date(`${w.closes}T23:59:59`).getTime() >= now)
    .map((w) => ({ w, age: Math.floor((now - new Date(w.verified).getTime()) / DAY) }))
    .filter((x) => !(x.age < STALE_DAYS))
    .map((x) => `${x.w.name} closes ${x.w.closes} but was last verified ${x.w.verified} (${x.age} days ago)`);
  assert.deepEqual(stale.join('; '), '',
    'these windows are still open on the Application Clock and their dates are older than '
    + `${STALE_DAYS} days: ${stale.join('; ')}. Re-read the published window, correct the dates `
    + 'if they moved, and bump `verified`. A stale closed window is invisible; a stale OPEN one '
    + 'sends a reader to a portal that will not take them.');
});

/* A CONTINUOUS WINDOW NEVER COUNTS DOWN.
 *
 * The TVET row's `closes` is the calendar year's end, and its own source says
 * "not a published deadline". The clock rendered "19 days left · closes
 * 2026-12-31" from it anyway: an invented deadline above the fold, and on
 * 1 January the row vanished as though TVET had closed. A row whose source
 * disclaims its closing date must carry `continuous: true`, and a continuous
 * row's label must carry no day count and no closing date. */
const placementWhenLabel = vm.runInNewContext(
  `${extractFn(appSource, 'placementWhenLabel')}; placementWhenLabel`, {}
);

test('a continuous placement row never renders a countdown or a close date', () => {
  const disclaimed = PLACEMENT_CALENDAR.filter((w) => /not a published deadline/i.test(w.source || ''));
  const unflagged = disclaimed.filter((w) => !w.continuous).map((w) => w.name);
  assert.deepEqual(unflagged, [],
    `these rows say their closing date is not a published deadline but are not flagged continuous: ${unflagged.join('; ')}`);
  const continuous = PLACEMENT_CALENDAR.filter((w) => w.continuous);
  assert.ok(continuous.length > 0, 'no continuous row to check — the TVET row should carry continuous: true');
  const bad = [];
  for (const w of continuous) {
    for (const daysLeft of [0, 1, 19, 200]) {
      const label = placementWhenLabel({ ...w, daysLeft });
      if (/\d+\s*days? left|closes today|closes tomorrow|closes\s+\d{4}-\d{2}-\d{2}/i.test(label) || label.includes(w.closes)) {
        bad.push(`${w.name}: "${label}"`);
      }
    }
  }
  assert.deepEqual(bad, [], `a continuous row rendered a countdown: ${bad[0]}`);
  /* The converse, so a fix that blanked every label cannot pass. */
  const dated = PLACEMENT_CALENDAR.find((w) => !w.continuous);
  assert.match(placementWhenLabel({ ...dated, daysLeft: 5 }), /5 days left/);
});
