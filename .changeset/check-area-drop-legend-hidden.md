---
'@hanui/vue': minor
---

CheckArea: `legendHidden` prop을 지웁니다. **아무 일도 하지 않던 prop입니다.**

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
