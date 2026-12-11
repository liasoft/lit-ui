// Moves the SVG icons that Bootstrap inlines as `data:` URIs (select arrow, check marks, switches, close
// button, navbar toggler, validation icons, ...) out of the built stylesheet into files under `dist/icons/`.
//
// A Content-Security-Policy without `img-src data:` blocks every `data:` image, so the published stylesheet
// must reference real files. The icons keep the colours Sass compiled into them, so the files always match
// the tokens of this build. Any other `data:` URI left in the stylesheet fails the build. Icon files are named
// by their content, so several stylesheets can share one `icons/` folder and running the script again is safe.
//
// A bundler may inline small files referenced by `url()` again (Vite below `build.assetsInlineLimit`, 4 KB by
// default; Bun always): turn that off for these files, see the README.
//
//   node scripts/extract-css-icons.mjs [stylesheet]   (default: dist/liasoft-lit-ui.css)

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const sheet = process.argv[2] ?? 'dist/liasoft-lit-ui.css';
const iconDir = join(dirname(sheet), 'icons');
const INLINE_SVG = /url\((["']?)data:image\/svg\+xml,(.*?)\1\)/g;

mkdirSync(iconDir, { recursive: true });

const written = new Set();
const css = readFileSync(sheet, 'utf8').replace(INLINE_SVG, (_match, _quote, encoded) => {
  // Bootstrap's escape-svg() percent-encodes only a few characters; a literal percentage such as
  // `rgb(50%, ...)` stays as it is, which decodeURIComponent() would reject. Runs of escaped bytes are
  // UTF-8, so they are decoded together.
  const svg = encoded.replace(/(?:%[0-9a-f]{2})+/gi, (run) => Buffer.from(run.replace(/%/g, ''), 'hex').toString('utf8'));
  const name = `${createHash('sha256').update(svg).digest('hex').slice(0, 12)}.svg`;
  if (!written.has(name)) {
    writeFileSync(join(iconDir, name), svg);
    written.add(name);
  }
  return `url("./icons/${name}")`;
});

const leftover = css.match(/data:[^)"']*/);
if (leftover) {
  console.error(`${sheet} still holds a data: URI: ${leftover[0].slice(0, 80)}`);
  process.exit(1);
}

writeFileSync(sheet, css);
console.log(`${sheet}: ${written.size} inline icons moved to ${iconDir}`);
