---
'@hanui/vue': minor
---

Accordion 추가 — KRDS `.krds-accordion`

공공기관 FAQ·이용안내에 쓰는 아코디언이다. 제목은 진짜 제목 태그 안의 버튼이고,
`variant`로 상자형·선형을, `multiple`로 동시 펼침을 고른다.

**원본에서 고친 것 다섯**

① **펼친 내용이 화면 높이에서 잘렸다.** `_accordion.scss:94-100`이 펼친 상태를
`max-height: 100vh`로 두고 `overflow: hidden`을 그대로 둬서, 화면보다 긴 내용은
넘는 부분을 볼 방법이 없었다 — 스크롤도 안 된다. 문단 60개로 잰 결과 375×667에서
**3102px 중 2435px이 잘리고 48개 문단이 안 보였다.** 높이를 재지 않는 방식
(`grid-template-rows: 0fr→1fr`)으로 바꿔 내용 길이와 무관하게 다 보인다.

② `aria-expanded`가 HTML에 없고 KRDS 자바스크립트가 런타임에 붙인다. 그 스크립트를
안 쓰면 펼침 상태가 보조기기에 전달되지 않는다 → 상태에 직접 묶었다.

③ 그 스크립트가 **HTML에 적힌 id를 난수로 덮어쓴다.** 예제의 id도, 바깥에서 그 id를
가리키던 링크도 끊긴다 → `useId()`로 한 번만 만든다.

④ 제목이 `<h5>`로 박혀 있다. 원본 예제에는 h1~h4가 하나도 없어 단계가 건너뛰어져
있다 → `headingLevel`로 연다(기본 3). 태그를 바꿔도 화면은 같다.

⑤ 키보드가 Tab·Enter뿐이다 → 위·아래 방향키와 Home·End를 넣고 끝에서 돌게 했다.

**KRDS `ui-script.js`를 같이 불러오지 않는다** — `krds_accordion.init()`이
`.btn-accordion`에 클릭 핸들러를 걸어 상태가 두 번 토글된다.
