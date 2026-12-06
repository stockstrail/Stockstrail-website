const fs = require('fs');
const path = require('path');

const files = [];
function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f === 'page.tsx' || f === 'layout.tsx') files.push(p);
  }
}
walk('src/app');
for (const f of files.sort()) {
  const c = fs.readFileSync(f, 'utf8');
  const uc = /^['"]use client['"]/m.test(c);
  const meta = c.includes('export const metadata') || c.includes('generateMetadata');
  const dyn = c.match(/export const dynamic\s*=\s*['"]([^'"]+)['"]/);
  const rev = c.match(/export const revalidate\s*=\s*(\d+)/);
  const titleM = c.match(/title:\s*['"`]([^'"`\n]+)['"`]/);
  const descM = c.match(/description:\s*\n?\s*['"`]([^'"`\n]+)['"`]/);
  console.log(
    f.replace(/\\/g, '/').padEnd(55),
    uc ? 'CLIENT' : 'SERVER',
    meta ? 'META' : 'NO-META',
    (dyn ? dyn[1] : '-').padEnd(13),
    (rev ? rev[1] : '-').padEnd(5),
    titleM ? titleM[1].slice(0, 40) : ''
  );
}
