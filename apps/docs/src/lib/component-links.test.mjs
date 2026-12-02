/**
 * 컴포넌트 링크가 실제 라우트를 가리키는지 검사한다.
 * 실행: node --test apps/docs/src/lib/component-links.test.mjs
 *
 * 왜 — overview 페이지가 Main Menu를 `/components/mainmenu`로 걸고 있었는데
 * 실제 라우트는 `main-menu`라 **줄곧 404**였다. 눈으로는 안 보인다(링크가 있긴 하니까).
 * 반대로 라우트는 있는데 목록에 빠진 것도 있었다(`sidebar`, `structured-list`).
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '../..');
const routesOf = (section) =>
  new Set(
    fs
      .readdirSync(path.join(ROOT, 'src/app', section), { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
      .map((d) => d.name)
  );

const hrefsIn = (file, section) =>
  [
    ...fs
      .readFileSync(path.join(ROOT, file), 'utf-8')
      .matchAll(new RegExp(`href: '/${section}/([a-z0-9-]+)'`, 'g')),
  ].map((m) => m[1]);

const routes = routesOf('components');

describe('컴포넌트 링크', () => {
  it('overview의 모든 링크가 실제 라우트를 가리킨다', () => {
    const dead = hrefsIn('src/app/components/page.tsx', 'components').filter(
      (h) => !routes.has(h)
    );
    assert.deepEqual(dead, [], `죽은 링크: ${dead.join(', ')}`);
  });

  it('사이드바의 모든 링크가 실제 라우트를 가리킨다', () => {
    const hrefs = hrefsIn('src/lib/docs-navigation.mjs', 'components');
    // 파일이 옮겨가면 hrefs가 빈 배열이 되고 이 검사는 조용히 통과한다.
    // 실제로 한 번 그랬다 — 목록을 Sidebar.tsx에서 떼어낸 날.
    assert.ok(hrefs.length > 50, `링크를 ${hrefs.length}개만 읽었다`);
    const dead = hrefs.filter((h) => !routes.has(h));
    assert.deepEqual(dead, [], `죽은 링크: ${dead.join(', ')}`);
  });

  it('모든 라우트가 overview에 올라 있다 — 만들고 목록에 안 넣으면 아무도 못 찾는다', () => {
    const listed = new Set(
      hrefsIn('src/app/components/page.tsx', 'components')
    );
    const orphans = [...routes].filter((r) => !listed.has(r));
    assert.deepEqual(orphans, [], `목록에 없는 라우트: ${orphans.join(', ')}`);
  });

  it('모든 라우트가 사이드바에도 올라 있다', () => {
    // 목록과 사이드바는 따로 관리돼 한쪽에만 빠지는 일이 실제로 있었다
    // (link·structured-list·visually-hidden이 사이드바에만 없었다).
    const listed = new Set(
      hrefsIn('src/lib/docs-navigation.mjs', 'components')
    );
    const orphans = [...routes].filter((r) => !listed.has(r));
    assert.deepEqual(
      orphans,
      [],
      `사이드바에 없는 라우트: ${orphans.join(', ')}`
    );
  });

  it('Vue 전용 목록이 실제와 맞는다 — Vue에 있고 문서 페이지도 있다', () => {
    const api = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src/lib/vue-api.json'), 'utf-8')
    );
    const only = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src/lib/vue-only.json'), 'utf-8')
    );
    const notInVue = only.filter((s) => !api[s]);
    assert.deepEqual(notInVue, [], `Vue에 없음: ${notInVue.join(', ')}`);
    const noDoc = only.filter((s) => !routes.has(s));
    assert.deepEqual(noDoc, [], `문서 없음: ${noDoc.join(', ')}`);
  });

  it('Vue API의 슬러그가 전부 실제 라우트다', () => {
    const api = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src/lib/vue-api.json'), 'utf-8')
    );
    // 예외 없음 — Vue 컴포넌트 23개 전부 문서 페이지가 있다.
    const unknown = Object.keys(api).filter((s) => !routes.has(s));
    assert.deepEqual(
      unknown,
      [],
      `라우트 없는 Vue 슬러그: ${unknown.join(', ')}`
    );
  });
});

/**
 * React를 전제한 네 구획은 2026-12-02에 내렸다 — `/blocks`(29) · `/showcase`(13) ·
 * `/templates`(4) · `/playground`(2). `/blocks`만 안내 페이지(묘비)로 남겼다.
 *
 * 전에 있던 "블록 링크" 묶음은 지웠다. 목록과 라우트를 대조하던 검사인데, 양쪽이
 * 다 비면 **빈 집합끼리 비교해 조용히 통과한다.** 통과하는 빈 검사는 통과하는
 * 척하는 검사다.
 *
 * 대신 묘비가 묘비로 남아 있는지 본다. 하위 경로를 되살리거나 리다이렉트를
 * 지우면 들어오던 링크가 404로 떨어지는데, 빌드는 통과한다.
 */
describe('내린 React 구획', () => {
  const NEXT_CONFIG = fs.readFileSync(
    path.join(ROOT, 'next.config.ts'),
    'utf-8'
  );

  it('/blocks 안내 페이지 한 장만 남아 있다', () => {
    // `routesOf`는 하위 **디렉터리 이름**을 준다. 묘비는 page.tsx 한 장이므로 비어야 한다.
    const sub = [...routesOf('blocks')];
    assert.deepEqual(sub, [], `되살아난 하위 경로: ${sub.join(', ')}`);
    assert.ok(
      fs.existsSync(path.join(ROOT, 'src/app/blocks/page.tsx')),
      '안내 페이지가 없다 — 들어오던 링크가 404가 된다'
    );
  });

  it('지운 세 구획은 폴더 자체가 없다', () => {
    for (const s of ['showcase', 'templates', 'playground']) {
      assert.ok(
        !fs.existsSync(path.join(ROOT, 'src/app', s)),
        `/${s}가 되살아났다`
      );
    }
  });

  it('네 구획의 하위 경로가 안내 페이지로 간다', () => {
    // 이 둘이 없으면 밖에서 들어오던 주소가 설명도 없이 404가 된다.
    assert.match(NEXT_CONFIG, /source: '\/blocks\/:rest\+'/);
    assert.match(
      NEXT_CONFIG,
      /source: '\/:path\(showcase\|templates\|playground\)\/:rest\*'/
    );
  });

  it('사이드바·검색에 지운 경로가 남아 있지 않다', () => {
    for (const f of ['src/lib/docs-navigation.mjs', 'src/lib/search-data.ts']) {
      const src = fs.readFileSync(path.join(ROOT, f), 'utf-8');
      const dead = [
        ...src.matchAll(
          /'(\/(?:blocks|showcase|templates|playground)\/[^']*)'/g
        ),
      ].map((m) => m[1]);
      assert.deepEqual(dead, [], `${f}에 남은 링크: ${dead.join(', ')}`);
    }
  });
});
