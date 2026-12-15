// node story/render_poster.mjs [a|b] [new|old] -> out/thee_kal_el_poster_new_11x14_edit_<v>.png/.jpg (3300×4200, 11×14 in @ 300 dpi)
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }
const here = dirname(fileURLToPath(import.meta.url)), v = process.argv[2] || 'a', p = process.argv[3] || 'new';
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const pg = await b.newPage({ viewport: { width: 3300, height: 4200 } });
pg.on('pageerror', (e) => { console.error(e); process.exit(1); });
await pg.goto(pathToFileURL(resolve(here, 'kal_poster.html')).href + `?v=${v}&p=${p}`); await pg.waitForFunction(() => document.body.dataset.ready === '1', null, { timeout: 120000 });
const png = await pg.evaluate(() => document.getElementById('s').toDataURL('image/png'));
const { writeFileSync } = await import('node:fs'); const out = resolve(here, '..', 'out', `thee_kal_el_poster_new_11x14_edit_${v}.png`);
writeFileSync(out, Buffer.from(png.split(',')[1], 'base64')); await b.close(); console.log('wrote', out);
