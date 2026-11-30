/**
 * 두 진입점이 만들어낸 CSS 크기를 나란히 찍는다.
 *
 * `vite build`가 찍는 표에도 크기가 나오지만 어느 쪽이 어느 페이지의 것인지
 * 이름만으로는 알기 어렵다. 여기서는 html이 실제로 참조하는 CSS를 따라가
 * 전체 묶음 / 컴포넌트별로 묶어 보여준다.
 */
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, '../dist');

if (!existsSync(dist)) {
  console.error('dist가 없다. `pnpm sizes`로 빌드까지 함께 돌려라.');
  process.exit(1);
}

/** html이 <link>로 거는 CSS를 모아 합친 크기를 잰다. */
function measure(page) {
  const html = readFileSync(join(dist, page), 'utf8');
  const hrefs = [...html.matchAll(/<link[^>]+href="([^"]+\.css)"/g)].map(
    (m) => m[1]
  );
  let raw = 0;
  let joined = '';
  for (const href of hrefs) {
    const file = join(dist, href.replace(/^\//, ''));
    if (!existsSync(file)) continue;
    const css = readFileSync(file, 'utf8');
    raw += Buffer.byteLength(css);
    joined += css;
  }
  return { files: hrefs.length, raw, gz: gzipSync(joined).length };
}

const full = measure('index.html');
const split = measure('split.html');

const kb = (n) => `${(n / 1024).toFixed(1)} kB`;
const pct = (a, b) => `${(((a - b) / a) * 100).toFixed(0)}%`;

console.log('');
console.log(
  `  전체 묶음 (index.html)   ${kb(full.raw).padStart(10)}  gzip ${kb(full.gz).padStart(9)}`
);
console.log(
  `  컴포넌트별 (split.html)  ${kb(split.raw).padStart(10)}  gzip ${kb(split.gz).padStart(9)}`
);
console.log('');

if (full.gz > 0) {
  console.log(
    `  줄어든 양: raw ${pct(full.raw, split.raw)}, gzip ${pct(full.gz, split.gz)}`
  );
}

console.log('');
console.log(
  '  두 페이지를 띄워 화면이 같은지 보려면: pnpm dev → / 와 /split.html'
);
console.log('');
