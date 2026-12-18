// Makes dist/ portable: root-absolute asset URLs become relative, so the demo opens from file:// and from any sub-path.
import fs from 'node:fs';
import path from 'node:path';
const dist = path.resolve(process.cwd(), 'dist');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walk(dist)) {
  if (f.endsWith('.html')) {
    const s = fs.readFileSync(f, 'utf8').replace(/(href|src)="\/(?!\/)/g, '$1="./').replace(/url\((["']?)\/(fonts|img|_astro)\//g, 'url($1./$2/');
    fs.writeFileSync(f, s);
  } else if (f.endsWith('.css')) {
    const s = fs.readFileSync(f, 'utf8').replace(/url\((["']?)\/(fonts|img)\//g, 'url($1../$2/');
    fs.writeFileSync(f, s);
  }
}
