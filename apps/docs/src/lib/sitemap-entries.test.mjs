/** 실행: node --test apps/docs/src/lib/sitemap-entries.test.mjs */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { sitemapEntries, toSitemapXml, DOC_SLUGS } from './sitemap-entries.mjs';
import { reactOnlySlugsFrom } from './react-only-components.mjs';

const LIB = fileURLToPath(new URL('.', import.meta.url));
const read = (f) => JSON.parse(readFileSync(join(LIB, f), 'utf8'));
const vueSlugs = Object.keys(read('vue-api.json'));
const allSlugs = read('component-slugs.json');
const reactOnlySlugs = reactOnlySlugsFrom(allSlugs, vueSlugs);
const posts = [
  { slug: 'first-post', date: '2026-12-01' },
  { slug: 'second-post', date: '2026-12-17' },
];

const make = (host) =>
  sitemapEntries({ host, vueSlugs, reactOnlySlugs, posts });
const paths = (host) =>
  make(host).map((e) => e.url.replace(`https://${host}`, '') || '/');

describe('sitemapEntries (#137)', () => {
  it('모든 주소가 요청한 호스트를 쓴다 — 이것이 결함이었다', () => {
    // 2026-12-14까지 세 호스트 모두 `https://hanui.io/...` 167개를 내보냈다.
    for (const host of ['hanui.io', 'vue.hanui.io', 'react.hanui.io']) {
      for (const entry of make(host)) {
        assert.ok(
          entry.url.startsWith(`https://${host}`),
          `${host}에서 ${entry.url}가 나왔다`
        );
      }
    }
  });

  it('알 수 없는 호스트도 자기 호스트를 쓴다 — 미리보기 배포가 운영을 가리키면 안 된다', () => {
    const host = 'hanui-io-git-wt-foo.vercel.app';
    for (const entry of make(host)) {
      assert.ok(entry.url.startsWith(`https://${host}`));
    }
  });

  it('호스트마다 자기 것만 싣는다', () => {
    const vue = paths('vue.hanui.io');
    const react = paths('react.hanui.io');
    const root = paths('hanui.io');

    // Vue 주소에는 Vue 컴포넌트만, React 주소에는 React 전용만.
    for (const slug of vueSlugs) {
      assert.ok(vue.includes(`/components/${slug}`), `vue에 ${slug}가 없다`);
      assert.ok(
        !react.includes(`/components/${slug}`),
        `react에 ${slug}가 있다`
      );
    }
    for (const slug of reactOnlySlugs) {
      assert.ok(
        react.includes(`/components/${slug}`),
        `react에 ${slug}가 없다`
      );
      assert.ok(!vue.includes(`/components/${slug}`), `vue에 ${slug}가 있다`);
    }
    // 문서는 Vue 주소에만. hanui.io의 문서 경로는 전부 vue로 리다이렉트된다.
    for (const slug of DOC_SLUGS) {
      assert.ok(vue.includes(`/docs/${slug}`));
      assert.ok(!root.includes(`/docs/${slug}`));
      assert.ok(!react.includes(`/docs/${slug}`));
    }
  });

  it('한 경로가 두 호스트에 실리지 않는다 — 같은 내용이 두 주소로 색인된다', () => {
    const hosts = ['hanui.io', 'vue.hanui.io', 'react.hanui.io'];
    const seen = new Map();
    for (const host of hosts) {
      for (const p of paths(host)) {
        // `/components` 목록 페이지는 양쪽 주소에서 **내용이 다르다**(사이드바가
        // 프레임워크로 걸러진다). 그래서 이것만 예외다.
        if (p === '/components') continue;
        assert.ok(!seen.has(p), `${p}가 ${seen.get(p)}와 ${host} 양쪽에 있다`);
        seen.set(p, host);
      }
    }
  });

  it('블로그와 인트로는 hanui.io에만 있다', () => {
    const root = paths('hanui.io');
    assert.ok(root.includes('/'));
    assert.ok(root.includes('/blog'));
    assert.ok(root.includes('/blog/first-post'));
    assert.ok(!paths('vue.hanui.io').some((p) => p.startsWith('/blog')));
  });

  it('글의 lastModified는 글 날짜다 — 전부 오늘로 적으면 크롤러가 매일 다시 긁는다', () => {
    const entry = make('hanui.io').find((e) =>
      e.url.endsWith('/blog/second-post')
    );
    assert.equal(entry.lastModified.slice(0, 10), '2026-12-17');
  });

  it('404를 내는 주소를 싣지 않는다', () => {
    // `/docs`는 페이지가 없다(하위 9쪽뿐). `/typography`는 layout.tsx만 있다.
    // `/test`는 확인용이다. 셋 다 2026-12-14까지 사이트맵에 있었거나 있을 뻔했다.
    for (const host of ['hanui.io', 'vue.hanui.io', 'react.hanui.io']) {
      const p = paths(host);
      assert.ok(!p.includes('/docs'), `${host}에 /docs가 있다`);
      assert.ok(!p.includes('/typography'), `${host}에 /typography가 있다`);
      assert.ok(!p.includes('/test'), `${host}에 /test가 있다`);
    }
  });

  it('비어 있지 않다 — 빈 사이트맵은 조용히 통과한다', () => {
    assert.ok(make('vue.hanui.io').length > 30);
    assert.ok(make('react.hanui.io').length > 30);
    assert.ok(make('hanui.io').length >= 4);
  });

  it('XML이 loc·lastmod·changefreq·priority를 담는다', () => {
    const xml = toSitemapXml(make('vue.hanui.io'));
    assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
    assert.match(
      xml,
      /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/
    );
    assert.match(
      xml,
      /<loc>https:\/\/vue\.hanui\.io\/components\/button<\/loc>/
    );
    assert.match(xml, /<changefreq>weekly<\/changefreq>/);
    assert.match(xml, /<priority>0\.7<\/priority>/);
    assert.equal(
      (xml.match(/<url>/g) ?? []).length,
      make('vue.hanui.io').length
    );
  });
});
