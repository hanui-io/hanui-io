# KRDS 공식 소스 확인

확인일: 2026-09-21

대상: [KRDS-uiux/krds-uiux](https://github.com/KRDS-uiux/krds-uiux)

## 확인한 구성

- 저장소는 `html/code` 아래에 컴포넌트별 HTML 예제를 제공한다.
- `resources/css`, `resources/scss`, `resources/js`, `resources/fonts`, `resources/img/component`로 실제 리소스를 분리한다.
- `tokens/figma_token.json`과 `tokens/transformed_tokens.json`을 제공한다.
- `package.json`의 패키지 버전은 확인 시점에 `1.1.0`이며, 저장소 설명은 HTML Component Kit이다.
- 저장소 패키지는 Vue 컴포넌트 라이브러리가 아니라 HTML·CSS·JavaScript 기반의 원본 구현이다.
- 라이선스 필드는 ISC지만 README는 KRDS 이용약관·저작권 안내를 함께 따르도록 안내하므로, 배포 전 이용 조건을 별도로 확인한다.

## v0 CMS에 직접 관련된 원본

`button`, `text_input`, `textarea`, `select`, `checkbox`, `date_input`, `file_upload`, `table`, `pagination`, `modal`, `tab`, `breadcrumb`, `side_navigation`, `header`, `footer`, `skip_link`, `spinner`, `badge`, `tag`, `disclosure`가 우선 대상이다.

## 적용 판단

KRDS 소스를 통째로 Vue로 다시 포팅하지 않는다. 원본 HTML·CSS·JS는 구조·상태·토큰·접근성 관계를 대조하는 기준으로 사용하고, HANUI Vue의 public API, `v-model`, 슬롯, 이벤트, FormField 컨텍스트와 결합한 중앙 CSS를 별도로 만든다.

## Button 1차 대조 결과

기준 커밋 `d6bb184c823e4757f05807ea4646a23e3133b6e6`의 `html/code/button.html`과 `resources/scss/component/_button.scss`를 현재 HANUI Button과 비교했다.

- KRDS 기본 마크업은 `button.krds-btn`이다.
- KRDS 색상 계열은 primary, secondary, tertiary, text, link이며, 현재 HANUI의 success/danger/ghost/outline/black와 일치하지 않는다.
- KRDS 크기는 xsmall, small, medium, large, xlarge이고 기본은 large다. 현재 HANUI의 xs, sm, md, lg, xl, icon과 명칭·기본값이 다르다.
- KRDS 스타일은 hover, active/pressed, disabled, 고대비 모드, text/link/icon 특수 형태를 포함한다.
- 따라서 현재 Button을 KRDS CSS로 덮어쓰면 기존 API 사용처가 깨질 수 있다. 먼저 KRDS 명칭을 canonical API로 정하고 기존 명칭은 호환 별칭으로 둘지 결정해야 한다.
- CSS 복사만으로는 KRDS의 키보드·ARIA·링크 비활성 동작을 보장할 수 없으므로 Vue 동작 테스트와 함께 대조한다.

특히 `transformed_tokens.json`은 현재 HANUI가 가진 일부 색상 토큰보다 범위가 넓다. 현재 패키지의 baseline 토큰을 KRDS 원본 토큰과 대조해 누락을 채우되, 임의 이름 변경으로 기존 컴포넌트를 깨지 않도록 호환 별칭을 둔다.

## KRDS 원본 결함 기록 (vendor는 수정하지 않음)

- **Badge outline 테두리 색 (v1.1.0)**: `_badge.scss`의 `color-border` 믹스인이 primary 외 8색에서 정의되지 않은 `--krds-badge--light-color-{색}-element`를 참조한다. 그 결과 `border-color`가 무효 처리되어 글자색(currentColor)으로 대체된다. 2026-09-29 브라우저 확인: outline-secondary~disabled 테두리 = 글자색, outline-primary만 전용 테두리 색(`#256ef4`)이다. 화면 차이는 작다. KRDS 업데이트 시 수정 여부를 확인한다.
- **Modal JS (`ui-script.js` krds_modal, v1.1.0)**: ① Esc 리스너가 `{ once: true }`라 Tab 등 다른 키를 먼저 누르면 Esc로 닫히지 않음 ② 초점 가두기 대상을 열 때 한 번만 계산 ③ 배경 inert를 `#wrap` id에만 적용 ④ `body.scroll-no`를 붙이지만 CSS 정의가 없어 배경 스크롤이 잠기지 않음 ⑤ `aria-modal` 없음. Vue Modal에서 모두 보완했다(2026-09-29).
- **Modal 첫 초점 지연의 이유**: `.krds-modal`의 visibility 전환과 `.krds-btn` 자체 transition 때문에 열린 직후 몇 프레임 동안 버튼이 hidden 상태라 `focus()`가 무시된다. 원본은 350ms 고정 지연으로 처리하고, Vue는 초점이 들어갈 때까지 프레임마다 재시도한다.
- **FileUpload (v1.1.0)**: JS(`krds_fileUpload`)가 주석대로 "drag 임시" — drop 시 테두리만 바꾸고 파일을 처리하지 않으며 목록 추가·삭제·검사 동작이 없다. 마크업의 `<label for><button>`은 레이블 안에 다른 레이블 가능 요소(button)를 넣어 HTML 규칙 위반. Vue FileUpload에서 동작을 채우고 label 중첩은 쓰지 않았다(2026-09-30).
- **Breadcrumb (v1.1.0)**: ① 현재 페이지 항목에 `aria-current="page"` 없음 → Vue에서 추가 ② 모바일 폭에서 중간 항목을 `sr-only`로 숨기지만 링크는 여전히 Tab 초점을 받아, 보이지 않는 곳에 초점이 간다(WCAG 2.4.7 초점 표시 위반 소지). → 2026-09-30 `_hanui-fixes.scss`로 보완(초점이 들어온 항목만 표시).
- **Dropdown (`krds_dropEvent`, v1.1.0)**: 선택 항목 링크에 `aria-selected`를 붙이는데 link 역할에 허용되지 않는 속성이다. Vue DropMenu는 KRDS의 sr-only "선택됨" 문구만 쓴다(2026-09-30).
- **Header 스크롤 동작**: `#wrap`·`#container` id 구조에 의존한다. Vue Header는 두 요소가 있을 때만 scroll-down/up 클래스를 붙인다.
- **주메뉴 PC (`krds_mainMenuPC`, v1.1.0)**: ① Home/End가 2depth에서도 1depth 처음·끝으로 이동 ② Esc로 닫아도 초점을 1depth 버튼에 돌려주지 않음 ③ "메인 메뉴" 이름을 ul에 붙여 랜드마크(nav)로 찾을 수 없음. Vue MainMenu에서 보완(2026-09-30).
- **주메뉴 PC 방향키 — 원본은 축을 가르지 않는다 (v1.1.0, 2026-12-03 실측 → 같은 날 Vue에서 보완)**: `krds_mainMenuPC`는 `←→↑↓` 넷을 **모두 같은 단계의 이전·다음**으로 다룬다. 가로로 농인 1depth에서 `↓`를 눌러도 하위 메뉴가 열리지 않고 옆 메뉴로 가고, 2depth에서 `→`를 눌러도 3depth로 들어가지 않는다 — 키보드로는 메가메뉴 **안쪽**을 방향키로 훑을 길이 없다. APG menubar는 축을 가르도록 권고한다. Vue MainMenu를 그렇게 고쳌다: 1depth는 `←→`가 형제·`↓`가 열고 진입(`↑`는 열고 마지막), 패널 안은 `↑↓`가 형제·`→`가 3depth 진입·`←`가 한 단계 위, 끝에서는 처음으로 순환. `←`는 **닫지 않는다** — 닫는 것은 `Esc`가 맡는다(겹치면 한 단계 뒤로 가려다 메뉴가 통째로 사라진다). 마크업·클래스는 원본 그대로라 화면은 같다. 참고: SideNavigation은 menu 역할을 쓰지 않는 APG disclosure navigation이라 방향키가 **없는 것이 맞고**, 그쪽은 Tab으로 움직인다.
- **주메뉴 PC 배경막 z-index (v1.1.0)**: `.gnb-backdrop`은 `z-index: 60`인데 `.krds-main-menu` 자체에는 z-index가 없다. 실제 페이지에서는 이 메뉴를 품는 `#krds-header`가 `z-index: 70`이라 메뉴가 배경막 위로 뜨지만, **MainMenu를 Header 밖에 홀로 두면 메뉴가 자기 배경막에 덮인다** — 펼쳐지긴 하는데 까맣게 가려진다(2026-12-03 미리보기를 만들다 실측). KRDS 원본 HTML은 늘 header 안에 두므로 원본에서는 드러나지 않는다. 컴포넌트는 고치지 않았다 — `.krds-main-menu`에 z-index를 박으면 쓰는 쪽의 쌓임 맥락을 우리가 정해버린다. 문서에 "Header 안에 둔다"를 적고, 미리보기에만 보정을 넣었다(`apps/vue-preview/src/examples/main-menu.vue`).
- **주메뉴 PC 펼침 높이 (v1.1.0)**: `.gnb-toggle-wrap`의 `max-height: calc(70vh - 17rem)`은 메뉴가 뷰포트 170px 아래에 있다고 가정한다(마스트헤드+머리글). 뷰포트가 243px보다 낮으면 음수가 되어 **펼쳐도 높이가 0이다**(`aria-expanded`는 true). 실제 창에서는 생기지 않아 결함으로 보지 않는다. 미리보기 틀 높이를 620px로 잡은 이유다.
- **모바일 전체메뉴 (`krds_mainMenuMobile`, v1.1.0)**: ① 여는 버튼 aria-expanded 주석 처리 ② Esc로 닫히지 않음 ③ inert를 `#container`·`#footer` 고정 id로 걸어 KRDS 푸터(`#krds-footer`)가 빠짐 ④ 열 때마다 초점 가두기 리스너 누적·대상 고정 ⑤ tablist/tab 역할이지만 방향키 동작 없음 ⑥ 펼침 요소가 `a[href="#"]` ⑦ 4depth 본문이 `ul > h4`(HTML 위반) ⑧ 4depth "전체메뉴 닫기"가 4depth만 닫음 ⑨ 메뉴 영역에 대화상자 역할 없음. Vue MobileMenu에서 보완(2026-09-30). 펼침 요소를 button으로 바꾸면서 KRDS a와 같은 폭을 위해 인라인 `width:100%; text-align:left`만 추가했다.
- **Footer `.f-menu a.point` (v1.1.0)**: 샘플 마크업은 개인정보처리방침에 `.point`를 붙이지만 CSS 정의가 없어 다른 링크와 똑같이 보인다. 개인정보처리방침은 다른 링크와 구별되게(색·굵기) 표시하도록 요구되므로 → 2026-09-30 `_hanui-fixes.scss`로 보완(굵게 + primary).
- **Footer 관련 사이트(.foot-quick)**: 레이어를 여는 버튼만 있고 레이어 마크업·JS가 없다. Vue Footer는 quick 슬롯으로 비워 둔다.
- **SideNavigation (`krds_sideNavigation`, v1.1.0)**: ① menubar/menu/menuitem 역할을 쓰지만 방향키 동작이 없어 스크린리더 사용자가 기대한 조작이 안 됨 ② 3depth 팝업 밖으로 Tab 이동 시 transitionend 후 초점을 여는 버튼으로 강제 이동 ③ nav에 이름 없음. Vue SideNavigation은 APG 사이트 내비게이션 권고대로 목록 + aria-expanded 버튼으로 두고(menu 역할 제거), 팝업은 초점 강제 이동 없이 닫으며 Esc·제목 버튼일 때만 되돌리고, nav 이름을 제목으로 연결(2026-09-30).
- **Spinner (v1.1.0)**: 화면 문구와 sr-only "로딩 중"을 함께 넣어 두 번 읽힘 → Vue Spinner는 화면 문구가 있으면 sr-only 생략. 회전 애니메이션에 `prefers-reduced-motion` 대응 없음(WCAG 2.3.3은 AAA라 필수는 아님, 기록만).
- **CheckArea / 체크박스·라디오 묶음 (`checkbox.html`·`radio.html`, v1.1.0)**: 묶음 영역이 `div.fieldset`이다 — 클래스 이름만 `fieldset`이고 **실제 `<fieldset>`·`<legend>`는 저장소 전체에 0건**이다. 묶음 질문의 제목이 각 선택지와 프로그램적으로 연결되지 않아 스크린리더가 "동의합니까"라는 질문 없이 선택지만 읽는다. Vue CheckArea는 `legend`가 주어지면 `<fieldset>`+`<legend>`로, 없으면 `<div>`로 렌더한다(2026-11-30).
- **Tab (`tab.html`·`ui-script.js` krds_tab, v1.1.0)**: ① `role="tab"`이 `li`에 있고 초점은 안쪽 `button`이 받아 "탭 1/2"로 읽히지 않음 ② 그래서 sr-only "선택됨" 글자를 끼워 넣었고 **원본 주석이 그 이유를 그대로 적어뒀다** — 고친 게 아니라 덮은 것 ③ `ArrowRight`에만 `preventDefault`, `ArrowLeft`·`Home`·`End`·순환 없음 ④ roving tabindex 없음 → `Tab` 키로 탭을 하나씩 지나야 함 ⑤ JS가 `.krds-tab-area.layer`만 선택해 `.layer` 없이 쓰면 키보드·ARIA가 안 붙음 ⑥ `aria-controls`가 비초점 요소(`li`)에 있음. Vue Tab에서 APG 권고대로 여섯 건 모두 보완(2026-11-30). 마크업·클래스는 원본 그대로 두어 화면은 동일하다.

## 결함으로 오인했던 것 (원본 의도 확인)

- **푸터 `.inner`의 좌우 여백 0 — 결함 아님 (2026-11-12 확인)**: 1280px 이상에서 푸터 로고·주소 줄이 본문보다 좌우 24px씩 바깥으로 나간다. 처음엔 `_footer.scss`의 `> .inner`가 `size-large-more`(1024↑)에 `padding: … 0 …`을 주고 `size-large-to-xlarge`(1024~1279)에서만 되살리는 걸 보고 미디어쿼리 실수로 판단했다. 그러나 같은 파일에서 푸터의 **세 블록이 모두** 같은 방향으로 쓰여 있다 — `.foot-quick .inner`는 무조건 `padding: 0`(`:14`), `> .inner`는 결과적으로 1280↑(`:69-77`), `.footer-banner .inner`는 `@include size-xlarge`를 직접 지목해 `padding-inline: 0`(`:302-308`). 세 번째는 실수로 쓸 수 없는 형태다.
  - 규칙: **본문은 1248px 박스 안쪽 24px(글 경계 1200px), 푸터는 1248px 박스 그대로.** 푸터 요소가 글이 아니라 박스(테두리 있는 관련 사이트 링크, 배경 있는 띠배너)라서 경계선을 컨테이너에 맞춘 것으로 읽힌다. 1024~1279px에서만 여백을 되살리는 건 그 구간에서 글자가 화면 가장자리에 붙기 때문이다.
  - **krds.go.kr 실측(2026-11-12, 1713px)**: 메인·하위 페이지 모두 본문 `.inner` 여백 24px·콘텐츠 left 249px, 푸터 `> .inner` 여백 0px·`.f-logo` left 225px. 공식 사이트도 같은 어긋남을 그대로 내려준다.
  - 판단: 보완하지 않는다. hanui-cms `apps/public/app/assets/layout.css`에 넣었던 보완 규칙은 같은 날 제거했다. 자세한 경위는 [작업 기록 2026-11](../worklog/2026-11.md).
  - 교훈: 한 블록만 보고 "원본 결함"이라 부르기 전에 **같은 영역의 형제 블록이 같은 방향으로 쓰여 있는지** 확인한다.

## 다음 검증

1. [KRDS Button 기준표](krds-button-baseline.md)와 같이 v0 필수 컴포넌트의 KRDS 원본 HTML·상태 예제와 HANUI API 매핑표 작성
2. 토큰 JSON에서 색상·간격·타이포그래피·모션 토큰 추출
3. Button, Input, FormField, Select, Table, Pagination, Modal부터 중앙 CSS로 전환
4. 원본 예제와 Vue 렌더링을 실제 브라우저에서 비교
5. KRDS 원본의 HTML·CSS·JS를 그대로 배포하지 않고 필요한 부분만 재작성했는지 검토
