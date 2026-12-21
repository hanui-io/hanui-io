/**
 * 호스트마다 **그 호스트가 실제로 200을 주는 주소만** 사이트맵에 싣는다.
 *
 * 왜 필요한가 — 세 호스트(`hanui.io` · `vue.hanui.io` · `react.hanui.io`)가 한
 * Next 앱을 공유하는데 사이트맵은 한 벌이었다. `baseUrl`이 `'https://hanui.io'`로
 * 박혀 있어서 **어느 호스트에서 받아도 `hanui.io` 주소 167개**가 나왔고, 그 대부분은
 * 그 호스트에서 **리다이렉트되는 주소**였다(이슈 #137).
 *
 * 경로 소유권은 `next.config.ts`의 리다이렉트가 이미 정해 놓았다. 여기서는 그것을
 * 뒤집어 적는다 — 리다이렉트되는 주소는 **출발지가 아니라 도착지**를 싣는다.
 *
 *   hanui.io        `/`·`/community`·`/blog`  (문서 경로는 전부 vue로 보낸다)
 *   vue.hanui.io    `/components` + Vue 컴포넌트 · `/docs/*` · `/a11y` 등
 *   react.hanui.io  `/components` + React 전용 컴포넌트
 *
 * **한 경로는 한 호스트에만 싣는다.** 양쪽에 실으면 같은 내용이 두 주소로 색인된다.
 * 그래서 블로그·인트로는 `hanui.io`에만, 문서는 `vue.hanui.io`에만 있다.
 */

/** 문서 경로 9개. `apps/docs/src/app/docs/*`와 같아야 한다 */
export const DOC_SLUGS = [
  'introduction',
  'installation',
  'quick-start',
  'colors',
  'typography',
  'spacing',
  'border-radius',
  'layout',
  'strategy',
];

/**
 * `/docs`는 싣지 않는다 — **페이지가 없다.** 하위 9쪽만 있어서 2026-12-14까지
 * 404를 크롤러에 내보내고 있었다. 지금은 `/docs/introduction`으로 리다이렉트하므로
 * (`next.config.ts`) 목적지인 하위 9쪽만 싣는다.
 *
 * `/test`도 싣지 않는다 — 확인용 페이지다.
 * `/typography`는 `layout.tsx`만 있고 `page.tsx`가 없어 404다.
 */
const VUE_TOP = ['/components', '/a11y', '/blocks', '/showcase', '/kits'];
const ROOT_TOP = ['/', '/community', '/blog'];

/**
 * @param {object} input
 * @param {string} input.host 요청이 들어온 호스트 (`vue.hanui.io` 등)
 * @param {string[]} input.vueSlugs Vue 버전이 있는 컴포넌트 슬러그
 * @param {string[]} input.reactOnlySlugs React 주소에만 두는 컴포넌트 슬러그
 * @param {Array<{slug: string, date: string}>} input.posts 발행된 블로그 글
 * @returns {Array<{url: string, lastModified: string, changeFrequency: string, priority: number}>}
 */
export function sitemapEntries({ host, vueSlugs, reactOnlySlugs, posts }) {
  const origin = `https://${host}`;
  const now = new Date().toISOString();
  const at = (
    path,
    priority,
    changeFrequency = 'weekly',
    lastModified = now
  ) => ({
    url: path === '/' ? origin : `${origin}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  if (host === 'react.hanui.io') {
    // 옛 주소다. 컴포넌트 문서만 남기고 우선순위를 낮춘다 — 최신은 Vue 쪽이다.
    return [
      at('/components', 0.5),
      ...reactOnlySlugs.map((slug) => at(`/components/${slug}`, 0.4)),
    ];
  }

  if (host === 'hanui.io') {
    return [
      at('/', 1, 'daily'),
      at('/community', 0.6, 'monthly'),
      at('/blog', 0.8),
      ...posts.map((post) =>
        at(
          `/blog/${post.slug}`,
          0.6,
          'monthly',
          new Date(post.date).toISOString()
        )
      ),
    ];
  }

  // `vue.hanui.io`가 기본이다. 알 수 없는 호스트(미리보기 배포·로컬)도 여기로
  // 떨어뜨린다 — 그쪽이 최신이고, **요청한 호스트를 그대로 써서** 미리보기
  // 사이트맵이 운영 주소를 가리키지 않게 한다.
  return [
    at('/components', 0.9),
    ...vueSlugs.map((slug) => at(`/components/${slug}`, 0.7)),
    ...DOC_SLUGS.map((slug) => at(`/docs/${slug}`, 0.8)),
    ...VUE_TOP.filter((path) => path !== '/components').map((path) =>
      // `/blocks`는 내린 문서의 안내 페이지(묘비)다 — 들어오던 링크를 받되 낮춘다.
      at(
        path,
        path === '/blocks' ? 0.3 : 0.8,
        path === '/blocks' ? 'yearly' : 'weekly'
      )
    ),
  ];
}

/** 사이트맵 XML로 만든다. Next의 `sitemap.ts`가 하던 일을 손으로 한다 */
export function toSitemapXml(entries) {
  const body = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${e.url}</loc>\n    <lastmod>${e.lastModified}</lastmod>\n` +
        `    <changefreq>${e.changeFrequency}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}
