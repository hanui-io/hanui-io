# @hanui/vue

## 0.6.1

### Patch Changes

**컴포넌트별 CSS 매핑에서 빠진 partial 둘을 채웠습니다.** 0.6.0에서
`@hanui/vue/styles/<컴포넌트>.css`를 골라 쓰면 아래가 깨졌습니다.
전체 묶음(`styles.css`)만 쓰는 경우에는 영향이 없습니다.

- **chip 변형** — `Checkbox`·`Radio`의 `chip`, `CheckArea`의 `chip-wrap`이
  밋밋하게 나왔습니다. 모양을 갖고 있는 `_form_chip.scss`가 빠져 있었습니다.
  `_form_check.scss`가 `.krds-form-chip`을 **참조**만 하고 정의는 다른 파일이
  하고 있어서, "언급"을 "정의"로 세던 검사가 놓쳤습니다.
- **Footer·Input·Modal 안의 버튼** — 세 컴포넌트 모두 안에 `krds-btn`을
  그리는데 `_button.scss`를 선언하지 않았습니다. 같은 이유입니다.

검사도 함께 고쳤습니다 — 이제 "들여쓰기 0에서 선택자가 그 클래스로 시작하는"
partial만 소유자로 봅니다. 두 결함 모두 새 `apps/vue-sandbox`가 같은 화면을
두 방식으로 띄워 계산된 스타일을 대조하다 찾았습니다(147개 요소 중 9개 불일치
→ 수정 후 0개).

## 0.6.0

### Minor Changes

**컴포넌트별 CSS를 따로 내놓습니다.** 버튼 하나만 써도 KRDS 전체 CSS를 받던
문제를 고쳤습니다.

- `@hanui/vue/styles/base.css` — 토큰·reset·아이콘. 항상 필요합니다.
- `@hanui/vue/styles/<컴포넌트>.css` — 컴포넌트별. 파일 이름은 문서 주소와 같습니다
  (`drop-menu.css`, `in-page-navigation.css` …). 각 파일은 자기완결적이라
  안에 다른 KRDS 컴포넌트를 그리는 것(FileUpload의 버튼 등)은 이미 들어 있습니다.
- `@hanui/vue/styles.css` — **그대로 둡니다.** 기존 사용법은 바뀌지 않습니다.

실측 — 11개 컴포넌트를 쓰는 페이지에서 전체 묶음 gzip 99.5 kB → 쪼갠 쪽
gzip 54.7 kB. 두 방식의 화면이 같은지는 계산된 스타일 17개 속성 × 62개 요소를
대조해 확인했습니다(PC 1280px·모바일 390px·고대비 모두 차이 0건).

**CSS 소스맵을 함께 싣습니다.** 전에는 `vue.css` 하나뿐이고 압축된 한 줄이라
개발자 도구에서 어느 KRDS 파일의 규칙인지 알 수 없었습니다. 이제 `.css.map`이
`_button.scss`의 줄을 가리킵니다(원본 내용 포함).

Vite로 개발할 때 쓰려면 **한 줄을 켜야 합니다.** 기본값이 꺼짐이라
그대로 두면 소스맵이 떨어져 나갑니다.

```ts
// vite.config.ts
export default defineConfig({
  css: { devSourcemap: true },
});
```

프로덕션 빌드(`vite build`)는 해당되지 않습니다 — Vite가 번들한 CSS의 소스맵을
내보내지 않아 규칙이 전부 `index-<해시>.css:1`로 보입니다(`build.sourcemap`을
켜도 같습니다. 6.4 기준 확인). 개발 서버와, CSS를 `<link>`로 직접 부르는
경우에 쓰입니다.

### Patch Changes

- KRDS가 `component/_form_check.scss` 안에 둔 **전역 요소 규칙**
  (`label { display: inline-flex }`, 네이티브 라디오·체크박스 숨김)을 기반 CSS로
  옮겨 담았습니다. 전체 묶음은 39개 partial을 다 실어서 이 규칙이 항상
  적용됐지만, 쪼개면 체크박스를 안 쓰는 페이지에서 사라져 FormField의 레이블
  배치가 달라졌습니다.
- 선택 상자 안내 문구 색 보정 규칙의 명시도를 한 단계 올렸습니다. KRDS가 같은
  변수를 같은 명시도로 둬서 **불러오는 순서가 승패를 가르던** 규칙입니다.

# @hanui/vue 변경 기록

## 0.4.1

### Patch Changes

- CardList: 카드마다 `key`를 직접 줄 수 있게 했다.

  같은 글이 목록에 두 번 나오는 경우(게시판 상단고정 글은 맨 위와 원래 자리에 모두 보인다)
  `href`가 겹쳐 Vue 키가 중복됐다. `key`가 없으면 그대로 `href`를 쓴다.

## 0.4.0 - 2026-11-13

### 추가

- CardList 추가 — KRDS 구조화 목록(`ul.krds-structured-list`) 기반 카드 목록.

  갤러리형 게시판 목록에 쓴다. 카드 하나에 링크 하나만 두고 그 링크의 이름은 제목이므로,
  썸네일은 장식(`alt=""`)으로 둔다. 3열→2열→1열 접힘과 간격·모서리는 KRDS CSS가 맡는다.

  KRDS v1.1.0 구조화 목록에는 이미지 영역이 없어(`img`·`object-fit`·`aspect-ratio` 규칙이
  한 줄도 없다) 썸네일 자리를 `hanui-card-thumb`으로 더했다. 이 규칙은 KRDS 원본 결함을
  덮어쓰는 `_hanui-fixes.scss`가 아니라 새로 만든 `_hanui-additions.scss`에 들어간다 —
  저쪽은 원본이 고쳐지면 지우는 것이 목표이고, 이쪽은 KRDS에 없는 것이라 계속 남는다.

## 0.3.1 - 2026-10-16

### 수정

- `Table`: `scroll`·`mobScroll`을 주지 않아도 표가 실제로 가로로 넘치면(KRDS 모바일 최소 너비 등) 키보드로 초점을 받아 방향키로 스크롤할 수 있게 `role="region"`·`tabindex="0"`·caption 이름을 붙인다(WCAG 2.1.1). 표 래퍼를 `position: relative`로 두어 표 안의 화면낭독기 전용 글자가 페이지 가로 넘침을 만들지 않게 했다

## 0.3.0 - 2026-10-15

### 추가

- `InPageNavigation`: KRDS "이 페이지의 구성"(콘텐츠 내 탐색) 컴포넌트

### 수정

- `Select`: 서버 렌더링 때 선택된 `option`에 `selected`를 출력 — JS 실행 전에도 올바른 선택이 보인다
- `FormField`: 필수 항목 레이블 뒤에 "(필수)"를 보이게 표시(`aria-hidden`, 화면낭독은 `aria-required`), KRDS 보완 스타일
- `Header`: 이미지 로고를 KRDS 고정 너비 대신 이미지 비율대로 표시. 최대 너비 PC 32rem·모바일 18rem(CSS 변수로 변경 가능), 넘치면 비율을 유지해 줄인다

## 0.2.0 - 2026-10-01

- 패키지 이름을 `@hanui/vue`로 변경(이전 `@hanui/vue-components`는 지원 중단)
