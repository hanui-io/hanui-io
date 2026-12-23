---
'@hanui/vue': minor
---

Switch 추가 — 켜는 즉시 적용되는 설정에 쓰는 KRDS 토글 스위치.

원본(`toggle_switch.html`, `_switch.scss`, `ui-script.js`)에서 보완한 것:

- **체크박스로 읽힌다.** 원본은 `<input type="checkbox">`뿐이라 화면낭독기가
  "체크박스, 선택 안 함"이라고 읽는다. 눈으로는 켬/끔 스위치인데 귀로는 체크
  표시다. `role="switch"`를 붙였다.
- **포커스 표시가 JavaScript에 달려 있다.** 테두리가
  `.krds-form-toggle-switch.focus`에만 걸려 있고 그 클래스는 KRDS `ui-script.js`의
  `krds_toggleSwitch`가 붙인다(그 함수가 하는 일은 이것뿐이다). `@hanui/vue`는 KRDS
  JS를 싣지 않으므로 **탭으로 들어가도 아무 표시가 나지 않았다** — 초점 전후
  화면 전체 스크린샷이 바이트까지 같았다(실측 19,051 B). WCAG 2.4.7 위반이다.
  `:focus-visible`로 고쳤다(`_hanui-fixes.scss` 14번).
- **0.4초 전환을 조건 없이 건다.** `prefers-reduced-motion`에서 끈다.

보완 CSS 명시도 검사도 고쳤다 — 선택자를 `includes`로만 찾아, 같은 그룹의 더 긴
선택자에 걸려 통과하는 구멍이 있었다. 이제 선택자가 그 자리에서 끝나는지 본다.
