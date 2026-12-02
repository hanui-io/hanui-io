import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.{test,spec}.{ts,tsx}'],

    // `__experiments__`의 측정 스크립트 둘은 **`expect()`가 하나도 없다.**
    // 블로그 성능 측정 글(2026-09)에 쓸 수치를 찍는 용도라 회귀를 잡지 못하고,
    // DataTable을 수백 행으로 반복 렌더해 느리다 — CI에서 5초 기본 타임아웃을
    // 넘겨 깨졌다(2026-12-02, `pnpm test`가 CI에 들어온 날 바로 드러났다).
    // 단정이 없는 파일은 테스트가 아니므로 기본 실행에서 뺀다. 손으로는 그대로 돈다:
    //   npx vitest run src/__experiments__/profiler-real-components.test.tsx
    // 단정이 있는 `render-count.test.tsx`는 계속 돈다.
    exclude: [
      '**/node_modules/**',
      '**/dist/**',
      'src/__experiments__/profiler-real-components.test.tsx',
      'src/__experiments__/list-components-sweep.test.tsx',
    ],

    setupFiles: ['./src/test/setup.ts'],
  },
});
