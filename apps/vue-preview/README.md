# vue-preview

문서 사이트가 iframe으로 싣는 **Vue 컴포넌트 미리보기**. `apps/docs/public/vue-preview/`로 빌드된다.

## 왜 있나

`apps/docs`는 React다. Vue 주소(vue.hanui.io)에서도 미리보기는 `@hanui/react` 컴포넌트를 그려 왔다. 화면과 코드가 서로 다른 것을 가리킨다 — React Button에는 `ghost`·`outline`이 있고 Vue Button에는 없다.

React 안에 Vue를 `createApp`으로 마운트하는 길은 막혀 있다. `@hanui/vue`의 스타일은 KRDS 전역 CSS(1,015,494 바이트)이고 `html`·`body`·`button`·`a`·`label` 같은 **요소 선택자**를 포함한다. 문서 페이지에 들이면 사이드바까지 덮인다. 스토리북을 써도 격리는 결국 iframe이 한다.

## 예제 추가하기

```
src/examples/<슬러그>.vue
```

슬러그는 문서 주소와 같게 둔다(`/components/tab` → `tab.vue`). 문서에서는 이렇게 쓴다.

```tsx
import { VuePreview } from '@/components/content';

<VuePreview slug="tab" title="Tab 컴포넌트 미리보기" />;
```

예제 안에서 **필요한 CSS만** 싣는다.

```ts
import '@hanui/vue/styles/base.css'; // 토큰·reset·전역 규칙. 늘 필요하다
import '@hanui/vue/styles/tab.css'; // 이 컴포넌트 것만
```

전체 묶음(`@hanui/vue/styles.css`)을 쓰면 미리보기 하나에 1MB를 받는다. 쪼개 실으면 tab 기준 263 kB(gzip 39 kB)다. 예제가 둘 이상이 되면 Vite가 공통 `base.css`를 별도 청크로 뽑아 브라우저가 한 번만 받는다.

## 아는 한계

- **다크 모드는 문서 테마 토글을 따르지 않는다.** KRDS는 `.dark` 클래스가 아니라 `prefers-color-scheme`으로 어둡게 그린다(실측: `.dark` 0곳, `prefers-color-scheme: dark` 55곳). 이 틀은 **운영체제 설정**을 따른다. 토글에 맞추려면 KRDS CSS에 클래스 기반 분기가 먼저 있어야 한다.
- **`pnpm dev`로 docs만 띄우면 미리보기가 갱신되지 않는다.** 이 앱은 빌드 결과를 `public/`에 떨구는 구조다. 예제를 고치는 중이라면 `pnpm -C apps/vue-preview dev`(= `vite build --watch`)를 같이 돌린다.
- **turbo 캐시를 껐다.** 결과물이 패키지 바깥으로 나가 turbo가 복원하지 못한다. 캐시가 맞았다고 건너뛰면 미리보기 없이 배포된다.

## 높이 맞추기

iframe은 내용 높이를 스스로 못 맞춘다. 이 틀이 `postMessage`로 알리고 `VuePreview`가 받아 적용한다.

두 가지를 조심한다. 둘 다 실제로 밟았다.

1. **`documentElement.scrollHeight`를 쓰지 않는다.** viewport보다 작아지지 않아서 iframe이 이미 가진 높이를 그대로 되돌려준다 — 높이가 처음 값에 영원히 멈춘다. 내용 요소를 재고 body 바깥 여백을 더한다.
2. **부모가 물어보는 경로가 있어야 한다.** 틀이 먼저 뜨고 docs의 하이드레이션이 나중이면 첫 메시지를 받을 리스너가 없다. `ResizeObserver`는 크기가 다시 바뀔 때까지 울리지 않는다.
