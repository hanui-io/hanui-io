import { headers } from 'next/headers';

/**
 * 호스트별 robots.txt.
 *
 * **왜 정적 파일이 아닌가** — `public/robots.txt`는 세 호스트에 똑같이 나가면서
 * `Sitemap: https://hanui.io/sitemap.xml`을 가리켰다. 사이트맵을 호스트별로 가르고
 * 나면(이슈 #137) **`vue.hanui.io`의 사이트맵은 아무도 못 찾는다** — robots가 남의
 * 사이트맵을 알려 주기 때문이다. 그래서 여기서도 요청 호스트를 읽는다.
 *
 * `/test`는 확인용 페이지라 색인에서 뺀다. `/api`는 문서가 아니다.
 */
export const dynamic = 'force-dynamic';

export async function GET() {
  const host = (await headers()).get('host')?.split(':')[0] ?? 'vue.hanui.io';

  const body = [
    '# https://www.robotstxt.org/robotstxt.html',
    'User-agent: *',
    'Allow: /',
    '',
    '# 확인용 페이지와 라우트 핸들러는 색인하지 않는다',
    'Disallow: /test',
    'Disallow: /api/',
    '',
    '# 사이트맵은 호스트마다 다르다 — 자기 주소만 싣는다 (#137)',
    `Sitemap: https://${host}/sitemap.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=3600',
      vary: 'host',
    },
  });
}
