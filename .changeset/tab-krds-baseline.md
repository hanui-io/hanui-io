---
'@hanui/vue': minor
---

**Tab이 KRDS 기준 모양으로 나옵니다. 화면이 바뀝니다.**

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

---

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
