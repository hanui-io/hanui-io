---
'@hanui/vue': patch
---

접근성 리뷰에서 나온 높음 3건을 고쳤다.

- **Modal·MobileMenu의 초점 덫이 숨겨진 요소를 골랐다.** KRDS `common.focusTrap`은
  선택자만 보고 표시 여부를 보지 않아, 슬롯에 `display:none`인 버튼이 있으면
  그것이 첫 후보가 되고 `focus()`가 조용히 무시돼 **초점이 `body`에 남았다**.
  Tab 경계도 같은 목록을 써서 마지막에서 Tab을 눌러도 처음으로 못 돌아왔다
  (WCAG 2.1.1·2.4.3). 표시 여부·`tabindex`·`input[type=hidden]`을 함께 보는
  공용 `getFocusables`로 바꿨다.
- **스크롤로 감춘 Header가 Tab 초점을 받았다.** `transform: translateY(-100%)`는
  헤더를 화면 밖으로 밀 뿐 Tab 순서에서 빼지 않아, 보이지 않는 로고 링크에
  초점이 갔다(WCAG 2.4.7). `:focus-within`일 때 제자리로 되돌린다.
- **자식 컨트롤에 id를 주면 FormField 레이블 연결이 끊겼다.**
  `<FormField label="이메일"><Input id="email" /></FormField>`에서 `label[for]`는
  자동 id를, `input.id`는 `email`을 가리켜 `input.labels.length`가 0이었다
  (WCAG 1.3.1·4.1.2). 컨트롤이 자기 id를 FormField에 알리게 했다.
  도움말·오류 id는 FormField의 id에 그대로 둬 `aria-describedby`는 안 바뀐다.
