# HANUI Vue 접근성 재리뷰 및 수정 요청

`main`의 접근성 수정 커밋 `7d6a147`, `2d559bf`를 재검토했다. 아래 4건을 수정하고 재현 절차로 검증해줘. 코드 예시는 수정 방향이며, 현재 구현과 타입에 맞춰 적용하면 된다. 기존 수정으로 통과한 경로도 함께 확인해줘.

## 1. 높음 · Modal의 초점 순환에 비활성 그룹의 버튼이 포함된다

- 위치: `packages/vue/src/composables/focusables.ts:49`, `packages/vue/src/components/Modal/Modal.vue:223`
- 재현: Chrome 1280px. Modal 본문에 `<fieldset disabled><button>저장</button></fieldset>`를 넣고 그 뒤에 활성 버튼을 둔다. 키보드로 열고 Tab으로 닫기 버튼까지 간 뒤 Tab을 한 번 더 누르면 초점이 닫기에 머문다.
- 원인: 후보 선택자의 `:not([disabled])`는 버튼 자신의 속성만 확인한다. `fieldset`으로 인해 비활성인 버튼이 첫 후보로 남고, 그 버튼에 대한 `focus()`가 실패한다.
- 근거: WCAG 2.1 2.1.1·2.4.3. [W3C 모달 대화상자 키보드 패턴](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- 수정: Modal과 MobileMenu가 공유하는 후보 필터에서 `:disabled`를 검사한다. 이 선택자는 `fieldset`의 비활성 상태가 적용된 컨트롤도 걸러낸다.

```ts
(el) =>
  el.tabIndex >= 0 &&
  !el.matches(':disabled, input[type="hidden"]') &&
  !el.closest(hidden) &&
  isDisplayed(el, root ?? null);
```

## 2. 높음 · 자식에 명시적 id를 지정한 FormField의 서버 HTML에서 레이블 연결이 끊긴다

- 위치: `packages/vue/src/components/FormField/FormField.vue:44,102`, `packages/vue/src/components/Input/Input.vue:56`, `packages/vue/src/components/Select/Select.vue:60`, `packages/vue/src/components/Textarea/Textarea.vue:46`
- 재현: Vue `renderToString()`으로 `<FormField label="이메일"><Input id="email" /></FormField>`를 렌더링한다. 초기 HTML에는 `label for="hanui-field-v-0"`와 `input id="email"`이 나온다. Select와 Textarea도 같은 결과다. 브라우저에서 Vue가 마운트되면 연결된다.
- 원인: FormField는 슬롯의 자식이 자기 ID를 등록하기 전에 레이블 HTML을 출력한다.
- 근거: WCAG 2.1 1.3.1·4.1.2. [W3C H44 레이블 연결](https://www.w3.org/WAI/WCAG21/Techniques/html/H44)
- 수정: FormField의 `id`를 레이블과 컨트롤의 공통 값으로 제공하는 호출 방식은 SSR에서도 동작한다. 기존 자식 ID API를 계속 지원하려면 초기 서버 HTML에서도 같은 `for`와 `id`가 출력되도록 처리하고, 명시적 자식 ID와 도움말·오류 연결을 보존한다. 안정적인 레이블 ID와 `aria-labelledby`는 접근 가능한 이름을 보완할 수 있으며 레이블 클릭까지 보장하려면 `for`와 `id`도 맞아야 한다.

```vue
<!-- 초기 HTML에서도 연결되는 것을 확인한 호출 -->
<FormField id="email" label="이메일">
  <Input />
</FormField>
```

## 3. 보통 · visibility를 재정의한 버튼이 Modal의 Tab 순환에서 빠진다

- 위치: `packages/vue/src/composables/focusables.ts:22`
- 재현: Chrome 1280px. Modal 본문의 첫 버튼을 `visibility:hidden`인 래퍼에 넣고 버튼 자체는 `visibility:visible`로 설정한다. 처음 Tab으로는 그 버튼에 닿는다. 닫기 버튼에서 Tab으로 순환하면 그 버튼을 건너뛰고 둘째 버튼으로 이동한다.
- 원인: 브라우저는 자식의 `visibility:visible`을 적용한다. 공통 필터는 조상 중 하나라도 `visibility:hidden`이면 버튼을 제외한다.
- 근거: WCAG 2.1 2.4.3. [W3C 초점 순서](https://www.w3.org/WAI/WCAG21/Understanding/focus-order.html)
- 수정: `visibility`는 대상 요소의 계산값을 확인한다. `display:none`의 조상 검사와 기존 레이아웃 검사는 유지한다.

```ts
if (getComputedStyle(el).visibility !== 'visible') return false;

for (let node: HTMLElement | null = el; node; node = node.parentElement) {
  if (getComputedStyle(node).display === 'none') return false;
}
```

## 4. 보통 · FileUpload에서 선택 즉시 시작한 업로드 상태가 상시 라이브 영역에 들어가지 않는다

- 위치: `packages/vue/src/components/FileUpload/FileUpload.vue:179,362,422`
- 재현: Chrome 1280px. 파일 입력의 `change`로 파일 하나를 추가한다. 부모의 `@add` 처리기에서 해당 항목을 즉시 `status: 'uploading'`으로 갱신한다. 화면에 진행 상태가 표시돼도 상시 라이브 영역에는 `파일 1개를 추가했습니다.`만 남는다. 이후 비동기로 `error` 상태를 적용하면 파일명과 오류 사유는 상시 라이브 영역에 반영된다.
- 원인: 새 ID는 `!before.has(id)`에서 제외된다. 추가와 업로드 시작이 같은 갱신 주기에 들어오면 진행 알림이 빠진다.
- 근거: WCAG 2.1 4.1.3. [W3C 상태 메시지](https://www.w3.org/WAI/WCAG21/Understanding/status-messages.html)
- 수정: 새 항목의 업로드 시작도 기존 상시 라이브 영역에 합친다. 파일 선택 단계에서 이미 알린 형식·용량 오류의 중복 알림은 피한다.

```ts
if (before.get(id) === status) return [];
if (status === 'uploading') return [`${name} 업로드 중입니다.`];
if (!before.has(id)) return [];
// 기존 완료·실패 처리
```

## 회귀 확인

- 기존 Vue 타입 검사와 Vitest 488개는 재리뷰 시점에 모두 통과했다.
- Chrome에서 Header 390px 스크롤 후 Tab 초점 표시, `display:none` 버튼이 있는 Modal의 Tab 순환과 Esc 복귀, 1280px MobileMenu 열기 차단, 모델 없는 Tab의 화살표 선택, `aria-invalid`의 동적 갱신을 확인했다.
- MainMenu와 SideNavigation의 `aria-haspopup` 제거를 소스와 테스트에서 확인했다.
- 이번 FileUpload 확인은 DOM과 상시 라이브 영역의 갱신까지 수행했다. NVDA·VoiceOver 발화는 별도 검증 범위다.
