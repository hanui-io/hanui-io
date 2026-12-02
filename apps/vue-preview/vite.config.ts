import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';

/**
 * 문서 사이트의 Vue 미리보기.
 *
 * **왜 iframe인가** — `@hanui/vue/styles.css`는 1MB짜리 KRDS 전역 CSS이고
 * `html`·`body`·`button`·`a`·`label` 같은 요소 선택자를 포함한다. docs 페이지에
 * 그대로 들이면 사이드바와 본문까지 KRDS로 덮인다. React 안에 Vue를
 * `createApp`으로 마운트하는 방법이 막힌 이유도 이것이고, 스토리북을 쓴다 해도
 * 격리는 결국 iframe이 한다.
 *
 * **왜 docs/public에 바로 빌드하나** — Next.js가 `public/`을 정적으로 서빙하므로
 * 추가 서버나 배포 대상이 늘지 않는다. `apps/docs`가 이 패키지를 의존성으로
 * 들고 있어서(package.json) turbo가 docs보다 먼저 빌드한다.
 */
export default defineConfig({
  plugins: [vue()],
  // docs가 /vue-preview/ 아래로 서빙한다. 빼면 번들이 /assets/…를 가리켜
  // docs의 404로 떨어진다.
  base: '/vue-preview/',
  build: {
    outDir: resolve(__dirname, '../docs/public/vue-preview'),
    emptyOutDir: true,
    // 예제마다 CSS 청크가 따로 나와야 한다. 한 파일로 합치면 미리보기 하나를
    // 열 때 27개 컴포넌트의 CSS를 전부 받는다.
    cssCodeSplit: true,
  },
  server: { fs: { allow: ['../..'] } },
});
