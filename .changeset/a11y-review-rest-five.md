---
'@hanui/vue': patch
---

접근성 리뷰의 나머지 5건을 고쳤다.

- **Input·Select·Textarea에 준 `aria-invalid`가 지워졌다.** 템플릿에서 이 바인딩이
  `v-bind="attrs"`보다 뒤에 와, FormField에 오류가 없으면 `undefined`가 쓰는 쪽
  값을 덮어썼다(WCAG 4.1.2). 이제 둘을 합친다 — FormField의 오류가 우선이고,
  없으면 쓰는 쪽 값(`"false"` 포함)을 그대로 둔다. `.is-error` 클래스는 전과
  같이 FormField의 상태만 따른다.
- **FileUpload의 서버 상태 변경이 화면낭독기에 안 들렸다.** 앱이 항목을
  `uploading → done/error`로 바꿔도 상시 라이브 영역에는 "파일 N개를 추가했습니다."가
  남아 있었다(WCAG 4.1.3). 상태 전이를 그 영역으로 보낸다. 한 갱신 주기에 알림이
  겹쳐도 마지막 것만 남지 않도록 모아서 내보낸다.
- **MobileMenu가 PC 폭에서도 열렸다.** 전에는 `resize`가 일어날 때만 닫아서,
  폭을 바꾸지 않고 `open`을 켜면 메뉴가 뜨고 body 스크롤까지 잠겼다. 인라인
  `display`가 KRDS의 `min-width: 1024px` 숨김 규칙을 이기기 때문이다.
  여는 경로에도 같은 기준을 둔다.
- **v-model 없는 Tab에서 초점과 선택이 어긋났다.** 화살표로 옮겨도
  `aria-selected`·`tabindex`가 첫 탭에 남고 패널도 안 바뀌었다(W3C APG 탭 패턴).
  내부 선택값을 두되, 밖에서 v-model을 주면 그쪽이 이긴다. emit은 그대로다.
- **MainMenu·SideNavigation이 링크 목록을 ARIA 메뉴로 알렸다.**
  `aria-haspopup="true"`는 `role=menu`를 뜻하는데 실제로 열리는 것은 평범한
  링크 목록이라, 안내받은 조작이 동작하지 않았다(WCAG 4.1.2). 속성을 뺐다 —
  KRDS 원본 HTML에도 없던 것이다. `aria-expanded`·`aria-controls`는 그대로다.
