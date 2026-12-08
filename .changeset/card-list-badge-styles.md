---
'@hanui/vue': patch
---

CardList 스타일에 뱃지 모양을 담는다

`@hanui/vue/styles/structured-list.css`만 받으면 **카드 머리의 분류 뱃지가 맨
글자로 나왔다.** `CardList`가 뱃지를 `<Badge>`로 그리는데 스타일 매핑에
`component/badge`가 빠져 있었다(KRDS 원본도 `structured_list.html`에서
`.krds-badge`를 쓴다).

전체 묶음(`@hanui/vue/styles.css`)을 쓰던 사용자에게는 영향이 없다 — 컴포넌트별
CSS를 받던 쪽만 해당한다. `structured-list.css`가 31 kB → 57 kB가 된다(비압축).

이런 누락을 다시 놓치지 않게, **형제 컴포넌트를 import하면 그쪽 partial도
선언했는지** 보는 검사를 더했다. 기존 검사는 `.vue` 안에 글자로 적힌 `krds-`
클래스만 봐서, 컴포넌트로 그리는 경우를 지나쳤다.
