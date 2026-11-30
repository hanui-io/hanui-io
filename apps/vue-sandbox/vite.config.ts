import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';

/**
 * 페이지 둘을 같은 App으로 띄워 CSS 두 방식을 나란히 비교한다.
 *
 *  - index.html → `@hanui/vue/styles.css` (KRDS 전체 묶음)
 *  - split.html → `base.css` + 쓰는 컴포넌트의 CSS만
 *
 * `build` 스크립트를 일부러 두지 않았다 — turbo의 `build`가 이 앱까지 돌리면
 * 샌드박스가 깨질 때 저장소 전체 빌드가 멈춘다. 크기를 볼 때는 `pnpm sizes`.
 */
export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      input: {
        full: resolve(__dirname, 'index.html'),
        split: resolve(__dirname, 'split.html'),
      },
    },
    // 두 진입점의 CSS가 한 파일로 합쳐지면 비교가 안 된다.
    cssCodeSplit: true,
  },
  server: { fs: { allow: ['../..'] } },
});
