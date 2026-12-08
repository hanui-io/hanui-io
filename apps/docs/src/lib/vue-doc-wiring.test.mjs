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

// docs/component-doc-page.md가 정한 뼈대. 문서 59개가 이미 이 모양이라
// 새로 쓰는 Vue 문서도 여기에 맞춘다 — 페이지마다 다르면 방문자가 어디를
// 봐야 할지 매번 다시 배운다.
describe('문서 뼈대가 같다', () => {
  const vueDocs = pages.filter((p) => p.src.includes('@framework vue'));

  test('Vue 기준 문서가 하나라도 있다', () => {
    assert.ok(vueDocs.length > 0, 'Vue 기준 문서를 찾지 못했다');
  });

  test('개요·API 레퍼런스 두 탭으로 되어 있다', () => {
    const flat = vueDocs
      .filter(
        (p) =>
          !p.src.includes('<TabsContent value="overview">') ||
          !p.src.includes('<TabsContent value="api">')
      )
      .map((p) => p.slug);
    assert.deepEqual(flat, [], `탭 구조가 아닌 문서: ${flat.join(', ')}`);
  });

  test('절 순서가 개요 → 설치 → 사용법 → 예제 → 접근성이다', () => {
    const ORDER = ['overview', 'usage', 'examples', 'accessibility'];
    const broken = vueDocs
      .filter((p) => {
        const found = ORDER.map((id) => p.src.indexOf(`id="${id}"`)).filter(
          (i) => i !== -1
        );
        return found.some((v, i) => i > 0 && v < found[i - 1]);
      })
      .map((p) => p.slug);
    assert.deepEqual(broken, [], `절 순서가 어긋난 문서: ${broken.join(', ')}`);
  });

  test('설치는 Installation이 내놓는다 — 명령을 손으로 적지 않는다', () => {
    const missing = vueDocs
      .filter((p) => !p.src.includes('<Installation componentName='))
      .map((p) => p.slug);
    assert.deepEqual(
      missing,
      [],
      `Installation 없는 문서: ${missing.join(', ')}`
    );
  });

  test('이전/다음은 목록에서 계산한다 — prev/next를 손으로 적지 않는다', () => {
    const hand = vueDocs
      .filter((p) => /<PageNavigation[\s\n]+(prev|next)=/.test(p.src))
      .map((p) => p.slug);
    assert.deepEqual(
      hand,
      [],
      `prev/next를 손으로 적은 문서: ${hand.join(', ')}`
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

  // Vue 기준으로 새로 쓴 문서에는 React 내용이 아예 없어서 감쌀 것이 없다.
  // 그런 문서는 파일 맨 위에 `// @framework vue`를 단다(docs/component-doc-page.md).
  // 표시가 없으면서 API 탭이 있으면 React 문서로 보고 감싸기를 요구한다.
  test('React 문서는 Vue가 있을 때 그것을 감춘다 — 둘이 짝이다', () => {
    const unwrapped = pages
      .filter((p) => !p.src.includes('@framework vue'))
      .filter((p) => p.src.includes('<TabsContent value="api">'))
      .filter((p) => !p.src.includes('<UnlessVueApi>'))
      .map((p) => p.slug);
    assert.deepEqual(
      unwrapped,
      [],
      `UnlessVueApi 안 감싼 문서: ${unwrapped.join(', ')}`
    );
  });

  // Vue 기준 문서에 React 전용 장치가 남아 있으면, 있지도 않은 React 내용을
  // 감추거나 "Vue 예제 준비 중"이라고 거짓말하게 된다.
  test('Vue 기준 문서에는 React용 장치가 남아 있지 않다', () => {
    const stale = pages
      .filter((p) => p.src.includes('@framework vue'))
      .filter(
        (p) =>
          p.src.includes('<UnlessVueApi>') ||
          p.src.includes('<VueOverviewPending />')
      )
      .map((p) => p.slug);
    assert.deepEqual(
      stale,
      [],
      `Vue 문서인데 React용 장치가 있다: ${stale.join(', ')}`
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

/**
 * React 문서에 Vue 예제를 더한 경우의 배선(docs/component-doc-page.md).
 *
 * `WhenVueApi`(Vue일 때만 보임)와 `VueOverviewPending`("준비 중" 안내)은
 * **같은 자리를 다툰다.** 둘 다 있으면 Vue 주소에서 안내와 본문이 겹쳐 나오고,
 * 둘 다 없으면 개요가 빈 칸이 된다. 어느 쪽이든 **빌드는 통과한다.**
 */
describe('Vue 개요 배선', () => {
  // Vue 컴포넌트가 있고, Vue 기준으로 새로 쓴 문서는 아닌 것 = React 문서
  const reactDocsWithVue = pages
    .filter((p) => Object.prototype.hasOwnProperty.call(vueApi, p.slug))
    .filter((p) => !p.src.includes('@framework vue'));

  test('대상 문서를 읽었다 — 경로가 바뀌면 이 검사가 조용히 비어버린다', () => {
    assert.ok(
      reactDocsWithVue.length > 15,
      `${reactDocsWithVue.length}개만 읽혔다`
    );
  });

  test('개요 자리가 비어 있지 않다 — 안내든 본문이든 하나는 있다', () => {
    const empty = reactDocsWithVue
      .filter(
        (p) =>
          !p.src.includes('<VueOverviewPending />') &&
          !p.src.includes('<WhenVueApi>')
      )
      .map((p) => p.slug);
    assert.deepEqual(empty, [], `Vue 개요가 없는 문서: ${empty.join(', ')}`);
  });

  test('안내와 본문이 같이 있지 않다 — 겹쳐 나온다', () => {
    const both = reactDocsWithVue
      .filter(
        (p) =>
          p.src.includes('<VueOverviewPending />') &&
          p.src.includes('<WhenVueApi>')
      )
      .map((p) => p.slug);
    assert.deepEqual(both, [], `안내와 본문이 겹친 문서: ${both.join(', ')}`);
  });

  test('WhenVueApi를 쓰면 vue-content.tsx가 옆에 있다', () => {
    const missing = reactDocsWithVue
      .filter((p) => p.src.includes('<WhenVueApi>'))
      .filter(
        (p) => !existsSync(join(componentsDir, p.slug, 'vue-content.tsx'))
      )
      .map((p) => p.slug);
    assert.deepEqual(
      missing,
      [],
      `vue-content.tsx가 없는 문서: ${missing.join(', ')}`
    );
  });

  test('WhenVueApi는 여닫는 짝이 맞는다', () => {
    const broken = pages
      .filter((p) => p.src.includes('<WhenVueApi>'))
      .filter(
        (p) =>
          p.src.split('<WhenVueApi>').length !==
          p.src.split('</WhenVueApi>').length
      )
      .map((p) => p.slug);
    assert.deepEqual(
      broken,
      [],
      `여닫는 짝이 안 맞는 문서: ${broken.join(', ')}`
    );
  });
});

/**
 * Vue 개요가 쓰는 미리보기 예제가 실제로 있는지 본다.
 *
 * 없으면 틀 안에 "미리보기 예제가 없습니다"가 뜬다 — 빌드도 CI도 통과하고
 * 화면만 그렇게 된다. 슬러그 오타가 가장 흔하다.
 */
describe('Vue 미리보기 예제', () => {
  const examplesDir = join(here, '../../../vue-preview/src/examples');
  const vueContents = readdirSync(componentsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => ({
      slug: d.name,
      file: join(componentsDir, d.name, 'vue-content.tsx'),
    }))
    .filter((p) => existsSync(p.file))
    .map((p) => ({ ...p, src: readFileSync(p.file, 'utf8') }));

  test('vue-content.tsx가 하나라도 있다', () => {
    assert.ok(vueContents.length > 0, 'vue-content.tsx를 찾지 못했다');
  });

  test('가리키는 예제 파일이 모두 있다', () => {
    const missing = [];
    for (const page of vueContents) {
      for (const [, slug] of page.src.matchAll(
        /<VuePreview\s+slug="([^"]+)"/g
      )) {
        if (!existsSync(join(examplesDir, `${slug}.vue`))) {
          missing.push(`${page.slug} → ${slug}.vue`);
        }
      }
    }
    assert.deepEqual(missing, [], `없는 예제: ${missing.join(', ')}`);
  });

  test('미리보기에는 이름이 붙어 있다 — iframe은 이름이 없으면 지나칠 수 없다', () => {
    const unnamed = vueContents
      .filter((p) => {
        const previews = p.src.match(/<VuePreview[\s\S]*?\/>/g) ?? [];
        return previews.some((tag) => !tag.includes('title='));
      })
      .map((p) => p.slug);
    assert.deepEqual(unnamed, [], `title 없는 미리보기: ${unnamed.join(', ')}`);
  });
});

/**
 * API 레퍼런스는 **탭 안에** 들어가야 한다.
 *
 * 왜 — `VueApiReference`를 탭 밖에 두면 개요를 끝까지 스크롤한 자리에 표가
 * 그냥 이어 붙는다. 화면은 멀쩡해 보이지만 "API 레퍼런스" 탭이 아예 없어서,
 * 찾아 들어갈 길이 사라진다. 2026-12-03에 `main-menu`·`header` 두 곳이
 * 실제로 그 상태였고 빌드·타입·린트가 모두 통과하고 있었다.
 *
 * 규격은 docs/component-doc-page.md.
 */
describe('API 레퍼런스 탭', () => {
  const withApi = pages.filter((p) => p.src.includes('<VueApiReference />'));

  test('대상 문서를 읽었다 — 경로가 바뀌면 이 검사가 조용히 비어버린다', () => {
    assert.ok(
      withApi.length > 50,
      `VueApiReference를 쓰는 문서가 ${withApi.length}개뿐이다. 경로를 확인하라.`
    );
  });

  test('VueApiReference를 쓰면 탭도 있다', () => {
    const 탭없음 = withApi
      .filter((p) => !p.src.includes('<TabsTrigger value="api">'))
      .map((p) => p.slug);
    assert.deepEqual(
      탭없음,
      [],
      `API 레퍼런스가 탭 밖에 있다 — 들어갈 길이 없다: ${탭없음.join(', ')}`
    );
  });

  test('API 탭 이름이 같다 — 문서마다 다르면 찾지 못한다', () => {
    const 다른이름 = withApi
      .filter((p) => !p.src.includes('<TabsTrigger value="api">API 레퍼런스'))
      .map((p) => p.slug);
    assert.deepEqual(
      다른이름,
      [],
      `API 탭 이름이 다르다: ${다른이름.join(', ')}`
    );
  });
});

/**
 * 탭 이름과 같은 제목은 **화면에서 감춘다.**
 *
 * 왜 지우지 않는가 — 탭 이름은 `tab` 역할이지 제목이 아니다. h2를 없애면 그
 * 탭의 표들이 제목 없는 영역에 떠 있게 되고, 화면낭독기의 제목 목록에서
 * 사라진다. 그래서 `sr-only`로 둔다. 개요 탭의 `id="overview"`가 이미 그렇게
 * 되어 있었는데 API 탭만 빠져 있었다(2026-12-03, 48개 문서).
 *
 * 탭이 없는 문서는 그 h2가 유일한 제목이라 보이는 것이 맞다 — 그래서 탭이
 * 있는 문서만 본다.
 */
describe('탭 이름과 겹치는 제목', () => {
  const tabbed = pages.filter((p) =>
    p.src.includes('<TabsTrigger value="api">')
  );

  test('대상 문서를 읽었다 — 경로가 바뀌면 이 검사가 조용히 비어버린다', () => {
    assert.ok(tabbed.length > 50, `탭이 있는 문서가 ${tabbed.length}개뿐이다.`);
  });

  // **글자가 같은 것만** 본다. `header`·`main-menu`처럼 개요 자리에
  // "컴포넌트 목록" 같은 다른 제목을 쓴 문서는 겹치지 않으므로 보여야 한다.
  for (const 이름 of ['개요', 'API 레퍼런스']) {
    test(`탭 이름과 같은 "${이름}" 제목은 sr-only다`, () => {
      const 보이는것 = tabbed
        .filter((p) =>
          [...p.src.matchAll(/<Heading[^>]*?\/>/gs)].some(
            (m) => m[0].includes(`title="${이름}"`) && !m[0].includes('sr-only')
          )
        )
        .map((p) => p.slug);
      assert.deepEqual(
        보이는것,
        [],
        `탭 이름과 같은 글자가 화면에 두 번 나온다: ${보이는것.join(', ')}`
      );
    });
  }
});
