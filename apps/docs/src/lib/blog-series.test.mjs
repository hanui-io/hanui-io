import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * 블로그 글의 시리즈 배정을 지킨다.
 *
 * 왜 — series를 빠뜨려도 **빌드는 통과하고 글은 멀쩡히 보인다.** 시리즈 목차와
 * 목록의 시리즈 필터에서만 조용히 빠진다. 2026-12-07에 세어 보니 85편 중 28편이
 * 그렇게 빠져 있었고, 아무도 1년 가까이 몰랐다.
 *
 * 그래서 **침묵을 허용하지 않는다.** 모든 글은 둘 중 하나를 밝혀야 한다 —
 * `series`에 속하거나, `standalone: true`로 "혼자 가는 글"이라고 적거나.
 * 빠뜨리면 여기서 걸린다.
 *
 * 발행본과 **큐를 함께** 본다. 큐에 있는 글의 번호가 틀리면 발행된 뒤가 아니라
 * 지금 걸려야 고치기 쉽다.
 */

const here = dirname(fileURLToPath(import.meta.url));
const PUBLISHED = join(here, '../content/blog');
const QUEUE = join(here, '../../blog-queue');

const readField = (fm, key) => {
  const m = fm.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'));
  if (!m) return null;
  return m[1].trim().replace(/^['"]|['"]$/g, '');
};

const load = (dir, published) => {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((file) => {
      const raw = readFileSync(join(dir, file), 'utf-8');
      const m = raw.match(/^---\n([\s\S]*?)\n---/);
      assert.ok(m, `${file}: frontmatter가 없다`);
      const fm = m[1];
      return {
        slug: file.replace(/\.mdx$/, ''),
        published,
        series: readField(fm, 'series'),
        order: readField(fm, 'seriesOrder'),
        standalone: readField(fm, 'standalone'),
      };
    });
};

const posts = [...load(PUBLISHED, true), ...load(QUEUE, false)];

describe('블로그 시리즈 배정', () => {
  test('글이 하나라도 읽힌다', () => {
    assert.ok(posts.length > 0, '글을 하나도 못 읽었다 — 경로가 바뀌었나');
  });

  test('모든 글은 series에 속하거나 standalone이라고 밝힌다', () => {
    const silent = posts
      .filter((p) => !p.series && p.standalone !== 'true')
      .map((p) => p.slug);
    assert.deepEqual(
      silent,
      [],
      `시리즈를 정하지 않은 글이 있다. series를 넣거나, 혼자 가는 글이면 standalone: true를 적는다:\n  ${silent.join('\n  ')}`
    );
  });

  test('series와 standalone을 같이 적지 않는다', () => {
    const both = posts
      .filter((p) => p.series && p.standalone === 'true')
      .map((p) => p.slug);
    assert.deepEqual(both, [], `둘 다 적힌 글: ${both.join(', ')}`);
  });

  test('series가 있으면 seriesOrder도 있다', () => {
    const missing = posts
      .filter((p) => p.series && !/^\d+$/.test(p.order ?? ''))
      .map((p) => `${p.slug} (seriesOrder=${p.order})`);
    assert.deepEqual(
      missing,
      [],
      `번호가 없거나 정수가 아니다:\n  ${missing.join('\n  ')}`
    );
  });

  const bySeries = new Map();
  for (const p of posts.filter((x) => x.series)) {
    if (!bySeries.has(p.series)) bySeries.set(p.series, []);
    bySeries.get(p.series).push(p);
  }

  test('시리즈 안의 번호는 1부터 빈칸 없이 이어진다', () => {
    const broken = [];
    for (const [name, list] of bySeries) {
      const nums = list.map((p) => Number(p.order)).sort((a, b) => a - b);
      const want = Array.from({ length: nums.length }, (_, i) => i + 1);
      if (nums.join() !== want.join())
        broken.push(`${name}: ${nums.join(', ')}`);
    }
    assert.deepEqual(
      broken,
      [],
      `번호가 어긋난 시리즈:\n  ${broken.join('\n  ')}`
    );
  });

  test('한 편짜리 시리즈를 발행하지 않는다', () => {
    // 큐에 다음 편이 있으면 시작 중인 것이라 통과시킨다.
    const lonely = [...bySeries]
      .filter(([, list]) => list.length === 1 && list[0].published)
      .map(([name, list]) => `${name} (${list[0].slug})`);
    assert.deepEqual(
      lonely,
      [],
      `한 편뿐인 시리즈는 독자에게 「1편짜리 목차」를 보여준다. 다른 시리즈에 합치거나 standalone으로 돌린다:\n  ${lonely.join('\n  ')}`
    );
  });
});
