/**
 * CSS를 빌드한다 — 전체 묶음 하나 + 기반 하나 + 컴포넌트별 27개.
 *
 * 왜 Vite가 아니라 sass를 직접 쓰나 — 두 가지 이유.
 *
 *  1. **Vite 6은 lib 모드에서 CSS 소스맵을 내놓지 않는다.** `build.sourcemap: true`가
 *     걸려 있어도 JS만 `.map`이 나오고 `vue.css.map`은 생기지 않는다(2026-12-01 확인).
 *     그래서 개발자 도구에 압축된 한 줄만 보이고 어느 KRDS 파일인지 알 수 없었다.
 *     sass는 `sourceMap` 옵션으로 원본까지 가리키는 소스맵을 내놓는다.
 *  2. 컴포넌트별로 쪼개려면 partial을 골라 컴파일해야 하는데, Vite의 lib 빌드는
 *     진입점 하나의 CSS를 한 파일로 합친다(`cssCodeSplit: false`).
 *
 * 아이콘은 **지금과 똑같이 data URI로 인라인한다.** sass는 `url()`을 경로로
 * 남기는데, `vendor/`는 배포되지 않으므로(package.json의 `files`가 `dist`만 싣는다)
 * 경로로 두면 아이콘이 전부 404가 된다. 그래서 컴파일 뒤에 직접 인라인한다.
 * 아이콘을 외부 파일로 내보내는 일(전체 기준 gzip 102 → 49 kB)은 이미지까지
 * 배포해야 하고 사용자 번들러가 다시 인라인할 수 있어서 **따로 다룰 작업**이다.
 *
 * 순서 규칙 — `src/styles/index.scss`와 **같은 순서**여야 한다.
 * 토큰 → include → root → icon → dropdown → reset → 컴포넌트 → hanui 보완.
 * `index.scss`를 고치면 이 파일도 같이 고친다. 어긋나면 전체 묶음과 쪼갠 조각이
 * 다르게 동작하는데 빌드는 통과한다.
 *
 * 실행 시점 — `vite build` **다음**이다. Vite가 `emptyOutDir: true`로 dist를
 * 비우기 때문이다. package.json의 build 스크립트가 순서를 지킨다.
 */

import { compileStringAsync } from 'sass-embedded';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { baseStyles, componentStyles } from '../src/styles/component-map.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, '..');
const VENDOR = 'vendor/krds-uiux/resources';
const OUT = join(pkg, 'dist');

/** `$url`은 KRDS가 `url(#{$url}/img/...)`로 쓰는 이미지 루트. 인라인할 때 이 값을 기준으로 파일을 찾는다. */
const URL_BASE = `__hanui_img__`;

function header() {
  return [
    `$url: '${URL_BASE}';`,
    `@import '${VENDOR}/scss/common/path';`,
    `@import '${VENDOR}/css/token/krds_tokens';`,
    `@import '${VENDOR}/scss/common/include';`,
  ].join('\n');
}

/** 믹스인·변수만 — 출력이 없다. 컴포넌트 조각이 토큰을 중복 싣지 않게 한다. */
function mixinsOnly() {
  return [
    `$url: '${URL_BASE}';`,
    `@import '${VENDOR}/scss/common/path';`,
    `@import '${VENDOR}/scss/common/include';`,
  ].join('\n');
}

/**
 * `url(__hanui_img__/img/...svg)`를 data URI로 바꾼다.
 *
 * base64가 아니라 URL 인코딩을 쓰는 이유 — SVG는 글자라서 URL 인코딩이 base64보다
 * 작다(Vite도 같은 방식이다). 큰따옴표를 작은따옴표로 바꾼 뒤 큰따옴표로 감싼다.
 *
 * 찾지 못한 파일은 그대로 둔다 — 조용히 사라지면 아이콘만 안 보이는 식으로
 * 나타나므로, 개수를 돌려줘서 호출부가 확인할 수 있게 한다.
 */
async function inlineIcons(css) {
  const re = new RegExp(`url\\((['"]?)${URL_BASE}/([^)'"]+?)\\1\\)`, 'g');
  const cache = new Map();
  const misses = [];
  const matches = [...css.matchAll(re)];

  for (const [, , rel] of matches) {
    if (cache.has(rel)) continue;
    const file = join(pkg, VENDOR, rel);
    if (!existsSync(file)) {
      misses.push(rel);
      cache.set(rel, null);
      continue;
    }
    const svg = await readFile(file, 'utf8');
    const encoded = svg
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/"/g, "'")
      .replace(
        /[%#<>?[\]^`{|}\\]/g,
        (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`
      );
    cache.set(rel, `url("data:image/svg+xml,${encoded}")`);
  }

  const out = css.replace(re, (whole, _q, rel) => cache.get(rel) ?? whole);
  return { css: out, inlined: matches.length, unique: cache.size, misses };
}

// 가상 진입점이 패키지 루트(`build-styles.scss`)라서 경로도 패키지 루트 기준이다.
const HANUI = [
  "@import 'src/styles/hanui-fixes';",
  "@import 'src/styles/hanui-additions';",
].join('\n');

/**
 * KRDS가 컴포넌트 partial 안에 둔 전역 요소 규칙. **기반에만** 넣는다.
 * 전체 묶음에는 넣지 않는다 — `component/component`가 원본을 이미 싣고 있어서
 * 또 넣으면 같은 규칙이 두 번 나온다. 사유는 `_krds-globals.scss` 주석.
 */
const KRDS_GLOBALS = "@import 'src/styles/krds-globals';";

async function compile(scss, outFile) {
  const result = await compileStringAsync(scss, {
    loadPaths: [pkg, join(pkg, 'src/styles')],
    url: pathToFileURL(join(pkg, 'build-styles.scss')),
    // compressed가 아니라 expanded인 이유 — 아이콘 인라인을 컴파일 **뒤에** 하므로
    // 바이트 위치가 밀린다. compressed는 전체가 한 줄이라 소스맵의 열 정보가
    // 전부 어긋나지만, expanded는 규칙마다 줄이 나뉘고 data URI에는 줄바꿈이 없어
    // **줄 번호가 유지된다** — 개발자 도구가 규칙을 제대로 찾아간다.
    // 전송 비용은 gzip이 흡수한다(공백은 잘 압축된다).
    style: 'expanded',
    sourceMap: true,
    sourceMapIncludeSources: true,
    silenceDeprecations: [
      'import',
      'global-builtin',
      'color-functions',
      'slash-div',
      'mixed-decls',
    ],
    quietDeps: true,
  });

  await mkdir(dirname(outFile), { recursive: true });

  const { css, inlined, misses } = await inlineIcons(result.css);
  if (misses.length) {
    throw new Error(
      `아이콘 파일을 찾지 못했다 (${outFile}): ${misses.join(', ')}`
    );
  }

  const mapFile = `${outFile}.map`;
  const mapName = mapFile.slice(mapFile.lastIndexOf('/') + 1);
  await writeFile(
    outFile,
    `${css}\n/*# sourceMappingURL=${mapName} */\n`,
    'utf8'
  );

  // 소스맵의 sources를 패키지 상대 경로로 바꿔 둔다 — 절대 file:// 경로가
  // 그대로 배포되면 개발자 도구에서 내 기계의 경로가 노출되고, 어차피 열리지 않는다.
  const map = result.sourceMap ?? {};
  map.sources = (map.sources ?? []).map((s) => {
    if (!s.startsWith('file://')) return s;
    return relative(pkg, fileURLToPath(s)).split('\\').join('/');
  });
  map.file = outFile.slice(outFile.lastIndexOf('/') + 1);
  await writeFile(mapFile, JSON.stringify(map), 'utf8');

  return { raw: Buffer.byteLength(css), gz: gzipSync(css).length, inlined };
}

function imports(partials) {
  return partials.map((p) => `@import '${VENDOR}/scss/${p}';`).join('\n');
}

async function main() {
  if (!existsSync(join(pkg, VENDOR))) {
    throw new Error(`vendor를 찾지 못했다: ${VENDOR}`);
  }

  const built = [];

  // 1) 전체 묶음 — 하위 호환. @hanui/vue/styles.css 가 가리키는 파일이다.
  //    index.scss와 같은 내용이어야 한다(component/component가 39개 전부를 싣는다).
  built.push({
    file: 'vue.css',
    ...(await compile(
      [
        header(),
        imports([
          'common/root',
          'common/icon',
          'common/dropdown',
          'common/reset',
        ]),
        imports(['component/component']),
        HANUI,
      ].join('\n'),
      join(OUT, 'vue.css')
    )),
  });

  // 2) 기반 — 토큰·reset·아이콘·드롭다운 + hanui 보완. 항상 필요하다.
  //    hanui 보완을 여기 두는 이유: 규칙이 전부 순서와 무관하게 쓰여 있고(사유는
  //    _hanui-fixes.scss 주석), 137줄짜리라 쪼개는 값이 없다.
  built.push({
    file: 'styles/base.css',
    ...(await compile(
      [header(), imports(baseStyles), KRDS_GLOBALS, HANUI].join('\n'),
      join(OUT, 'styles/base.css')
    )),
  });

  // 3) 컴포넌트별 — 토큰을 다시 싣지 않는다. base.css가 이미 :root에 깔아뒀고,
  //    여기서 또 내면 조각마다 46 kB가 중복된다.
  for (const [, { slug, partials }] of Object.entries(componentStyles)) {
    built.push({
      file: `styles/${slug}.css`,
      ...(await compile(
        [mixinsOnly(), imports(partials)].join('\n'),
        join(OUT, `styles/${slug}.css`)
      )),
    });
  }

  for (const b of built) {
    console.log(
      `  ${b.file.padEnd(32)} ${(b.raw / 1024).toFixed(1).padStart(8)} kB  gzip ${(b.gz / 1024).toFixed(1).padStart(6)} kB  아이콘 ${String(b.inlined).padStart(3)}`
    );
  }
  const full = built[0];
  const base = built[1];
  console.log(
    `\n  파일 ${built.length}개. 전체 묶음 gzip ${(full.gz / 1024).toFixed(1)} kB, 기반만 ${(base.gz / 1024).toFixed(1)} kB`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
