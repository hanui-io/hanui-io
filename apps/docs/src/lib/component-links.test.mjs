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

  it('지운 두 구획은 폴더 자체가 없다', () => {
    // `/showcase`는 2026-12-03에 되살렸다 — React 모의 화면이 아니라 실제 제품을
    // 찍은 갤러리다. 나머지 둘은 그대로 없어야 한다.
    for (const s of ['templates', 'playground']) {
      assert.ok(
        !fs.existsSync(path.join(ROOT, 'src/app', s)),
        `/${s}가 되살아났다`
      );
    }
  });

  it('지운 구획의 하위 경로가 안내 페이지로 간다', () => {
    // 이 둘이 없으면 밖에서 들어오던 주소가 설명도 없이 404가 된다.
    assert.match(NEXT_CONFIG, /source: '\/blocks\/:rest\+'/);
    assert.match(
      NEXT_CONFIG,
      /source: '\/:path\(templates\|playground\)\/:rest\*'/
    );
    // 되살린 `/showcase`가 묘비 리다이렉트 목록에 남아 있으면 갤러리가 튕긴다.
    assert.ok(
      !/\(showcase\|/.test(NEXT_CONFIG),
      '/showcase가 아직 /blocks로 리다이렉트된다'
    );
    // 옛 하위 경로(`/showcase/public/notice` 등)는 갤러리 한 장으로 보낸다.
    assert.match(NEXT_CONFIG, /source: '\/showcase\/:rest\+'/);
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

/**
 * 쇼케이스는 **실제 제품 화면을 찍은 그림**을 싣는다(2026-12-03). 그림은
 * `hanui-cms/scripts/showcase-shots.mjs`가 만들고 이 저장소에 커밋된다.
 *
 * 목록(`SCREENS`)과 그림 파일이 어긋나도 **빌드는 통과하고 화면만 깨진다** —
 * `next/image`는 없는 파일에 대해 빌드 때 오류를 내지 않는다. 그래서 여기서 본다.
 */
describe('쇼케이스 그림', () => {
  const PAGE = fs.readFileSync(
    path.join(ROOT, 'src/app/showcase/page.tsx'),
    'utf-8'
  );
  // `public/showcase/`가 아니다 — `/showcase/:rest+` 리다이렉트가 정적 파일보다
  // 먼저 걸려 그림까지 가로챈다.
  const SHOTS_DIR = path.join(ROOT, 'public/showcase-screens');
  // 제목·순서·크기는 촬영 스크립트가 적은 `shots.json`에서 온다. 설명만 페이지에 있다.
  const shots = JSON.parse(
    fs.readFileSync(path.join(SHOTS_DIR, 'shots.json'), 'utf-8')
  );
  const slugs = shots.map((s) => s.slug);

  it('목록을 읽었다', () => {
    // 파일이 비거나 모양이 바뀌면 아래 검사들이 조용히 빈 채로 통과한다.
    assert.ok(slugs.length >= 5, `목록을 ${slugs.length}개만 읽었다`);
  });

  it('모든 화면에 크기가 적혀 있다', () => {
    // 크기가 없으면 `<Image>`가 자리를 못 잡아 그림이 뜰 때 글이 밀린다.
    const bad = shots.filter((s) => !(s.width > 0 && s.height > 0));
    assert.deepEqual(bad, [], '크기 없는 화면이 있다');
  });

  it('모든 화면에 설명이 있다', () => {
    const missing = slugs.filter(
      (s) => !new RegExp(`['"]?${s}['"]?:`).test(PAGE)
    );
    assert.deepEqual(missing, [], `설명 없는 화면: ${missing.join(', ')}`);
  });

  it('목록의 모든 화면에 그림이 있다', () => {
    const missing = slugs.filter(
      (s) => !fs.existsSync(path.join(SHOTS_DIR, `${s}.png`))
    );
    assert.deepEqual(missing, [], `그림 없는 화면: ${missing.join(', ')}`);
  });

  it('쓰이지 않는 그림이 남아 있지 않다', () => {
    const files = fs
      .readdirSync(SHOTS_DIR)
      .filter((f) => f.endsWith('.png'))
      .map((f) => f.replace(/\.png$/, ''));
    const orphans = files.filter((f) => !slugs.includes(f));
    assert.deepEqual(orphans, [], `목록에 없는 그림: ${orphans.join(', ')}`);
  });

  it('촬영 스크립트의 화면 목록과 일치한다', () => {
    // 스크립트는 옆 저장소(hanui-cms)에 있다. 없으면 건너뛴다 — 한 레포만 받은 사람도 있다.
    const script = path.join(
      ROOT,
      '../../../hanui-cms/scripts/showcase-shots.mjs'
    );
    if (!fs.existsSync(script)) return;
    const shotSlugs = [
      ...fs.readFileSync(script, 'utf-8').matchAll(/slug: '([a-z-]+)'/g),
    ].map((m) => m[1]);
    assert.deepEqual(
      [...shotSlugs].sort(),
      [...slugs].sort(),
      '문서의 화면 목록과 촬영 스크립트가 다르다'
    );
  });
});
