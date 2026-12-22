# @hanui/vue

## 0.8.0

### Minor Changes

- 8cedd5b: Tab: KRDS `.fill` 모양을 넣고 `line` prop을 `variant`로 바꾼다

  KRDS가 정의한 탭 모양은 `.line`과 `.fill` 둘인데 `.line`만 냈다. `:line="false"`를
  주면 `.tab.full`만 남는데, KRDS는 **선택된 탭을 구별하는 `.active` 규칙을 `.line`과
  `.fill` 안에만** 둔다 — 고른 탭이 나머지와 똑같이 보였다(WCAG 1.4.1·2.4.7).

  `variant?: 'line' | 'fill'`(기본 `'line'`)을 받는다. `line`은 받아만 주고 화면에
  영향을 주지 않으며, 주면 개발 중 경고가 뜬다. `line: false`는 애초에 쓸 수 있는
  상태가 아니었으므로 보존할 동작이 없다.

  **기본값으로 쓰던 코드는 그대로 동작한다** — `variant` 기본값이 `'line'`이다.

### Patch Changes

- f0a46f2: Textarea: 글자수 표시를 네이티브 `maxlength`와 같은 단위(UTF-16)로 센다

  표시는 코드포인트(`Array.from(value).length`)로, 한도는 브라우저가 UTF-16 코드
  단위로 세고 있어서 둘이 어긋났다. 한도가 200이면 `'이모지도 한 자로 셉니다 🇰🇷'`가
  **16으로 보이는데 실제로는 182칸만 남아** 있었고, 이모지를 충분히 넣으면 여유가
  있다고 적혀 있는데 더 타이핑되지 않았다. 한글·영문만 쓰면 두 기준이 같아 드러나지
  않던 결함이다.

  표시를 `value.length`로 바꿔 한도와 정확히 일치시켰다. **한글·영문·숫자만 쓰는
  입력칸은 숫자가 달라지지 않는다.** 이모지가 들어가면 2칸 이상으로 세어지는데,
  이것이 브라우저가 실제로 쓰는 수다.

## 0.7.1

### Patch Changes

- f9cb308: 접근성 재리뷰 4건을 고쳤다. 두 건은 **앞선 수정이 만든 결함**이다.
  - **`fieldset[disabled]` 안의 버튼이 초점 덫 후보로 남았다.** 선택자의
    `:not([disabled])`는 버튼 자신의 속성만 본다. 조상 때문에 비활성인 컨트롤은
    `focus()`가 실패해, 그 버튼이 첫 후보면 초점이 멈췄다(WCAG 2.1.1·2.4.3).
    `:disabled` 의사 클래스로 검사한다 — 이쪽은 조상의 비활성까지 반영한다.
  - **조상이 `visibility: hidden`이면 자식이 `visible`이어도 후보에서 빠졌다.**
    `visibility`는 상속되지만 **자식이 되돌릴 수 있다.** 조상을 훑지 않고 대상
    요소의 계산값만 본다 — 계산값에 상속 결과가 이미 들어 있다(WCAG 2.4.3).
    `display`는 상속되지 않으므로 조상 검사를 그대로 둔다.
  - **FileUpload에서 추가와 동시에 시작한 업로드가 안 들렸다.** 쓰는 쪽이
    `@add`에서 곧바로 `uploading`으로 바꾸면 추가와 시작이 같은 갱신 주기에
    들어오는데, 새 id라고 건너뛰어 진행이 아무 데도 안 남았다(WCAG 4.1.3).
    업로드 시작만은 새 항목에도 알린다. 형식·용량 오류는 전처럼 추가 알림으로만
    읽어 중복 낭독을 피한다.
  - **SSR 첫 HTML에서 자식 id를 준 컨트롤에 이름이 없었다.** FormField가
    `<label>`을 슬롯보다 먼저 그려 `for`가 아직 자동 id였다(WCAG 1.3.1·4.1.2).
    레이블에 안정된 id를 주고, **컨트롤이 자기 id를 가진 경우에만**
    `aria-labelledby`로 가리키게 해서 처음부터 이름이 서게 했다. 레이블 클릭은
    전처럼 물을 준 뒤 `for`가 맞춰질 때 동작한다. `id`를 FormField에 주면
    `for`·`id`도 서버 HTML에서 바로 맞는다.

- f9cb308: 접근성 리뷰에서 나온 높음 3건을 고쳤다.
  - **Modal·MobileMenu의 초점 덫이 숨겨진 요소를 골랐다.** KRDS `common.focusTrap`은
    선택자만 보고 표시 여부를 보지 않아, 슬롯에 `display:none`인 버튼이 있으면
    그것이 첫 후보가 되고 `focus()`가 조용히 무시돼 **초점이 `body`에 남았다**.
    Tab 경계도 같은 목록을 써서 마지막에서 Tab을 눌러도 처음으로 못 돌아왔다
    (WCAG 2.1.1·2.4.3). 표시 여부·`tabindex`·`input[type=hidden]`을 함께 보는
    공용 `getFocusables`로 바꿨다.
  - **스크롤로 감춘 Header가 Tab 초점을 받았다.** `transform: translateY(-100%)`는
    헤더를 화면 밖으로 밀 뿐 Tab 순서에서 빼지 않아, 보이지 않는 로고 링크에
    초점이 갔다(WCAG 2.4.7). `:focus-within`일 때 제자리로 되돌린다.
  - **자식 컨트롤에 id를 주면 FormField 레이블 연결이 끊겼다.**
    `<FormField label="이메일"><Input id="email" /></FormField>`에서 `label[for]`는
    자동 id를, `input.id`는 `email`을 가리켜 `input.labels.length`가 0이었다
    (WCAG 1.3.1·4.1.2). 컨트롤이 자기 id를 FormField에 알리게 했다.
    도움말·오류 id는 FormField의 id에 그대로 둬 `aria-describedby`는 안 바뀐다.

- f9cb308: 접근성 리뷰의 나머지 5건을 고쳤다.
  - **Input·Select·Textarea에 준 `aria-invalid`가 지워졌다.** 템플릿에서 이 바인딩이
    `v-bind="attrs"`보다 뒤에 와, FormField에 오류가 없으면 `undefined`가 쓰는 쪽
    값을 덮어썼다(WCAG 4.1.2). 이제 둘을 합친다 — FormField의 오류가 우선이고,
    없으면 쓰는 쪽 값(`"false"` 포함)을 그대로 둔다. `.is-error` 클래스는 전과
    같이 FormField의 상태만 따른다.
  - **FileUpload의 서버 상태 변경이 화면낭독기에 안 들렸다.** 앱이 항목을
    `uploading → done/error`로 바꿔도 상시 라이브 영역에는 "파일 N개를 추가했습니다."가
    남아 있었다(WCAG 4.1.3). 상태 전이를 그 영역으로 보낸다. 한 갱신 주기에 알림이
    겹쳐도 마지막 것만 남지 않도록 모아서 내보낸다.
  - **MobileMenu가 PC 폭에서도 열렸다.** 전에는 `resize`가 일어날 때만 닫아서,
    폭을 바꾸지 않고 `open`을 켜면 메뉴가 뜨고 body 스크롤까지 잠겼다. 인라인
    `display`가 KRDS의 `min-width: 1024px` 숨김 규칙을 이기기 때문이다.
    여는 경로에도 같은 기준을 둔다.
  - **v-model 없는 Tab에서 초점과 선택이 어긋났다.** 화살표로 옮겨도
    `aria-selected`·`tabindex`가 첫 탭에 남고 패널도 안 바뀌었다(W3C APG 탭 패턴).
    내부 선택값을 두되, 밖에서 v-model을 주면 그쪽이 이긴다. emit은 그대로다.
  - **MainMenu·SideNavigation이 링크 목록을 ARIA 메뉴로 알렸다.**
    `aria-haspopup="true"`는 `role=menu`를 뜻하는데 실제로 열리는 것은 평범한
    링크 목록이라, 안내받은 조작이 동작하지 않았다(WCAG 4.1.2). 속성을 뺐다 —
    KRDS 원본 HTML에도 없던 것이다. `aria-expanded`·`aria-controls`는 그대로다.

## 0.7.0

### Minor Changes

- 1accadc: CheckArea: `legendHidden` prop을 지웁니다. **아무 일도 하지 않던 prop입니다.**

  KRDS reset은 `<legend>`를 요소 단위로 `!important`와 함께 감춥니다
  (`.sr-only, legend, caption`에 `position: absolute; clip`). 그래서 `legendHidden`을
  주든 안 주든 그룹 이름은 똑같이 1×1px로 잘려 있었습니다 — 클래스만 붙었을 뿐
  화면에서는 처음부터 보이지 않았습니다.

  "화면에서 숨길 수 있다"는 **없는 선택지를 약속하고 있었으므로** 지웁니다.
  `legend`는 그대로 쓰시면 됩니다. 그룹에 접근 가능한 이름이 생기고,
  화면낭독기가 읽습니다.

  눈에 보이는 그룹 제목이 필요하면 KRDS가 하는 대로 FormField의
  레이블(`.form-tit`)을 쓰거나 바깥에 제목을 따로 두세요.

  **옮기는 법**: `legend-hidden`을 지우기만 하면 됩니다. 보이는 모습은 바뀌지
  않습니다.

- 2b489d8: **27개 컴포넌트를 KRDS 원본과 대조해 찾은 것을 고쳤습니다. 일부는 화면과 동작이 바뀝니다.**

  **Checkbox — 묶음 안에서의 동작이 Radio와 같아집니다. 동작이 바뀝니다.**
  - **id를 FormField에서 가져오지 않습니다.** 전에는 한 FormField 안의 체크박스가
    **전부 같은 id**를 가져, 문서에 중복 id가 생기고 각 `<label for>`가 전부 첫
    항목을 가리켰습니다 — 두 번째 레이블을 눌러도 첫 번째가 켜졌습니다.
    직접 준 `id`는 그대로 쓰입니다.
  - **FormField의 `required`를 항목마다 내리지 않습니다.** 체크박스의 `required`는
    "이 항목 하나가 반드시 켜져야 한다"는 뜻이라, 묶음에 내리면 브라우저가 **전부
    체크하라고 막았습니다.** 항목별 필수는 `<Checkbox required />`로 직접 주세요.
  - **CheckArea의 `name`을 물려받습니다.** Radio만 받고 있었습니다. KRDS
    `checkbox.html`도 네 항목이 `name="chk_1"`을 공유합니다.

  `disabled`는 그대로 FormField에서 잇습니다.

  **Tab — `:line="false"`에 개발 중 경고가 나옵니다.**

  KRDS는 선택된 탭의 `.active` 규칙을 `.tab.line`과 `.tab.fill` 안에만 두는데
  (`_tab.scss:125-131`, `:176-183`), 이 컴포넌트는 `.fill`을 내지 않습니다.
  `line`을 끄면 **고른 탭이 나머지와 똑같이 보입니다.** 좁은 화면이 걱정이면
  `line`이 아니라 `full`을 끄세요.

  **InPageNavigation — 숨은 구역을 현재 위치로 잡지 않습니다. 동작이 바뀝니다.**

  숨겨진 요소는 `getBoundingClientRect().top`이 0이라 "이미 지나온 구역" 비교에
  늘 걸리고, 그 중 **마지막이 `.active`를 가져갔습니다.** Tab 안에 구역을 두면
  안 보이는 탭의 내용이 현재 위치로 표시됐습니다. 이제 보이는 구역만 셉니다 —
  탭이든 아코디언이든 `display: none`이든 같습니다.

  **FileUpload — 삭제 버튼의 글자와 아이콘이 다시 떨어집니다.**

  원본은 `삭제 <i …>`로 띄어쓰기가 있는데(`file_upload.html:51`), Vue 템플릿이
  요소 사이 줄바꿈 공백을 지워 **간격이 0px**이었습니다.

  **Input — `type="search"` + `clearable`일 때 지우기 ×가 하나만 보입니다.**

  브라우저가 `<input type="search">`에 자기 지우기 버튼을 붙이는데
  (`::-webkit-search-cancel-button`), KRDS reset은 옛 IE용 `::-ms-clear`만 지우고
  이것은 남겨 뒀습니다(`common/_reset.scss:235-237`). `appearance: none`으로는
  지워지지 않습니다 — 그 속성은 입력칸 본체에만 듣습니다. 그래서 **×가 둘** 보였습니다.

  **우리 삭제 버튼이 있을 때만** 끕니다(`.form-conts[data-delete='true']` 안).
  `type="search"`를 그냥 쓰는 입력칸은 브라우저 버튼이 유일한 지우기 수단이라
  그대로 둡니다.

  **문서 정정**
  - `Tab`의 `full` 설명에서 "KRDS 원본은 `tab line full` 한 조합만 쓴다"는 틀렸습니다.
    `class="tab line"`이 `help_panel.html:19`·`tutorial_panel.html:19`에 있습니다.
  - `Tab`의 `layer` 설명이 "레이어 안에 놓인 탭의 여백"으로 남아 있었습니다.
    `.krds-tab-area.layer` 규칙은 KRDS 스타일시트에 없습니다.
  - `Header`의 `utility` 슬롯: 안의 링크에는 `class="krds-btn small text"`를 붙입니다
    (`header.html:11`). 컴포넌트별 CSS를 쓴다면 `@hanui/vue/styles/button.css`도
    함께 불러오세요 — `header.css`에는 `.krds-btn` 규칙이 없습니다(Header 자신은
    그 클래스를 그리지 않으므로, 안 쓰는 사람에게 gzip 4.2 kB를 물리지 않습니다).
  - `Identifier`/`Footer`의 식별 문구는 **문장**입니다 — "이 누리집은 ○○ 누리집입니다."
    기관 이름만 넣으면 그 줄의 뜻이 사라집니다.
  - `Breadcrumb`: `href` 없는 항목을 `<span class="txt">`로 내는 것(원본은 현재
    페이지까지 `<a>`)을 컴포넌트 설명에 적었습니다.
  - `FileUpload`: `.file-hint-invalid`를 `<span>`으로 감싸는 의도한 차이를 적었습니다.

- d255682: **MainMenu의 방향키가 축을 가릅니다. 키보드 조작이 바뀝니다.**

  지금까지는 `←` `→` `↑` `↓` 네 방향키가 **모두 "같은 단계의 이전·다음"**이었습니다.
  KRDS 원본(`ui-script.js`의 `krds_mainMenuPC`)이 그 모델이고 그대로 따랐습니다.
  그래서 가로로 놓인 1depth에서 `↓`를 눌러도 하위 메뉴가 열리지 않고 옆 메뉴로 갔고,
  2depth에서 `→`를 눌러도 3depth로 들어가지 않았습니다 — **키보드로는 메가메뉴 안쪽을
  방향키로 훑을 길이 없었습니다.**

  APG menubar 권고대로 축을 가르도록 고쳤습니다.

  | 자리          | `←` `→`                          | `↑` `↓`                        |
  | ------------- | -------------------------------- | ------------------------------ |
  | 1depth (가로) | 형제 이동                        | `↓` 열고 첫 항목 · `↑` 열고 끝 |
  | 2depth (세로) | `→` 3depth 진입 · `←` 한 단계 위 | 형제 이동                      |
  | 3depth (세로) | `←` 한 단계 위                   | 형제 이동                      |

  `Home`·`End`는 그 단계의 처음·끝으로 가고, **끝에서 더 가면 처음으로 돌아옵니다**
  (전에는 멈췄습니다).

  `←`는 **닫지 않고 초점만 위로 올립니다.** 닫는 것은 `Esc`가 맡습니다 — 둘을 겹치면
  한 단계 뒤로 가려다 메뉴 전체가 사라집니다.

  마크업·클래스·`data-trigger`는 원본 그대로라 **화면은 바뀌지 않습니다.**

  SideNavigation은 손대지 않았습니다. 그쪽은 menu 역할을 쓰지 않는 APG disclosure
  navigation이라 방향키가 **없는 것이 맞고**, Tab으로 움직입니다.

- 422d008: **Tab이 KRDS 기준 모양으로 나옵니다. 화면이 바뀝니다.**

  `Tab`을 아무 옵션 없이 쓰면 지금까지는 `tab line`으로 그려졌습니다. KRDS의 대표
  탭 예제(`tab.html`)는 `tab line full`이고, **탭 전체를 가로지르는 회색 기준선**은
  `.tab.line.full .btn-tab`의 `border-bottom`에서만 나옵니다. 즉 기본값이 대표
  예제와 다른 모양이었습니다. (`tab line` 조합 자체는 KRDS에 있습니다 —
  `help_panel.html:19`, `tutorial_panel.html:19`.)
  - `full` 기본값을 `false` → **`true`**로 바꿨습니다. 예전 모양이 필요하면
    `:full="false"`를 넘기세요.
  - `.krds-tab-area .tab`에 `max-width: 100%`를 더했습니다(`_hanui-fixes.scss` 7번).
    `.krds-tab-area`가 `align-items: flex-start`라 `full` 없는 `.tab`에 폭 제약이
    없었습니다. 탭이 많으면 탭 띠가 내용 너비로 커져 컨테이너를 넘치고, `> ul`의
    `overflow-x: auto`가 걸리지 않아 **페이지 전체가 가로로 밀렸습니다**
    (WCAG 1.4.10 Reflow). 실측: 358px 안에서 `.tab` 525px, `body.scrollWidth` 549.
    보정 후 `.tab` 310px, ul이 310 안에서 525를 스크롤, 페이지 넘침 없음.

  `layer` prop은 그대로 두지만 **화면에는 아무 영향이 없습니다.**
  `.krds-tab-area.layer` 규칙이 KRDS 스타일시트 어디에도 없습니다 — 원래 KRDS
  자바스크립트가 탭을 찾던 선택자였고, 이 컴포넌트는 그 의존을 없앴습니다.
  직접 여백을 줄 때 걸이로 쓰세요.

  ***

  **MobileMenu의 검색 슬롯이 컴포넌트별 CSS에서 깨져 있었습니다.**

  `search` 슬롯을 쓰면 `<div class="sch-input">`로 감싸는데, 그 규칙
  (`width: 100%`)은 `_form_layout.scss`가 갖고 있고 `mobile-menu.css` 매핑에
  빠져 있었습니다. 전체 묶음(`styles.css`)을 쓰면 멀쩡하고 컴포넌트별 CSS만 쓰면
  검색창 폭이 맞지 않던 상태입니다. 매핑에 넣었습니다.

  같은 종류를 앞으로 잡도록 `component-map.test.mjs`에 검사를 하나 더 넣었습니다 —
  전에는 `krds-` 접두사 클래스만 봤는데, 접두사 없는 KRDS 클래스
  (`.fieldset`, `.sch-input`, `.chip-wrap`)도 보게 했습니다.

  **`Tab`에 `:line="false"`를 넘기면 개발 중 경고가 나옵니다.** KRDS는 선택된 탭을
  구별하는 `.active` 규칙을 `.tab.line`과 `.tab.fill` 안에만 두는데
  (`_tab.scss:125-131`, `:176-183`), 이 컴포넌트는 `.fill`을 내지 않습니다.
  그래서 `line`을 끄면 **고른 탭이 나머지와 똑같이 보입니다.** 좁은 화면이
  걱정이면 `line`이 아니라 `full`을 끄세요.

### Patch Changes

- a50eb44: CardList 스타일에 뱃지 모양을 담는다

  `@hanui/vue/styles/structured-list.css`만 받으면 **카드 머리의 분류 뱃지가 맨
  글자로 나왔다.** `CardList`가 뱃지를 `<Badge>`로 그리는데 스타일 매핑에
  `component/badge`가 빠져 있었다(KRDS 원본도 `structured_list.html`에서
  `.krds-badge`를 쓴다).

  전체 묶음(`@hanui/vue/styles.css`)을 쓰던 사용자에게는 영향이 없다 — 컴포넌트별
  CSS를 받던 쪽만 해당한다. `structured-list.css`가 31 kB → 57 kB가 된다(비압축).

  이런 누락을 다시 놓치지 않게, **형제 컴포넌트를 import하면 그쪽 partial도
  선언했는지** 보는 검사를 더했다. 기존 검사는 `.vue` 안에 글자로 적힌 `krds-`
  클래스만 봐서, 컴포넌트로 그리는 경우를 지나쳤다.

- 1accadc: CheckArea: `chipWrap`일 때 칩이 한 줄을 채우지 못하던 것을 고칩니다.

  `.krds-check-area` **안에** `.chip-wrap`을 한 겹 더 두고 있었습니다. 바깥이
  `display: flex`라 안쪽 `.chip-wrap`은 flex 항목이 되어 내용만큼만 줄어들었고
  (실측: 바깥 852px / 안쪽 326px), 칩이 한 줄을 채우지 못했습니다. 게다가 KRDS는
  `.chip-wrap` 안의 라디오 칩에서 **좌우 여백을 0으로 지우므로**(늘어난다는 전제가
  있어서입니다) 라디오 칩이 글자에 달라붙었습니다.

  두 클래스는 바꿔 쓰는 틀이지 겹쳐 쓰는 틀이 아닙니다. 이제 `chipWrap`이면 틀
  자체가 `.chip-wrap`이 됩니다.

  `chipWrap`은 **라디오 칩 전용**이라는 것도 함께 적었습니다 — KRDS에서 이 틀의
  자식 규칙은 전부 `.radio`를 가리킵니다. 체크박스 칩에는 기본 틀을 쓰세요.

  DOM이 한 겹 얕아집니다. `.krds-check-area`를 직접 가리키는 선택자를 쓰고 계시면
  `chipWrap`을 쓴 곳에서는 더 이상 맞지 않습니다.

- 0d7e26f: chip 체크박스·라디오에 포커스 테두리를 되돌린다

  `chip`을 준 Checkbox·Radio는 **탭으로 들어가도 화면에 아무 표시가 나지
  않았다.** 포커스가 안 들어간 것이 아니라 **들어갔는데 보이지 않았다** — 더
  나쁜 상태다. 키보드로 쓰는 사람은 지금 어디에 있는지 알 수 없다.

  보통 모양(`.krds-form-check`)은 순수 CSS다. `input:focus ~ label`로 테두리가
  나온다(`_form_check.scss:240`). **chip만 다르다.** chip의 테두리는
  `.krds-form-chip.focus` 에만 걸려 있고(`_form_chip.scss:168`), 그 클래스는
  원본 `ui-script.js`의 `formChipFocus()`가 붙인다. 그 핸들러가 이식되지
  않았다 — Checkbox의 주석이 "KRDS 체크박스는 순수 CSS라 전용 핸들러가 없다"고
  단언하고 있었는데, chip에는 해당되지 않는 말이었다.

  KRDS처럼 DOM을 훑지 않고 각자 자기 input의 포커스만 본다. 붙이는 클래스는
  같으므로 벤더 CSS는 그대로다.

  실측으로 확인했다 — 탭 세 번에 칩이 차례로 `krds-form-chip focus`가 되고,
  레이블에 `rgba(37,110,244,.96) 0 0 0 1.912px inset` 링이 그려진다. 입력
  요소는 `clip` 방식 `sr-only`라 처음부터 탭 순서에 있었다.

- 2b489d8: Input·Select가 직접 준 `aria-describedby`로 FormField의 도움말·오류를 덮어쓰던 것을 고쳤다.

  `??`로 고르던 것을 Textarea처럼 **합치도록** 바꿨다. 전에는
  `<FormField hint="…"><Input aria-describedby="내-설명" /></FormField>`에서
  화면낭독기가 도움말과 오류 메시지를 **더 이상 읽지 않았다.**

- f44a47e: 필수 입력 표시 `(필수)`가 레이블 글자와 세로로 가운데 맞는다.

  `label`이 `inline-flex`라 이 표시는 플렉스 아이템이고, 기본 `align-items: stretch`가
  줄 높이만큼 늘여 글자가 위로 붙어 있었다(실측 -1.5px). `align-self: center`로 맞췄다.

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
