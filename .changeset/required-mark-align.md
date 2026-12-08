---
'@hanui/vue': patch
---

필수 입력 표시 `(필수)`가 레이블 글자와 세로로 가운데 맞는다.

`label`이 `inline-flex`라 이 표시는 플렉스 아이템이고, 기본 `align-items: stretch`가
줄 높이만큼 늘여 글자가 위로 붙어 있었다(실측 -1.5px). `align-self: center`로 맞췄다.
