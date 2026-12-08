---
'@hanui/vue': patch
---

chip 체크박스·라디오에 포커스 테두리를 되돌린다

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
