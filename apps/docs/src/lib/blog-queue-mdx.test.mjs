/**
 * 예약 큐와 발행된 글의 MDX가 실제로 컴파일되는지 본다.
 *
 * 실행: node --test apps/docs/src/lib/blog-queue-mdx.test.mjs
 *
 * **왜 필요한가** — `apps/docs/blog-queue/`는 `content/blog/` 밖이라 문서 빌드에
 * 들어가지 않는다. 깨진 MDX를 큐에 넣으면 **발행일에야 드러나고**, 그날
 * `publish-due-posts.mjs`가 그 파일을 `content/blog/`로 옮겨 **main에 푸시한다**
 * → 운영 빌드가 깨진다. 사람이 끼어들 자리가 없다(이슈 #141).
 *
 * 화면과 **같은 조건으로** 컴파일하려고 `blog-mdx.mjs`를 같이 쓴다. 옵션을 따로
 * 두면 "검사는 통과했는데 운영에서 깨진다"가 된다.
 *
 * **이 검사가 못 보는 것** — `<Foo />`처럼 정의되지 않은 컴포넌트는 컴파일이 아니라
 * 그리는 시점에 터진다. 지금 글들은 커스텀 컴포넌트를 쓰지 않아(대문자 태그는 전부
 * 코드 블록 안 예제다) 여기까지만 본다. 글에서 컴포넌트를 쓰기 시작하면
 * 렌더 검사를 더해야 한다.
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { compileMdx } from './blog-mdx.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const QUEUE_DIR = join(here, '../../blog-queue');
const PUBLISHED_DIR = join(here, '../content/blog');

/** 프론트매터에 반드시 있어야 하는 칸. 없으면 목록·OG·사이트맵이 빈칸으로 나간다. */
const REQUIRED_FIELDS = ['title', 'description', 'date', 'tags', 'author'];

function mdxFiles(dir) {
  return readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .sort()
    .map((name) => {
      const { data, content } = matter(readFileSync(join(dir, name), 'utf8'));
      return { name, data, content };
    });
}

const queue = mdxFiles(QUEUE_DIR);
const published = mdxFiles(PUBLISHED_DIR);

describe('예약 큐 MDX (#141)', () => {
  // 큐가 비는 날이 있다. 그때 이 파일이 **아무것도 보지 않고** 통과하면
  // "검사가 있다"는 착각만 남는다. 그래서 발행된 글까지 같이 센다.
  test('검사가 실제로 파일을 읽었다 — 경로가 바뀌면 조용히 비어버린다', () => {
    assert.ok(
      queue.length + published.length >= 50,
      `큐 ${queue.length}편 + 발행 ${published.length}편뿐이다 — 경로가 바뀌었는지 확인한다`
    );
    assert.ok(
      published.length >= 50,
      `발행된 글이 ${published.length}편뿐이다`
    );
  });

  for (const post of queue) {
    test(`${post.name} — 컴파일된다`, async () => {
      const MDXContent = await compileMdx(post.content);
      assert.equal(typeof MDXContent, 'function');
    });

    test(`${post.name} — 프론트매터가 갖춰져 있다`, () => {
      for (const field of REQUIRED_FIELDS) {
        assert.ok(
          post.data[field] !== undefined && post.data[field] !== '',
          `${field}이(가) 없다`
        );
      }
      assert.ok(
        Array.isArray(post.data.tags) && post.data.tags.length > 0,
        'tags가 비어 있다'
      );
      assert.match(
        String(post.data.date),
        /^\d{4}-\d{2}-\d{2}$/,
        `date가 YYYY-MM-DD가 아니다: ${post.data.date}`
      );
    });
  }

  test('발행된 글도 전부 컴파일된다', async () => {
    const broken = [];
    for (const post of published) {
      try {
        await compileMdx(post.content);
      } catch (error) {
        broken.push(`${post.name}: ${error.message}`);
      }
    }
    assert.deepEqual(broken, []);
  });
});
