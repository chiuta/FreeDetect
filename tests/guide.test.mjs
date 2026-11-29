// Teste 2.4.0: ghidul „cum citești un scor de detecție AI” (8 limbi, cu avertismente despre fals-pozitive). Fără rețea.
// Rulare: node tests/guide.test.mjs
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0;
const check = (n, c, x) => { if (c) { ok++; console.log('  ok   ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? '  → ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1200, height: 900}, locale: 'en-US'});
const net = [];
await ctx.route(/^https?:/, (r) => { net.push(r.request().url()); r.abort(); });
const page = await ctx.newPage(); const errs = [];
page.on('pageerror', (e) => errs.push(e.message));
await page.goto(FILE); await page.waitForSelector('#aiGuide', {state: 'attached'});
const read = () => page.evaluate(() => { const g = document.querySelector('#aiGuide'); return {open: g.open, head: g.querySelector('summary').textContent.trim(), steps: [...g.querySelectorAll('ol li')].map((x) => x.textContent.trim()), intro: g.querySelector('p').textContent.trim(), note: g.querySelector('p:last-of-type').textContent.trim(), inFilters: !!g.closest('nav'), focusable: g.querySelector('summary').tabIndex >= 0 }; });
let g = await read();
check('ghidul există, are titlu, intro, 7 pași și notă; e închis implicit', g.steps.length === 7 && g.head.length > 10 && g.intro.length > 40 && g.note.length > 40 && g.open === false, g);
check('ghidul menționează fals-pozitivele și limba (română) în engleză', /false positives/.test(g.steps[1]) && /Romanian/.test(g.steps[2]), g.steps.slice(1, 3));
check('ghidul spune că scorul nu e dovadă și că nu există procedură pe scor singur', /not proof/.test(g.intro) && /never grounds for a sanction/.test(g.steps[6]));
const seen = new Set();
for (const l of ['en', 'ro', 'fr', 'de', 'es', 'pt', 'it', 'hu']) {
  await page.selectOption('#langSel', l); await page.waitForTimeout(150); const x = await read();
  const full = x.head + '|' + x.intro + '|' + x.steps.join('|') + '|' + x.note; seen.add(full);
  check(l + ': titlu, 7 pași, notă prezente', x.steps.length === 7 && x.steps.every((s) => s.length > 40) && x.head.length > 10 && x.note.length > 40);
  if (l !== 'en') check(l + ': tradus (diferă de engleză)', x.steps[0] !== g.steps[0] && x.head !== g.head);
}
check('cele 8 limbi au text distinct', seen.size === 8, seen.size);
await page.selectOption('#langSel', 'ro'); await page.waitForTimeout(150);
const ro = await read(); check('română: ghidul pomenește „fals-pozitive” și „nu e dovadă”', /fals-pozitive/.test(ro.steps[1]) && /nu este o dovadă/.test(ro.intro), ro.steps[1]);
check('română: trimiterea la „Scanează textul” coincide cu butonul real', /Scanează textul/.test(ro.steps[5]) && (await page.locator('#citeScan').textContent()).trim() === 'Scanează textul');
await page.selectOption('#langSel', 'ja'); await page.waitForTimeout(150);
const ja = await read(); check('japoneză (fără traducere a ghidului): cade pe engleză, nu chei goale', ja.steps.length === 7 && /Find out what the number means/.test(ja.steps[0]), ja.steps[0]);
await page.selectOption('#langSel', 'en'); await page.waitForTimeout(100);
await page.evaluate(() => { document.querySelector('#aiGuide summary').click(); });
check('se deschide cu tastatura/clic și rămâne în afara filtrelor', (await read()).open === true && !(await read()).inFilters);
check('0 erori de pagină, 0 cereri de rețea', errs.length === 0 && net.length === 0, [errs, net]);
await b.close();
console.log('\n' + ok + ' ok, ' + bad + ' eșuate'); process.exit(bad ? 1 : 0);
