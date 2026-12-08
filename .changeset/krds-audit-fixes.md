---
'@hanui/vue': minor
---

**27개 컴포넌트를 KRDS 원본과 대조해 찾은 것을 고쳤습니다. 일부는 화면과 동작이 바뀝니다.**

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
