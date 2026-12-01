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
  css: {
    // 이게 없으면 Vite가 KRDS CSS의 `/*# sourceMappingURL=vue.css.map */`를
    // 공백으로 지운다. 그러면 개발자 도구가 규칙의 출처를 못 찾아 전부
    // 번들 파일 한 줄(`vue.css:1`)로 보인다. 켜 두면 `_button.scss:55`처럼
    // KRDS 원본 위치가 뜬다 — 이 앱의 일이 KRDS와 대조하는 것이므로 필수다.
    devSourcemap: true,
  },
  build: {
    // CSS 출처를 보려면 `pnpm dev`를 써야 한다. Vite 프로덕션 빌드는 번들한
    // CSS의 소스맵을 내보내지 않는다(`build.sourcemap`도 `--minify false`도
    // 소용없다 — 둘 다 실측). 그래서 `pnpm preview`로 열면 규칙이 전부
    // `full-<해시>.css:1`로 보인다. 크기 측정용이지 디버깅용이 아니다.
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
