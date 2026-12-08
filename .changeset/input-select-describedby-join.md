---
'@hanui/vue': patch
---

Input·Select가 직접 준 `aria-describedby`로 FormField의 도움말·오류를 덮어쓰던 것을 고쳤다.

`??`로 고르던 것을 Textarea처럼 **합치도록** 바꿨다. 전에는
`<FormField hint="…"><Input aria-describedby="내-설명" /></FormField>`에서
화면낭독기가 도움말과 오류 메시지를 **더 이상 읽지 않았다.**
