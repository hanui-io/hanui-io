---
'@hanui/vue': minor
---

Tab: KRDS `.fill` 모양을 넣고 `line` prop을 `variant`로 바꾼다

KRDS가 정의한 탭 모양은 `.line`과 `.fill` 둘인데 `.line`만 냈다. `:line="false"`를
주면 `.tab.full`만 남는데, KRDS는 **선택된 탭을 구별하는 `.active` 규칙을 `.line`과
`.fill` 안에만** 둔다 — 고른 탭이 나머지와 똑같이 보였다(WCAG 1.4.1·2.4.7).

`variant?: 'line' | 'fill'`(기본 `'line'`)을 받는다. `line`은 받아만 주고 화면에
영향을 주지 않으며, 주면 개발 중 경고가 뜬다. `line: false`는 애초에 쓸 수 있는
상태가 아니었으므로 보존할 동작이 없다.

**기본값으로 쓰던 코드는 그대로 동작한다** — `variant` 기본값이 `'line'`이다.
