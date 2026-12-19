// Checks every level in index.html:
//  - can be won by some combination of its controls
//  - is not already won at its starting settings (would auto-unlock)
// Run with: node scripts/verify-levels.js

const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
// Everything above the engine section is pure level data and helpers.
const logic = script.split('// ---------- engine ----------')[0];
const LEVELS = new Function(logic + '; return LEVELS;')();

const optionsFor = (c) => {
  if (c.type === 'toggle') return [false, true];
  if (c.type === 'slider') return [0, 30, 50, 80];
  return c.options;
};

const defaultsFor = (lv) => Object.fromEntries(lv.controls.map((c) => [
  c.id,
  c.def !== undefined ? c.def : c.type === 'toggle' ? false : c.type === 'slider' ? 50 : c.options[0],
]));

let problems = 0;

LEVELS.forEach((lv, i) => {
  const keys = lv.controls.map((c) => c.id);
  const lists = lv.controls.map(optionsFor);
  let wins = 0;

  const walk = (idx, current) => {
    if (idx === keys.length) {
      if (lv.check(current).state === 'win') wins++;
      return;
    }
    for (const value of lists[idx]) {
      current[keys[idx]] = value;
      walk(idx + 1, current);
    }
  };
  walk(0, {});

  const start = lv.check(defaultsFor(lv)).state;
  const label = `${String(i + 1).padStart(2)} ${lv.title.padEnd(20)}`;
  console.log(`${label} winning settings: ${String(wins).padStart(2)}   start: ${start}`);

  if (wins === 0) { console.log('   !! no winning settings'); problems++; }
  if (start === 'win') { console.log('   !! already won at start'); problems++; }
});

console.log(problems ? `Problems found: ${problems}` : 'All levels are solvable and none is won at the start.');
process.exitCode = problems ? 1 : 0;