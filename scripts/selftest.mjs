import fs from 'node:fs';
// Checks the compact number helper in sandstone.js. Run: node scripts/selftest.mjs
const src = fs.readFileSync(new URL('../assets/sandstone.js', import.meta.url), 'utf8');
const body = src.match(/const fmt = (\{[\s\S]*?\n  \});/)[1];
const fmt = eval('(' + body + ')');
const cases = [[2123456789,'USD','$2.12B'],[454321,'USD','$454K'],[8281234,null,'8.28M'],[717.99,'USD','$717.99'],[0.004,'USD','<$0.01'],[0,'USD','$0.00'],[12,null,'12'],[3300000000,'USD','$3.3B']];
let fail = 0;
for (const [n,c,want] of cases) { const got = fmt.compact(n, c||undefined); if (got !== want) { fail++; console.log('FAIL', n, c, got, '!=', want); } }
console.log(fail ? fail + ' failed' : 'all ' + cases.length + ' passed'); process.exitCode = fail ? 1 : 0;
