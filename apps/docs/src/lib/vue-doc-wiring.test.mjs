import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { componentsNavigation } from './docs-navigation.mjs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

/**
 * 컴포넌트 문서 65개에 Vue API 배선이 제대로 꽂혀 있는지 본다.
 *
 * 왜 — `VueApiReference`(Vue API를 그린다)와 `UnlessVueApi`(Vue가 있으면 React
 * API를 감춘다)는 **짝으로만 뜻이 있다.** 하나만 넣으면 Vue·React props가 나란히
 * 쌓이거나(감싸기 빠짐) API 레퍼런스가 빈 칸이 된다(표 빠짐). 새 문서를 손으로
 * 만들 때 한쪽을 빠뜨리기 쉬운데, 빠뜨려도 빌드는 통과한다.
 *
 * 이 저장소는 손으로 맞춰둔 목록이 조용히 어긋나는 일을 이미 여러 번 겪었다.
 */

const here = dirname(fileURLToPath(import.meta.url));
const componentsDir = join(here, '../app/components');
const vueApi = JSON.parse(readFileSync(join(here, 'vue-api.json'), 'utf8'));

const pages = readdirSync(componentsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => ({
    slug: d.name,
    file: join(componentsDir, d.name, 'content.tsx'),
  }))
  .filter((p) => existsSync(p.file))
  .map((p) => ({ ...p, src: readFileSync(p.file, 'utf8') }));

// 왼쪽 메뉴에 **살아 있는** 항목. 주석 처리된 줄은 import 결과에 없다 —
// 정규식으로 소스를 읽는 component-links.test.mjs와 달리 실제 값을 본다.
const menuSlugs = componentsNavigation
  .flatMap((group) => group.items)
  .map((item) => item.href.replace('/components/', ''))
  .filter((slug) => slug && !slug.startsWith('/'));

describe('컴포넌트와 페이지는 세트로 나간다', () => {
  test('메뉴에 보이는 것은 모두 Vue 컴포넌트가 있다', () => {
    const ghosts = menuSlugs.filter(
      (slug) => !Object.prototype.hasOwnProperty.call(vueApi, slug)
    );
    assert.deepEqual(
      ghosts,
      [],
      `Vue 컴포넌트가 없는데 메뉴에 있다: ${ghosts.join(', ')}`
    );
  });

  test('만든 Vue 컴포넌트가 주석 안에 갇혀 있지 않다', () => {
    const hidden = Object.keys(vueApi).filter((s) => !menuSlugs.includes(s));
    assert.deepEqual(
      hidden,
      [],
      `컴포넌트는 있는데 메뉴에서 빠졌다: ${hidden.join(', ')}`
    );
  });
});

describe('Vue API 배선', () => {
  test('문서가 하나라도 읽혔다 — 경로가 바뀌면 이 검사가 조용히 비어버린다', () => {
    assert.ok(pages.length > 50, `문서 ${pages.length}개만 읽혔다`);
  });

  test('Vue 컴포넌트는 모두 자기 문서에 API 표가 꽂혀 있다', () => {
    const missing = Object.keys(vueApi).filter((slug) => {
      const page = pages.find((p) => p.slug === slug);
      return !page || !page.src.includes('<VueApiReference');
    });
    assert.deepEqual(
      missing,
      [],
      `VueApiReference 빠진 문서: ${missing.join(', ')}`
    );
  });

  // Vue 전용으로 새로 쓴 문서(tab, check-area 등)에는 React 내용이 아예 없어서
  // 감쌀 것이 없다. 감싸기가 필요한 건 React 기준으로 쓰인 문서, 즉 API 탭이
  // 있는 문서다.
  test('React API가 있는 문서는 Vue가 있을 때 그것을 감춘다 — 둘이 짝이다', () => {
    const unwrapped = pages
      .filter((p) => p.src.includes('<TabsContent value="api">'))
      .filter((p) => !p.src.includes('<UnlessVueApi>'))
      .map((p) => p.slug);
    assert.deepEqual(
      unwrapped,
      [],
      `UnlessVueApi 안 감싼 문서: ${unwrapped.join(', ')}`
    );
  });

  test('UnlessVueApi는 여닫는 짝이 맞는다', () => {
    const broken = pages
      .filter((p) => p.src.includes('<UnlessVueApi>'))
      .filter((p) => {
        const open = p.src.split('<UnlessVueApi>').length - 1;
        const close = p.src.split('</UnlessVueApi>').length - 1;
        return open !== close;
      })
      .map((p) => p.slug);
    assert.deepEqual(
      broken,
      [],
      `여닫는 짝이 안 맞는 문서: ${broken.join(', ')}`
    );
  });

  // 표는 Vue가 **없는** 문서에도 넣어둔다. VueApiReference가 스스로 null을
  // 돌려주므로 지금은 아무것도 안 그리고, 그 컴포넌트의 Vue 버전이 생기는 날
  // 문서를 고치지 않아도 저절로 켜진다. 그래서 "탭이 있으면 꽂혀 있어야 한다".
  test('API 레퍼런스 탭이 있는 문서에는 빠짐없이 꽂혀 있다', () => {
    const missing = pages
      .filter((p) => p.src.includes('<TabsContent value="api">'))
      .filter((p) => !p.src.includes('<VueApiReference'))
      .map((p) => p.slug);
    assert.deepEqual(
      missing,
      [],
      `API 탭이 있는데 안 꽂힌 문서: ${missing.join(', ')}`
    );
  });
});
