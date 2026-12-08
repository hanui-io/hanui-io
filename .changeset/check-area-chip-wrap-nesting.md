---
'@hanui/vue': patch
---

CheckArea: `chipWrap`일 때 칩이 한 줄을 채우지 못하던 것을 고칩니다.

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
