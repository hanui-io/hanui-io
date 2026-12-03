# 컴포넌트 문서 페이지 규격

> 이 문서의 규칙 중 기계가 볼 수 있는 것은 `apps/docs/src/lib/vue-doc-wiring.test.mjs`가 CI에서 본다. 규칙을 바꿨으면 검사도 같이 바꾼다. 검사가 없는 규칙은 지켜지지 않는다 — 이 저장소에서 손으로 맞춘 목록이 조용히 어긋난 일이 여러 번 있었다.

`apps/docs/src/app/components/<슬러그>/` 아래 문서를 쓸 때 따르는 구조다. **모든 페이지가 같은 모양이어야 방문자가 어디를 봐야 할지 매번 다시 배우지 않는다.** React 문서 59개가 이미 이 구조라, Vue 문서도 여기에 맞춘다.

바꿀 때는 이 문서를 먼저 고치고 페이지를 따라 고친다. 반대로 하면 다음 사람이 다른 모양을 만든다.

---

## 파일 두 개

```
components/<슬러그>/
├── page.tsx      서버 컴포넌트. metadata만.
└── content.tsx   'use client'. 화면 전체.
```

`page.tsx`는 이 모양에서 벗어나지 않는다.

```tsx
import type { Metadata } from 'next';
import TabPage from './content';

export const metadata: Metadata = {
  title: 'Tab 탭',
  description: '…',
  alternates: { canonical: '/components/tab' },
};

export default function Page() {
  return <TabPage />;
}
```

`alternates.canonical`을 빠뜨리면 그 페이지는 홈의 중복본으로 색인된다. 2026-11-17에 블로그 전체가 그랬다.

---

## content.tsx 뼈대

```tsx
'use client';

import {
  PageSection as Section,
  Subsection,
  Heading,
  PageNavigation,
  ComponentPreview,
  Installation,
  VueApiReference,
  VueOverviewPending,
  UnlessVueApi,
} from '@/components/content';
import { Tabs, TabsList, TabsTrigger, TabsContent, Code } from '@hanui/react';

export default function TabPage() {
  return (
    <>
      <Heading level="h1" title="Tab" description="한 줄 설명." />

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="api">API 레퍼런스</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <VueOverviewPending />
          <UnlessVueApi>{/* 개요 탭 내용 — 아래 참고 */}</UnlessVueApi>
        </TabsContent>

        <TabsContent value="api">
          <VueApiReference />
          <UnlessVueApi>{/* API 탭 내용 — 아래 참고 */}</UnlessVueApi>
        </TabsContent>
      </Tabs>

      <PageNavigation />
    </>
  );
}
```

`PageNavigation`에 `prev`·`next`를 **넘기지 않는다.** 사이드바와 같은 목록에서 계산한다. 손으로 적으면 Vue에 없는 컴포넌트로 가는 화살표가 남는다.

---

## 개요 탭

절 순서를 지킨다. 없는 절은 건너뛰되 순서는 바꾸지 않는다.

| 순서 | id              | 제목                         | 내용                                    |
| ---- | --------------- | ---------------------------- | --------------------------------------- |
| 1    | `overview`      | 개요 (`className="sr-only"`) | 가장 단순한 예제 하나 — 미리보기 + 코드 |
| 2    | —               | —                            | `<Installation componentName="tab" />`  |
| 3    | `usage`         | 사용법                       | import와 기본 사용 코드                 |
| 4    | `examples`      | 예제                         | 변형마다 `Subsection level="h3"` 하나씩 |
| 5    | `accessibility` | 접근성                       | 이 컴포넌트가 보장하는 것               |

1번 제목이 `sr-only`인 이유 — 화면에는 미리보기가 바로 나오는 게 자연스럽지만, 목차와 스크린리더에는 절 이름이 있어야 한다.

### 미리보기는 그 문서의 프레임워크 것을 쓴다

| 문서  | 쓰는 것                               | 그리는 것                      |
| ----- | ------------------------------------- | ------------------------------ |
| React | `<ComponentPreview>`                  | `@hanui/react` 컴포넌트        |
| Vue   | `<VuePreview slug="tab" title="…" />` | `@hanui/vue` 컴포넌트 (iframe) |

**Vue 문서에 `ComponentPreview`를 쓰지 않는다.** 그건 React 컴포넌트를 그려서, 화면과 아래 코드가 서로 다른 것을 가리킨다. 예를 들어 React Button에는 `ghost`·`outline`이 있고 Vue Button에는 없다 — `text`·`link`다.

`VuePreview`는 `apps/vue-preview/src/examples/<슬러그>.vue`를 iframe으로 싣는다. 예제 파일이 없으면 미리보기 자리에 그 사실이 적힌다. **작업 순서와 컴포넌트마다 볼 점검표는 [vue-preview-guide.md](vue-preview-guide.md)에 있다** — 미리보기를 붙이는 일은 겸사겸사가 아니라 KRDS 대조 점검 그 자체다. iframe인 이유와 앱 구조는 [apps/vue-preview/README.md](../apps/vue-preview/README.md).

**다크 모드는 문서 테마 토글을 따르지 않는다.** KRDS는 `prefers-color-scheme`으로 그리므로 미리보기는 운영체제 설정을 따른다.

각 절은 `<Section level="h2">`로 감싼다. 절 간격(40px/80px)이 여기서 나온다.

```tsx
<Section level="h2">
  <Heading level="h2" id="overview" title="개요" className="sr-only" />
  <ComponentPreview>
    <Tab items={…} />
  </ComponentPreview>
  <Code variant="block" language="html">
    {`<Tab :items="items" />`}
  </Code>
</Section>

<Section level="h2">
  <Installation componentName="tab" />
</Section>
```

`Installation`은 주소에 맞춰 명령을 바꾼다 — Vue 주소에서는 `--framework vue`를 붙인다. 설치 코드를 손으로 적지 않는다.

### KRDS 원본을 고친 컴포넌트

KRDS 원본의 결함을 보완한 컴포넌트는 **접근성 절 안에** `Subsection level="h3"`으로 적는다. 별도 h2 절(`KRDS 원본에서 보완한 것`)을 만들지 않는다 — 다른 페이지에 없는 절이 생기면 구조가 어긋난다.

```tsx
<Section level="h2">
  <Heading level="h2" id="accessibility" title="접근성" />
  {/* 보장하는 것 */}
  <Subsection level="h3">
    <Heading level="h3" title="KRDS 원본에서 보완한 것" />
    {/* 결함과 보완 내용 */}
  </Subsection>
</Section>
```

결함 자체는 [`docs/project-notes/krds-source-audit.md`](project-notes/krds-source-audit.md)에 쌓고, 페이지에는 쓰는 사람이 알아야 할 만큼만 적는다.

---

## API 레퍼런스 탭

```tsx
<TabsContent value="api">
  <VueApiReference />
  <UnlessVueApi>
    <Section level="h2">
      <Heading level="h2" id="api" title="API 레퍼런스" />
      <Subsection level="h3">
        <Heading level="h3" title="Tab" />
        {/* props 표 */}
      </Subsection>
    </Section>
  </UnlessVueApi>
</TabsContent>
```

Vue props 표는 **쓰지 않는다.** `VueApiReference`가 `packages/vue`의 `.vue` 소스에서 만들어낸다(`scripts/build-vue-docs-meta.mjs`). 손으로 적으면 컴포넌트가 바뀔 때 조용히 어긋난다 — 이 저장소에서 이미 두 번 겪었다.

`UnlessVueApi` 안쪽은 React 기준 표다. Vue 컴포넌트가 있는 문서에서는 통째로 감춰진다.

---

## Vue 기준으로 쓴 문서

문서를 Vue 기준으로 새로 쓰면 그 안에 React 내용이 없다. 그러면 감쌀 것도, "Vue 예제 준비 중"이라고 안내할 것도 없다. 파일 맨 위에 표시를 단다.

```tsx
'use client';

// @framework vue
// 이 문서는 Vue 기준으로 썼다. React 내용이 없어 UnlessVueApi로 감쌀 것이 없다.
```

이 표시가 있으면 `UnlessVueApi`·`VueOverviewPending`을 **쓰지 않는다.** 검사가 양쪽을 다 본다 — 표시 없이 안 감싸도, 표시해 놓고 장치를 남겨도 실패한다.

대신 `VueOnlyNotice`를 h1 위에 둔다. React 주소로 이 문서에 닿은 사람에게 "React 버전이 아직 없습니다"를 알린다(Vue 주소에서는 아무것도 띄우지 않는다). 메뉴에서는 걸러지지만 주소나 검색으로는 닿는다.

### 미리보기는 없다

문서 사이트가 React라서 **Vue 컴포넌트는 `ComponentPreview`로 실행해 보여줄 수 없다.** 개요 절은 미리보기 대신 가장 짧은 코드 하나를 둔다. 억지로 React 컴포넌트를 미리보기에 넣지 않는다 — 마크업이 달라 거짓이 된다.

실제로 움직이는 화면은 Storybook에 있다(`packages/vue`에서 `pnpm storybook`).

---

## React 문서에 Vue 예제를 더할 때

React 기준으로 쓰인 문서에 Vue 예제를 쓰는 경우다. React 내용은 `react.hanui.io`가
그대로 쓰므로 **지우지 않는다.** 주소마다 다른 개요를 보여준다.

```
components/<슬러그>/
├── page.tsx         서버 컴포넌트. metadata만.
├── content.tsx      'use client'. React 개요 + 두 갈래 배선.
└── vue-content.tsx  'use client'. Vue 개요. `WhenVueApi` 안에서만 그려진다.
```

`content.tsx`의 개요 탭은 이렇게 갈린다.

```tsx
<TabsContent value="overview">
  <WhenVueApi>
    <SkipLinkVueContent />
  </WhenVueApi>
  <UnlessVueApi>{/* React 개요 */}</UnlessVueApi>
</TabsContent>
```

`WhenVueApi`는 `UnlessVueApi`의 반대쪽이고 **판단 기준이 같다**("이 문서에 Vue API가
있는가"). 기준이 다르면 Vue 버전이 없는 컴포넌트에서 둘 다 켜져 개요가 두 벌 쌓인다.

**왜 파일을 나누나** — 한 파일에 두면 `id="overview"`·`id="usage"`가 두 벌 생긴다.
화면에는 한쪽만 그려지니 DOM은 멀쩡하지만, 읽는 사람도 검사도 어느 쪽 절인지
구분할 수 없다.

`vue-content.tsx`의 절 순서와 내용은 위 「개요 탭」과 같다. 설치도 직접 넣는다 —
`VueOverviewPending`이 하던 일을 이 파일이 가져온 것이다.

**아직 Vue 예제를 안 쓴 문서**는 그대로 `<VueOverviewPending />`을 둔다. 한 페이지에
그것과 `WhenVueApi`가 같이 있으면 안 된다(안내와 본문이 겹친다). 검사가 잡는다.

---

## 한 페이지에 두 프레임워크를 섞지 않는다

주소가 프레임워크를 고른다(`vue.hanui.io` / `react.hanui.io`). 한 화면에 Vue와 React가 같이 있으면 어느 쪽을 쓰는지 헷갈린다.

- `VueApiReference` — Vue API를 그린다. Vue 컴포넌트가 없으면 아무것도 안 그린다.
- `UnlessVueApi` — Vue 컴포넌트가 **있을 때만** 감싼 내용을 감춘다. 없으면 React 문서라도 보여준다(감추면 빈 칸만 남는다).
- `VueOverviewPending` — 개요를 감춘 자리에 들어가는 안내.

셋은 짝으로만 뜻이 있다. 한쪽만 넣으면 표가 두 벌 쌓이거나 탭이 빈 칸이 되는데 **빌드는 통과한다.** `apps/docs/src/lib/vue-doc-wiring.test.mjs`가 CI에서 잡는다.

---

## 새 컴포넌트를 낼 때

컴포넌트와 페이지는 **세트로 나간다.** 컴포넌트만 만들고 메뉴를 풀면 방문자는 React 문서를 Vue 문서로 알고 읽는다.

1. `packages/vue/src/components/<Name>/` — 컴포넌트와 테스트
2. `node scripts/build-registry-vue.mjs && node scripts/build-vue-docs-meta.mjs` — 생성물 갱신
3. `apps/docs/src/app/components/<슬러그>/` — 이 문서의 구조대로 페이지
4. `apps/docs/src/lib/docs-navigation.mjs` — 해당 줄의 주석을 푼다
5. `apps/docs/src/app/components/page.tsx` — overview 목록에 추가

4번을 빠뜨리면 아무도 못 찾고, 4번만 하고 3번을 빠뜨리면 React 문서가 Vue 문서인 척한다. 둘 다 CI가 잡는다.

### 슬러그가 겹치는지 먼저 본다

새 페이지를 만들기 전에 `ls apps/docs/src/app/components/`로 같은 이름이 있는지 본다. 2026-11-30에 `checkbox`·`radio` 디렉터리를 새로 만드는 줄 알고 **기존 React 문서 1,518줄을 덮어썼다.** `git status`가 `??`가 아니라 `M`으로 나와서 알았다.

React에 비슷한 이름이 이미 있으면(`Tabs` ↔ `Tab`) 슬러그를 나눈다. KRDS 원본 이름을 따르는 쪽이 Vue다.
