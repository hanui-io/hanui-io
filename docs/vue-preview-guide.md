# Vue 미리보기 붙이기 — 작업 순서와 점검표

> 이 문서는 **절차**다. 문서 페이지의 구조 규격은 [component-doc-page.md](component-doc-page.md)에, 미리보기 앱의 구조는 [apps/vue-preview/README.md](../apps/vue-preview/README.md)에 있다.

Vue 문서에 실제 `@hanui/vue` 컴포넌트를 싣는 일이다. 2026-12-01에 `tab` 하나로 시범을 만들면서 정리했다. **그 한 컴포넌트에서 KRDS 결함 셋이 나왔다** — 테스트 426개가 통과하고 API 표가 소스에서 생성되는 상태였는데도 그랬다. 미리보기를 붙이는 일은 겸사겸사가 아니라 **점검 그 자체**다.

---

## 1. 예제 파일을 만든다

```
apps/vue-preview/src/examples/<슬러그>.vue          개요용
apps/vue-preview/src/examples/<슬러그>-<변형>.vue   예제 절마다
```

슬러그는 문서 주소와 같게 둔다(`/components/tab` → `tab`). 변형은 예제 절 이름을 따른다(`tab-shape`, `tab-disabled`, `tab-scroll`).

**필요한 CSS만 싣는다.**

```ts
import '@hanui/vue/styles/base.css'; // 토큰·reset·전역 규칙. 늘 필요하다
import '@hanui/vue/styles/<슬러그>.css'; // 이 컴포넌트 것만
```

전체 묶음(`styles.css`)을 쓰면 미리보기 하나에 1MB를 받는다. 예제가 여럿이면 Vite가 공통 CSS를 공유 청크로 뽑으므로 브라우저는 한 번만 받는다(실측: 예제 4개 → 공유 263 kB + 예제별 JS 0.9~1.6 kB).

바깥 여백은 `.preview-root { padding: 24px }`로 준다. KRDS가 `body`를 직접 그리므로 body에 주면 덮인다.

## 2. 문서에 넣는다

```tsx
import { VuePreview } from '@/components/content';

<VuePreview slug="tab" title="Tab 컴포넌트 미리보기" />
<div className="mt-4">
  <CodeBlock language="vue" code={`…`} />
</div>
```

- **개요 절과 예제 절 모두** 코드 블록 위에 붙인다.
- 좁은 화면을 보여줄 때는 `width={360}`. iframe이라 그 안에서 미디어 쿼리와 레이아웃이 실제로 다시 계산된다. React로 끼워 넣었다면 바깥 뷰포트에 묶여 못 하는 일이다.
- `ComponentPreview`는 **쓰지 않는다.** 그건 `@hanui/react`를 그려서 화면과 코드가 서로 다른 것을 가리킨다.
- 미리보기와 코드 사이는 `mt-4` 한 칸.

빌드를 같이 돌려야 한다. `pnpm dev`로 docs만 띄우면 미리보기가 갱신되지 않는다.

```bash
pnpm -C apps/vue-preview dev    # vite build --watch
```

---

## 3. 점검표 — 컴포넌트마다 이 넷을 본다

`tab`에서 나온 결함을 일반화한 것이다. **하나라도 걸리면 그 자리에서 고치지 말고 먼저 적는다** — 고치면 배포 버전이 걸리고, 그건 따로 결정할 일이다.

### ① KRDS 원본이 쓰는 클래스 조합과 기본값이 같은가

```bash
grep -o 'class="[^"]*"' reference/krds-uiux/html/code/<컴포넌트>.html | sort -u
```

원본 HTML이 **한 조합만** 쓰는데 컴포넌트 기본값이 다른 조합이면 결함이다. `tab`이 그랬다 — 원본은 `tab line full`뿐인데 기본값은 `tab line`이었고, 그래서 회색 기준선이 없었다.

### ② 좁은 폭에서 컨테이너를 넘치지 않는가

`width={360}`으로 띄우고 `body.scrollWidth > body.clientWidth`를 본다. 넘치면 **WCAG 1.4.10 Reflow 위반**이다(320px 폭에서 가로 스크롤을 요구하면 안 된다).

`tab`은 `.krds-tab-area`의 `align-items: flex-start` 때문에 탭 띠가 폭 제약 없이 525px로 커져 358px 틀을 넘겼다. 보정은 `_hanui-fixes.scss`에 넣는다 — 컴포넌트에 넣지 않는다. 그 파일의 규칙을 따른다(KRDS 버전과 근거를 적고, 값은 KRDS 토큰만).

### ③ prop이 붙이는 클래스에 실제 CSS가 있는가

```bash
grep -l "<클래스>" packages/vue/dist/styles/*.css packages/vue/dist/vue.css
```

0건이면 그 prop은 아무것도 하지 않는다. `tab`의 `layer`가 그랬다 — 원래 KRDS 자바스크립트가 탭을 찾던 선택자였고, 우리가 그 의존을 없애면서 죽은 클래스가 됐다. 지우지는 말고 **문서에 "화면은 달라지지 않는다"고 적는다.**

### ④ 문서 코드가 실제 API와 맞는가

`vue-api.json`(소스에서 생성)과 문서의 `vueCode`를 대조한다. `button` 문서는 `vueCode`가 `reactCode` 복사본이라 **실행되지 않는 코드**였다(`variant="ghost"`, `size="xs"`, `loading` — Vue에 없는 것들).

---

## 4. 재는 법 — 대기를 꼭 넣는다

MCP 브라우저가 잡혀 있으면 별도 프로필의 헤드리스 Chrome에 CDP를 붙여 잰다.

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --no-first-run \
  --window-size=1280,900 --user-data-dir=<임시경로> --remote-debugging-port=9333
```

**읽기 전에 기다린다.** 같은 함정을 두 번 밟았다.

- Vue의 DOM 갱신은 비동기다. 키를 보내고 바로 읽으면 "아무 일도 안 일어난 것"처럼 보인다.
- 클래스를 더하고 바로 `getComputedStyle`을 읽으면 **규칙이 안 먹은 값**이 나온다. 300ms 기다리면 정상이다.

높이는 `documentElement.scrollHeight`로 재지 않는다 — viewport보다 작아지지 않아서 iframe이 이미 가진 높이를 되돌려준다.

---

## 5. 기본값을 바꿀 때

`tab`의 `full`을 뒤집으며 겪은 순서다. 넷 다 한다.

1. **생략한 곳을 찾는다.** 명시한 곳은 안 깨지므로 grep이 안 잡는다. `full`을 뒤집었을 때 `:full` 없이 쓰던 예제 둘이 조용히 망가졌다.
2. **테스트를 추가한다.** 기본값을 뒤집었는데 426개가 **그대로 통과**했다. 기존 테스트가 값을 명시로 넘기고 있었다. "아무 것도 안 주면 ○○이다"를 검사로 묶는다.
3. **`vue-api.json`을 다시 만든다.** `node scripts/build-vue-docs-meta.mjs` — 표의 기본값이 바뀐다.
4. **changeset을 쌓는다.** 버전은 올리지 않는다. 화면이 바뀌는 변경은 모아서 한 번에 낸다 — 쪼개 내면 쓰는 쪽이 "화면이 또 바뀌었네"를 여러 번 겪는다.

---

## 6. 끝내기 전에

```bash
pnpm -C packages/vue vitest run                      # 컴포넌트 테스트
node --test apps/docs/src/lib/vue-doc-wiring.test.mjs # 문서 배선
pnpm -C apps/docs lint
```

그리고 [docs/worklog/](worklog/README.md) 이번 달 파일에 적는다. 증상·재현 조건, 버린 방법과 이유, 실제로 돌린 수치가 핵심이다.
