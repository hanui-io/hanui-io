import type { NextConfig } from 'next';
import createMDX from '@next/mdx';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { reactOnlyComponentSlugs } from './src/lib/react-only-components.mjs';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    const reactOnlySlugs = reactOnlyComponentSlugs(process.cwd()).join('|');
    return [
      // **React 전용 컴포넌트 문서 40쪽은 react.hanui.io에만 둔다.**
      //
      // 사이드바는 이미 걸러져서 vue.hanui.io에는 Vue 27개만 뜬다. 그런데 주소를
      // 직접 치면 나머지가 열렸다 — 2026-12-14 실측으로 `/components/sidebar`가
      // `@hanui/react`·`lucide-react` import를, `/components/code`가
      // `import { useState } from 'react'`를 **Vue 주소에서** 보여줬다.
      // 나머지 38쪽도 배너를 달고 React 예제를 끝까지 보여준다.
      //
      // 목록은 손으로 적지 않는다 — `vue-api.json`과 문서 폴더에서 매번 계산한다
      // (이유는 `src/lib/react-only-components.mjs` 머리말).
      //
      // hanui.io 규칙을 **아래 일괄 규칙보다 먼저** 둔다. 먼저 매칭되는 것이
      // 이기므로, 이게 없으면 hanui.io → vue.hanui.io → react.hanui.io로
      // 리다이렉트가 두 번 일어난다.
      {
        source: `/components/:slug(${reactOnlySlugs})`,
        has: [{ type: 'host', value: 'hanui.io' }],
        destination: 'https://react.hanui.io/components/:slug',
        permanent: false,
      },
      {
        source: `/components/:slug(${reactOnlySlugs})`,
        has: [{ type: 'host', value: 'vue.hanui.io' }],
        destination: 'https://react.hanui.io/components/:slug',
        permanent: false,
      },

      // `/docs`에는 페이지가 없다 — 하위 9쪽만 있다. 그런데 사이트맵이 이 주소를
      // 싣고 있어서 2026-12-14까지 **404를 크롤러에 내보내고 있었다.**
      // 밖에서 들어오던 링크를 끊지 않도록 첫 장으로 보낸다(사이트맵에서도 뺐다).
      {
        source: '/docs',
        destination: '/docs/introduction',
        permanent: false,
      },

      // www → non-www 리다이렉트는 Vercel 도메인 설정에서 처리
      // (next.config에서 하면 Vercel 자체 리다이렉트와 충돌하여 무한 루프 발생)

      // hanui.io는 인트로 + 블로그만 남긴다. 문서 경로는 최신인 Vue로 보낸다.
      // `/`(인트로)·`/blog/*`·`/sitemap.xml`·`/blog/rss.xml`은 아래 목록에 넣지 말 것.
      // permanent: false(307)로 둔다 — 308은 브라우저가 영구 캐시해서 되돌리기 어렵다.
      // `api`는 넣지 말 것 — /api/*는 문서가 아니라 라우트 핸들러다.
      // /api/search는 헤더 검색창이 POST로 부르고(교차 출처가 되면 CORS로 막힌다),
      // /api/cron/blog-watch는 Vercel cron이 hanui.io로 때린다(리다이렉트되면 발행이 멈춘다).
      {
        source:
          '/:path(components|blocks|kits|showcase|a11y|docs|typography)/:rest*',
        has: [{ type: 'host', value: 'hanui.io' }],
        destination: 'https://vue.hanui.io/:path/:rest*',
        permanent: false,
      },

      // Kit 문서는 2026-11-23에 내렸다. `/kits`만 안내 페이지로 남기고 하위는 그쪽으로 보낸다.
      // 발행된 글(`hanui-kits.mdx`)이 `/kits/board`로 링크하고 있어 404로 두지 않는다.
      {
        source: '/kits/:rest+',
        destination: '/kits',
        permanent: false,
      },

      // React를 전제한 네 구획은 2026-12-02에 내렸다 — `/blocks`(29) · `/showcase`(13) ·
      // `/templates`(4) · `/playground`(2). `/blocks`는 안내 페이지로 남겼고,
      // **`/showcase`는 2026-12-03에 실제 제품 화면을 찍은 갤러리로 되살렸다**(여기서 뺀다).
      // 나머지 둘과 하위 경로는 안내 페이지로 보낸다 — 404로 두면 밖에서 들어오던
      // 주소가 끊긴다. permanent: false(307).
      {
        source: '/blocks/:rest+',
        destination: '/blocks',
        permanent: false,
      },
      {
        source: '/:path(templates|playground)/:rest*',
        destination: '/blocks',
        permanent: false,
      },
      // 되살린 `/showcase`는 한 장짜리 갤러리다. 옛 하위 경로
      // (`/showcase/public/notice` 등 13개)는 그 한 장으로 보낸다 — 2026-12-03에
      // showcase를 위 목록에서 빼면서 이것들이 404가 되는 구멍이 생겼었다.
      {
        source: '/showcase/:rest+',
        destination: '/showcase',
        permanent: false,
      },

      // 이전 경로 → 현재 경로
      {
        source: '/design-system/typography',
        destination: '/docs/typography',
        permanent: true,
      },
      {
        source: '/design-system/spacing',
        destination: '/docs/spacing',
        permanent: true,
      },
      {
        source: '/design-system/colors',
        destination: '/docs/colors',
        permanent: true,
      },
      {
        source: '/components/inpagenavigation',
        destination: '/components/in-page-navigation',
        permanent: true,
      },
      {
        source: '/components/section-heading',
        destination: '/components/section-heading-system',
        permanent: true,
      },
    ];
  },
  // `typescript.ignoreBuildErrors`를 두지 않는다. 2026-12-02에 걷었다 —
  // 그때까지 타입 오류 108건이 이 설정 뒤에 가려져 빌드가 통과했다(이슈 #113).
  // CI의 Type Check(`pnpm typecheck`)와 여기 두 곳에서 모두 걸리게 둔다.
  eslint: {
    ignoreDuringBuilds: true,
  },
  transpilePackages: ['@hanui/react'],
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'img.freepik.com',
      },
    ],
    qualities: [85],
  },
  // NOTE: optimizePackageImports disabled - it incorrectly tries to bundle
  // content components (PageSection, SectionHeading) with @hanui/react
  // experimental: {
  //   optimizePackageImports: ['@hanui/react'],
  // },
  webpack: (config) => {
    // Enable CSS imports from workspace packages
    config.resolve.extensionAlias = {
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.css': ['.css'],
    };
    return config;
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeHighlight],
  },
});

export default withMDX(nextConfig);
