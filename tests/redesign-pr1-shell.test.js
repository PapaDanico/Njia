'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css/styles.css'), 'utf8');
const appJs = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');

test('PR 1 shell: index.html declares color-scheme and streamlined 4-dropdown desktop nav', () => {
  assert.match(html, /<meta name="color-scheme" content="light dark">/);
  const navStart = html.indexOf('<nav class="landing-nav"');
  const nav = html.slice(navStart, html.indexOf('</nav>', navStart));
  const dropdowns = [...nav.matchAll(/class="landing-nav-dropdown"/g)];
  assert.equal(dropdowns.length, 4, 'desktop header must have 4 streamlined dropdown groups');
  for (const label of ['Start', 'Explore Courses', 'Funding &amp; Guides', 'Evidence &amp; Schools']) {
    assert.ok(nav.includes(label), `desktop nav missing ${label}`);
  }
});

test('PR 1 shell: mobile bottom bar carries 4 ergonomic core tabs (Home, Explore, Funding, Plan)', () => {
  const bStart = html.indexOf('<nav class="bottom-nav"');
  const bNav = html.slice(bStart, html.indexOf('</nav>', bStart));
  const items = [...bNav.matchAll(/data-page="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(items, ['home', 'decide', 'funding', 'track']);
  assert.ok(appJs.includes('function syncBottomNavActive('), 'app.js must sync active state for 4-tab bottom bar');
});

test('PR 1 shell: progressive View Transitions, warm espresso dark mode, and @container table primitive', () => {
  assert.match(appJs, /document\.startViewTransition/);
  assert.match(css, /::view-transition-old\(root\)/);
  assert.match(css, /--bg:\s*#17120D;/);
  assert.match(css, /container-type:\s*inline-size;/);
  assert.match(css, /dialog\.njia-sheet:modal\s*\{\s*overscroll-behavior:\s*contain;\s*\}/);
});
