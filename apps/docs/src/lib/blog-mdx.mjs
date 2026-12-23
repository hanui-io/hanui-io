/**
 * 블로그 MDX 컴파일.
 *
 * **왜 모듈로 떼어 놓았나** — 글을 화면에 그리는 쪽(`app/blog/[slug]/page.tsx`)과
 * 예약 큐를 검사하는 쪽(`blog-queue-mdx.test.mjs`)이 **같은 조건으로** 컴파일해야
 * 한다. 따로 두면 "검사는 통과했는데 운영에서 깨진다"가 된다 — 발행과 부재 감시가
 * `blog-queue.mjs` 하나를 같이 쓰는 것과 같은 이유다(이슈 #141).
 *
 * 옵션을 바꾸면 **양쪽이 같이 바뀐다.** 그게 이 파일의 목적이다.
 */
import { compile, run } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import * as runtime from 'react/jsx-runtime';

/** 화면과 검사가 공유하는 컴파일 옵션. 여기만 고친다. */
export const MDX_COMPILE_OPTIONS = {
  outputFormat: 'function-body',
  remarkPlugins: [remarkGfm],
};

/**
 * MDX 본문을 React 컴포넌트로 만든다.
 *
 * @param {string} source 프론트매터를 벗긴 MDX 본문
 * @returns {Promise<import('react').ComponentType<Record<string, unknown>>>} MDX 컴포넌트
 */
export async function compileMdx(source) {
  const code = String(await compile(source, MDX_COMPILE_OPTIONS));
  const { default: MDXContent } = await run(code, {
    ...runtime,
    baseUrl: import.meta.url,
  });
  return MDXContent;
}
