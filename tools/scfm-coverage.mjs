/* How many public-university degree cards show the 2025 national fee-schedule
 * range. Computed with the app's own scfmCluster(), read out of js/decide.js,
 * so a page quoting the count cannot disagree with what the cards render. The
 * card shows the range only on a fee-less degree at a public university
 * (feeGuidance in js/decide.js), so exactly those are counted. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(root, '/'));

function extractFn(source, name) {
  const at = source.indexOf(`function ${name}(`);
  if (at === -1) throw new Error(`${name}() not found in js/decide.js`);
  let depth = 0;
  for (let i = source.indexOf('{', at); i < source.length; i++) {
    if (source[i] === '{') depth++;
    else if (source[i] === '}') { depth--; if (depth === 0) return source.slice(at, i + 1); }
  }
  throw new Error(`unbalanced braces reading ${name}()`);
}

export function scfmCoverage(COURSES, INSTITUTIONS) {
  const { SCFM_FEE_CLUSTERS_2025 } = require('./data/funding.js');
  const src = fs.readFileSync(path.join(root, 'js', 'decide.js'), 'utf8');
  const scfmCluster = vm.runInNewContext(`${extractFn(src, 'scfmCluster')}; scfmCluster`, { SCFM_FEE_CLUSTERS_2025 });
  const byId = new Map(INSTITUTIONS.map((i) => [i.id, i]));
  const publicDegrees = COURSES.filter((c) => c.level === 'degree'
    && byId.get(c.institution_id)?.fee_regime === 'public_university');
  const shown = publicDegrees.filter((c) => c.total_fees_kes == null && scfmCluster(c)).length;
  return { shown, publicDegrees: publicDegrees.length, effective: SCFM_FEE_CLUSTERS_2025.effective };
}
