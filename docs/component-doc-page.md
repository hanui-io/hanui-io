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

단, **사이드바 목록(`docs-navigation.mjs`)에 없는 페이지**는 계산할 이웃이 없어 넘긴 값을 그대로 쓴다. 메뉴에서 빠진 React 전용 문서 38개가 거기 해당한다(2026-12-03 확인). 목록에 있는 문서에 적어둔 `prev`·`next`는 **런타임이 무시하는 죽은 값**이다 — 23개가 그 상태인데, 지우는 것보다 위험한 것은 다음 사람이 그걸 보고 **동작한다고 믿는** 것이다. 새로 쓸 때는 넣지 않는다.

### `<Tabs>` 밖에 두는 것은 h1뿐이다

페이지 전체가 두 탭 안에 들어간다. 위에 남는 것은 `Heading level="h1"` 하나다.

**탭을 빠뜨려도 화면은 멀쩡해 보인다.** `VueApiReference`가 개요 맨 아래에 그냥 이어 붙어, 표는 보이는데 "API 레퍼런스" 탭이 없어 **찾아 들어갈 길이 사라진다.** 2026-12-03에 `main-menu`·`header` 두 곳이 실제로 그 상태였고, 빌드·타입·린트·검사가 전부 통과하고 있었다. 지금은 `API 레퍼런스 탭` 검사가 잡는다.

h1과 탭 사이에 안내 상자(`Alert`)를 두고 싶으면 **그 내용이 어느 프레임워크 것인지 먼저 본다.** React 컴포넌트 이름이나 React 설치법을 가리킨다면 `UnlessVueApi`로 감싼다 — 감싸지 않으면 Vue 주소에서도 React 안내가 뜬다. `main-menu`의 "빠른 시작"이 그랬다.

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

**탭 이름과 글자가 같은 제목은 모두 `sr-only`로 둔다** — 개요 탭의 "개요", API 탭의 "API 레퍼런스"가 그것이다. 바로 위 탭에 같은 글자가 있어 화면에서는 군더더기다. **그렇다고 지우지는 않는다** — 탭 이름은 `tab` 역할이지 제목이 아니라, h2를 없애면 그 탭의 표들이 **제목 없는 영역**에 뜨고 화면낭독기의 제목 목록에서 사라진다. 2026-12-03에 개요만 그렇게 되어 있고 API 탭 48개는 빠져 있었다.

개요 자리에 **다른 제목**을 쓴 문서(`header`·`main-menu`의 "컴포넌트 목록")는 걹치지 않으므로 **보여야 한다.** 검사도 id가 아니라 글자로 판단한다.

탭이 없는 문서(`sidebar`·`visually-hidden`)는 그 h2가 유일한 제목이라 보이는 것이 맞다.

### 미리보기는 그 문서의 프레임워크 것을 쓴다

| 문서  | 쓰는 것                               | 그리는 것                      |
| ----- | ------------------------------------- | ------------------------------ |
| React | `<ComponentPreview>`                  | `@hanui/react` 컴포넌트        |
| Vue   | `<VuePreview slug="tab" title="…" />` | `@hanui/vue` 컴포넌트 (iframe) |

**Vue 문서에 `ComponentPreview`를 쓰지 않는다.** 그건 React 컴포넌트를 그려서, 화면과 아래 코드가 서로 다른 것을 가리킨다. 예를 들어 React Button에는 `ghost`·`outline`이 있고 Vue Button에는 없다 — `text`·`link`다.

`VuePreview`는 `apps/vue-preview/src/examples/<슬러그>.vue`를 iframe으로 싣는다. 예제 파일이 없으면 미리보기 자리에 그 사실이 적힌다. **작업 순서와 컴포넌트마다 볼 점검표는 [vue-preview-guide.md](vue-preview-guide.md)에 있다** — 미리보기를 붙이는 일은 겸사겸사가 아니라 KRDS 대조 점검 그 자체다. iframe인 이유와 앱 구조는 [apps/vue-preview/README.md](../apps/vue-preview/README.md).

**다크 모드는 문서 테마 토글을 따르지 않는다.** KRDS는 `prefers-color-scheme`으로 그리므로 미리보기는 운영체제 설정을 따른다.

#### 틀 치수 — 기본값으로 안 되면 셋 중 하나

`title`은 **언제나 넣는다.** iframe은 이름이 없으면 스크린리더가 지나칠 수 없다.

| prop        | 하는 일                      | 쓰는 때                                                              |
| ----------- | ---------------------------- | -------------------------------------------------------------------- |
| `minHeight` | 높이를 알려오기 전까지 쓸 값 | 내용이 `vh`에 기대 높이가 0이 되는 컴포넌트 (MainMenu: `620`)        |
| `width`     | 틀을 **좁힌다**              | 모바일 분기(`max-width: 767px`)를 실제로 보여줄 때                   |
| `scroll`    | 틀을 **넓히고 가로 스크롤**  | PC 전용이라 좁은 폭에서 `display: none`이 되는 것 (MainMenu: `1280`) |

**문서 본문 칸은 1512px 화면에서 896px이다**(2026-12-03 실측). KRDS가 PC 주메뉴를 `max-width: 1023px`에서 감추므로 그냥 실으면 **빈 칸이 나온다.** `transform: scale`로 줄이지 않는다 — 글자 크기와 터치 영역이 실제와 달라져, 그 둘을 보려고 싣는 미리보기가 거짓이 된다.

**`scroll`은 중요한 것이 왼쪽에 있을 때만 쓴다.** 틀을 넓히면 보이는 영역은 그대로 896px이고 나머지는 오른쪽으로 밀려난다. Header는 통합검색·로그인이 **오른쪽 끝에 붙어** 있어, 1280px로 넓혔더니 로고만 보였다(2026-12-07). 주메뉴처럼 **넓혀야만 나타나는 것**이 있을 때만 쓰고, 그렇지 않으면 좀은 화면의 모습을 그대로 보여주고 **그것이 고칠 것이 아니라는 것을 한 줄 적는다.**

**바깥 틀이 있어야 CSS가 걸리는 컴포넌트가 있다.** `InPageNavigation`은 안쪽 `.krds-in-page-navigation-area`만 그리고, KRDS 규칙은 전부 바깥 `.krds-in-page-navigation-type` 아래에 있다. 감싸지 않으면 **꿈임 없는 맨 목록**이 나온다 — 빌드도 타입도 통과한다. 그런 컴포넌트는 **사용법 절 맨 앞에 경고 상자로** 올린다. 컴포넌트 JSDoc에 적혀 있어도 예제를 쓸 때 읽지 않았다(2026-12-07).

**KRDS 클래스 이름을 지어내지 않는다.** 아이콘은 `base.css`에서 `.ico-`로 찾으면 쓸 수 있는 것이 다 나온다. 검색은 `ico-sch`이지 `ico-search`가 아니고, 머리글 버튼은 `btn-navi sch`이지 `btn-navi btn-search`가 아니다. 없는 이름을 적으면 **까만 네모**가 나오고 에러는 없다.

**여러 미리보기를 한 페이지에 모아 `fullPage`로 찍지 않는다.** 15개를 격자로 띄우고 전체 스크린샷을 찍었더니 **절반이 빈 칸로 나왔다** — 하나씩 열면 전부 멀정했다. 뷰포트를 높게 잡고 일반 스크린샷을 찍는다. 그리고 **치수는 그림을 읽지 말고 브라우저에서 재서** 확인한다 — 축소된 스크린샷을 보고 없는 결함을 적을 뻔했다(양쪽 모두 2026-12-07).

`scroll`을 쓰면 **왜 가로로 스크롤되는지 미리보기 아래에 한 줄 적는다.** 적지 않으면 방문자는 그것을 깨진 것으로 본다.

**예제가 실제와 다르게 보이도록 손댔다면 그것도 적는다.** `selected: true`를 준 예제는 메뉴를 닫아도 밑줄이 남는데, 모르면 고장으로 읽힌다(2026-12-03에 실제로 그렇게 보고됐다). 미리보기 전용 CSS 보정을 넣었다면 그 `.vue` 파일 주석에 **왜 넣었는지와 쓰는 쪽은 안 해도 되는 이유**를 적는다.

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

**이 탭에 컴포넌트 한 줄 설명을 넣지 않는다.** 전에는 생성기가 `.vue` 소스의 JSDoc 첫 줄을 그대로 떠서 제목 아래에 찍었다. 마크다운을 거치지 않아 백틱이 글자로 나왔고(27개 중 26개), 내용도 "Badge — KRDS `span.krds-badge` 래퍼"처럼 **소스를 읽는 사람의 말**이었다. 컴포넌트 이름은 바로 위 제목에 이미 있고 "무엇인가"는 개요 탭이 맡는다. 2026-12-03에 렌더·타입·생성기에서 함께 걷어냈다 — props·emits·slots의 설명은 표의 "설명" 칸이라 그대로다.

`UnlessVueApi` 안쪽은 React 기준 표다. Vue 컴포넌트가 있는 문서에서는 통째로 감춰진다.

### 예제 파일을 추가하거나 지우면 감시 빌드를 다시 띄운다

`pnpm --filter vue-preview dev`는 `vite build --watch`다. `src/main.ts`가
`import.meta.glob`으로 예제를 모으는데 **그 펼침이 시작할 때 한 번만** 일어난다.
그래서 —

- **새 예제를 넣으면** 빌드에 안 들어간다. 문서에서 "미리보기 예제가 없습니다"가
  나온다. 캐시처럼 보이지만 아니다.
- **예제를 지우면** 감시 빌드가 `ENOENT`로 멈추는데, **멈추기 전에 outDir을 비운다.**
  문서 사이트의 미리보기가 **전부** 404가 된다.

둘 다 2026-12-08에 겪었고, 두 번 다 내가 방금 고친 CSS 탓인 줄 알고 한참 헤맸다.
파일 **내용만** 고칠 때는 감시 빌드를 그대로 둬도 된다.

### 예제에 `padding`을 적지 않는다

미리보기 틀의 여백은 `apps/vue-preview/src/preview.css`가 한 곳에서 정한다
(`.preview-root { padding: 24px }`). 예제마다 적던 때는 **58개 중 25개만**
적혀 있어서 나머지는 왼쪽 위 모서리에 붙어 나왔다(2026-12-08).

예외는 둘이다.

- **사이트 머리·바닥처럼 화면 폭을 꽉 채워야 하는 것** — 바깥 요소에
  `class="preview-root bleed"`를 준다. 좌우 여백이 0이 되고 위만 띄운다.
  좌우에 여백을 두면 **실제로는 없는 여백**을 보여주게 된다.
- **아래를 더 비워야 하는 것**(열리는 메뉴 등) — `padding-bottom`만 적는다.
  `padding` 넷값으로 적으면 좌우·위 값을 여기와 맞춰 적어야 해서 어긋난다.

### 예제에 팔레트 토큰(`--krds-color-light-*`)을 쓰지 않는다

고대비 모드에서 **바뀌지 않는다.** `data-krds-mode=high-contrast`가 바꾸는 것은
`--krds-light-color-*` / `--krds-high-contrast-color-*` 쪽이고, 둘 중 무엇을 쓸지는
컴포넌트마다 규칙이 따로 적혀 있다. 팔레트 토큰(`--krds-color-light-gray-70` 같은
것)은 어느 모드에서나 같은 값이다.

예제의 자잘한 글자는 **색을 주지 말고 body에서 물려받는다** — `base.css`가
`html, body`의 글자색을 모드별로 바꾼다.

### 표에서 칩은 **값에만** 쓴다

이름·타입·기본값을 전부 같은 `<Code>` 칩으로 그렸더니 **세 칸이 구별되지 않았다**(2026-12-07 지적). 셋은 성격이 다르다 — 이름은 내가 타이핑할 식별자(행의 열쇠), 타입은 허용되는 값의 목록, 기본값은 그중 실제로 적용되는 값 하나다.

- **이름**(props·이벤트·슬롯): 칩 없이 굵은 진한 글씨. 세로로 훑을 때 이름 칸만 또렷하게 떠오른다.
- **타입**: 회색 칩. 멤버가 여럿이라 잉크가 제일 많은데, 파랗게 두면 표에서 제일 먼저 눈에 들어온다 — 정작 급한 정보가 아니다.
- **기본값**: 파란 칩. 한 행에서 **유일한 색**이라 "안 넘기면 뭐가 되나"가 바로 떠오른다.

**`<Code>`에 className으로 색을 덮지 않는다.** 이 저장소의 `cn`은 tailwind-merge가 아니라 clsx라(`packages/react/src/lib/utils.ts`), `bg-krds-primary-5`가 지워지지 않고 **두 배경 클래스가 같이 남는다.** 어느 쪽이 이기는지는 CSS 순서가 정하므로 기댈 수 없다. 다른 색이 필요하면 그 자리에 쓸 작은 컴포넌트를 따로 만든다(`VueApiReference.tsx`의 `NameCell`·`ValueChip`).

필수 표시는 **별표만으로 끝내지 않는다.** 별표는 색과 글리프뿐이라 그것만으로는 뜻이 전해지지 않는다(WCAG 1.4.1). 화면낭독기에는 `aria-hidden`으로 별표를 가리고 `sr-only` "필수"를 읽히고, 보는 사람에게는 표 위에 "`*` 표시는 반드시 넘겨야 하는 값입니다" 한 줄을 둔다 — 필수인 prop이 하나도 없으면 그 줄도 그리지 않는다.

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

### 한 페이지를 채우는 순서

1. **`vue-api.json`에서 그 컴포넌트의 props·emits·slots를 먼저 읽는다.** 기억으로 쓰지
   않는다 — `FormField`의 prop을 `for-id`로 적었다가 실제가 `id`인 것을 빌드 직전에
   잡은 적이 있다(2026-12-03).
2. **`apps/vue-preview/src/examples/<슬러그>.vue`를 만들고 브라우저로 본다.** 빌드·타입·
   린트가 전부 초록인데 미리보기가 빈 칸이거나, 열려도 높이가 0이거나, 까맣게
   덮이는 일이 모두 같은 날 한 컴포넌트에서 났다. **픽셀을 보지 않으면 모른다.**
3. **`vue-content.tsx`를 쓴다.** 절 순서는 위 「개요 탭」과 같다.
4. **`content.tsx`를 배선한다.** `VueOverviewPending`을 `WhenVueApi` + `<…VueContent />`로
   바꾼다. 둘을 같이 두지 않는다.
5. **접근성 절은 추측하지 않는다.** `krds-source-audit.md`에 이미 쌓인 결함을 인용하고,
   새로 재는 것은 **브라우저에서 실제로 조작해 본 것만** 적는다. "팝업이 열린 채로
   시작한다"고 썼다가 브라우저가 `false`를 보여줘 고친 적이 있다.
6. **`pnpm --filter @hanui/vue build && pnpm -C apps/vue-preview build`.** 미리보기는
   빌드된 패키지를 쓴다. 빠뜨리면 **옛 그림이 그대로 남고 검사는 파일 존재만 본다.**

### 작업량은 props 수로 가늠하지 않는다

2026-12-03에 23개를 props 수로 줄 세웠더니 `main-menu`(props 2)가 "작은 것"에 들어갔다.
실제로는 400줄에 중첩 타입 4개와 키보드 조작 전체를 갖고 있어 그 묶음에서 가장 큰
일이었다. **소스 줄 수와 타입 깊이**로 나눈다.

---

## 한 페이지에 두 프레임워크를 섞지 않는다

주소가 프레임워크를 고른다(`vue.hanui.io` / `react.hanui.io`). 한 화면에 Vue와 React가 같이 있으면 어느 쪽을 쓰는지 헷갈린다.

- `VueApiReference` — Vue API를 그린다. Vue 컴포넌트가 없으면 아무것도 안 그린다.
- `UnlessVueApi` — Vue 컴포넌트가 **있을 때만** 감싼 내용을 감춘다. 없으면 React 문서라도 보여준다(감추면 빈 칸만 남는다).
- `VueOverviewPending` — 개요를 감춘 자리에 들어가는 안내.

셋은 짝으로만 뜻이 있다. 한쪽만 넣으면 표가 두 벌 쌓이거나 탭이 빈 칸이 되는데 **빌드는 통과한다.** `apps/docs/src/lib/vue-doc-wiring.test.mjs`가 CI에서 잡는다.

---

## 검사가 보는 것

`apps/docs/src/lib/vue-doc-wiring.test.mjs`가 CI에서 본다. **규칙을 바꿨으면 검사도 같이 바꾼다.**

| 규칙                                                | 검사                                |
| --------------------------------------------------- | ----------------------------------- |
| `VueApiReference`를 쓰면 탭도 있다                  | `API 레퍼런스 탭`                   |
| API 탭 이름이 문서마다 같다                         | `API 레퍼런스 탭`                   |
| `VueApiReference`와 `UnlessVueApi`는 짝이다         | `Vue API 배선`                      |
| 개요 자리가 비어 있지 않다 (안내든 본문이든)        | `Vue 개요 배선`                     |
| `VueOverviewPending`과 `WhenVueApi`가 겹치지 않는다 | `Vue 개요 배선`                     |
| `WhenVueApi`를 쓰면 `vue-content.tsx`가 옆에 있다   | `Vue 개요 배선`                     |
| `<VuePreview slug>`가 가리키는 예제 파일이 있다     | `Vue 미리보기 예제`                 |
| 모든 미리보기에 `title`이 있다                      | `Vue 미리보기 예제`                 |
| 탭 이름과 글자가 같은 제목은 `sr-only`다            | `탭 이름과 겹치는 제목`             |
| 메뉴에 보이는 것은 Vue 컴포넌트가 있다              | `컴포넌트와 페이지는 세트로 나간다` |

각 묶음에는 **"대상 문서를 읽었다"** 검사가 하나씩 붙어 있다. 경로가 바뀌어 목록이 비면 그 묶음 전체가 조용히 통과해버리기 때문이다 — `component-links.test.mjs`에서 실제로 겪었다.

**새 검사를 넣으면 일부러 깨뜨려 잡히는 것을 확인한다.** 2026-12-03에 통과하던 검사 하나가 `closeMenu()` 직후 속성을 **동기로** 읽고 있어서 아무것도 지키지 않고 있었다. Vue는 다음 렌더에 DOM을 바꾼다 — `await flushPromises()` 없이 단언하면 늘 통과한다.

### 검사가 못 보는 것

규격 중 **절 순서·절 제목·글의 내용**은 기계가 보지 않는다. 새 페이지를 낼 때 눈으로 확인한다.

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
