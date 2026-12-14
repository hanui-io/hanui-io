/** 실행: node --test apps/docs/src/lib/react-only-components.test.mjs */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { reactOnlyComponentSlugs } from './react-only-components.mjs';

const DOCS_ROOT = fileURLToPath(new URL('../..', import.meta.url));

const vueApi = JSON.parse(
  readFileSync(join(DOCS_ROOT, 'src/lib/vue-api.json'), 'utf8')
);
const allSlugs = readdirSync(join(DOCS_ROOT, 'src/app/components'), {
  withFileTypes: true,
})
  .filter((e) => e.isDirectory())
  .map((e) => e.name);

describe('reactOnlyComponentSlugs', () => {
  const slugs = reactOnlyComponentSlugs(DOCS_ROOT);

  it('Vue 버전이 있는 슬러그는 하나도 들어가지 않는다', () => {
    // 들어가면 **다 만들어 놓은 Vue 문서가 React 주소로 쫓겨난다.**
    const wrong = slugs.filter((s) => s in vueApi);
    assert.deepEqual(wrong, []);
  });

  it('문서 폴더 전부가 Vue 또는 React 한쪽에 속한다', () => {
    // 빠진 슬러그는 Vue 주소에 React 예제로 남는다 — 이번에 고친 그 상태다.
    const missing = allSlugs.filter(
      (s) => !slugs.includes(s) && !(s in vueApi)
    );
    assert.deepEqual(missing, []);
    assert.equal(slugs.length + Object.keys(vueApi).length, allSlugs.length);
  });

  it('2026-12-14에 React 코드가 새던 두 쪽이 들어 있다', () => {
    // `/components/sidebar`는 `@hanui/react`·`lucide-react`를,
    // `/components/code`는 `import { useState } from 'react'`를 보여줬다.
    assert.ok(slugs.includes('sidebar'));
    assert.ok(slugs.includes('code'));
  });

  it('Vue 대표 컴포넌트는 들어 있지 않다', () => {
    for (const s of ['button', 'modal', 'table', 'structured-list']) {
      assert.ok(!slugs.includes(s), `${s}가 React 전용으로 분류됐다`);
    }
  });

  it('슬러그에 정규식 특수문자가 없다', () => {
    // `next.config.ts`가 이 목록을 `:slug(a|b|c)` 정규식으로 이어 붙인다.
    // 점·괄호가 섞이면 패턴이 조용히 틀어져 엉뚱한 주소가 리다이렉트된다.
    for (const s of slugs) {
      assert.match(s, /^[a-z0-9-]+$/, `${s}에 쓸 수 없는 문자가 있다`);
    }
  });

  it('컴포넌트 폴더가 거의 없으면 멈춘다', () => {
    // 빈 목록·짧은 목록은 리다이렉트를 통째로 없애는 것과 같고, 아무도 모르게
    // 통과한다. 경로가 바뀌면 바로 여기서 터져야 한다.
    const fake = mkdtempSync(join(tmpdir(), 'hanui-docs-'));
    mkdirSync(join(fake, 'src/lib'), { recursive: true });
    mkdirSync(join(fake, 'src/app/components/button'), { recursive: true });
    mkdirSync(join(fake, 'src/app/components/badge'), { recursive: true });
    writeFileSync(join(fake, 'src/lib/vue-api.json'), '{"button":{}}');

    assert.throws(() => reactOnlyComponentSlugs(fake), /폴더가 2개뿐이다/);
  });

  it('컴포넌트 폴더 자체가 없으면 멈춘다', () => {
    assert.throws(
      () => reactOnlyComponentSlugs(join(DOCS_ROOT, 'src/lib')),
      /ENOENT/
    );
  });
});
