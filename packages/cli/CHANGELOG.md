# @hanui/cli

## 0.4.1

### Patch Changes

Vue 프로젝트에서 `init` → `add` → `build`가 실제로 통과하지 않던 결함 세 개를 고쳤습니다.

- **`add`가 `hanui.json`의 `framework`를 읽지 않던 문제.** `-f, --framework` 옵션에
  기본값 `'react'`가 박혀 있어서 `options.framework`가 항상 truthy였고,
  `|| hanuiConfig?.framework` 로 넘어가지 못했습니다. Vue 프로젝트에서
  `hanui add button`을 하면 React `button.tsx`가 설치되고 `@hanui/vue`도
  의존성에 추가되지 않았습니다. 이제 플래그 없이 `hanui.json`을 따릅니다.

- **`init`이 tsconfig의 glob을 깨뜨리던 문제.** 주석 제거를 정규식
  `/\/\*[\s\S]*?\*\/|\/\/.*/g` 로 하고 있어서, `"include": ["src/**/*.ts"]` 의
  `/**/` 를 블록 주석으로 보고 지워 `"src*.ts"` 로 만들었습니다. 그 결과를
  되쓰는 바람에 `npm run build`가 `TS18003: No inputs were found` 로
  실패했습니다. 이제 `jsonc-parser`로 해당 자리만 편집하므로 주석과 서식,
  손대지 않은 키가 그대로 남습니다.

- **`init`이 쓰던 `baseUrl`이 TypeScript 6에서 빌드를 멈추던 문제.**
  `baseUrl`은 deprecated라 `error TS5101`이 납니다. `paths`의 상대 경로는
  TS 4.1부터 tsconfig 위치 기준으로 풀리므로 `baseUrl` 없이 `paths`만 씁니다.

`init` 완료 안내의 `npx hanui add button -f vue` 도 `npx hanui add button` 으로
고쳤습니다.

## 0.3.0

### Minor Changes

- f128e8e: feat: Tailwind v4 지원 추가
  - Tailwind v3/v4 자동 감지 기능 추가
  - v4: `@theme` 블록 자동 생성으로 KRDS 색상 유틸리티 매핑
  - v3: 기존 방식대로 `hanui.preset.js` 생성
  - `hanui.json`에 tailwind version 정보 저장
