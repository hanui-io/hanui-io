import { headers } from 'next/headers';
import { getAllPosts } from '@/lib/blog';
import vueApi from '@/lib/vue-api.json';
import { reactOnlySlugsFrom } from '@/lib/react-only-components.mjs';
import componentSlugs from '@/lib/component-slugs.json';
import { sitemapEntries, toSitemapXml } from '@/lib/sitemap-entries.mjs';

/**
 * 호스트별 사이트맵.
 *
 * **왜 `sitemap.ts`가 아닌 라우트 핸들러인가** — Next의 `sitemap()`은 호스트를 받지
 * 않고 빌드 때 한 벌로 만들어진다. 그래서 `baseUrl`이 `'https://hanui.io'`로 박혀
 * 있었고, 세 호스트가 한 앱을 공유하는 이 사이트에서는 **어느 호스트에서 받아도
 * 남의 주소**가 나왔다(이슈 #137). 여기서는 `headers()`로 실제 호스트를 읽는다.
 *
 * 무엇을 싣는지는 `sitemap-entries.mjs`가 정한다 — 순수 함수라 테스트로 고정돼 있다.
 */
export const dynamic = 'force-dynamic';

export async function GET() {
  const host = (await headers()).get('host')?.split(':')[0] ?? 'vue.hanui.io';

  const entries = sitemapEntries({
    host,
    vueSlugs: Object.keys(vueApi),
    // **파일 시스템을 읽지 않는다.** 이 핸들러는 요청 때 돌고, 배포된 번들에는
    // `src/app/components/`가 없다 — 빌드 때 굳혀 둔 생성물을 쓴다.
    reactOnlySlugs: reactOnlySlugsFrom(componentSlugs, Object.keys(vueApi)),
    posts: getAllPosts().map((post) => ({ slug: post.slug, date: post.date })),
  });

  return new Response(toSitemapXml(entries), {
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      // 호스트마다 다른 답을 주므로 캐시가 호스트를 키로 삼아야 한다.
      'cache-control': 'public, max-age=0, s-maxage=3600',
      vary: 'host',
    },
  });
}
