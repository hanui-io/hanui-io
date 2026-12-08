# HANUI Vue 컴포넌트 접근성 리뷰 및 수정 요청

`packages/vue/src/components/`는 KRDS 기반 공공기관 납품용 Vue 3 컴포넌트 라이브러리다. 아래 재현 조건을 기준으로 결함을 수정하고 회귀를 검증해줘. KRDS vendor 파일은 유지하고, CSS 보완이 필요하면 기존 `packages/vue/src/styles/_hanui-fixes.scss`를 사용해줘. 코드 예시는 수정 방향이므로 실제 호출 경로와 타입에 맞게 적용해줘.

## 우선 수정

### 1. 높음 · Modal의 숨겨진 슬롯 요소가 초기 초점과 Tab 순환을 깨뜨림

- 위치: `packages/vue/src/components/Modal/Modal.vue:99,211`
- 재현: Chrome 1280px. 본문 슬롯에 `display:none`인 버튼과 보이는 버튼을 차례로 넣는다. 열기 버튼에서 Enter를 누르고 전환이 끝나도 초점은 `body`에 남는다. Tab으로 본문 버튼과 닫기 버튼까지 간 뒤 다시 Tab을 눌러도 닫기에 머문다. 두 경로 모두 숨겨진 첫 버튼에 초점을 주려 한다. 모달 내부에서 Esc를 누르면 열기 버튼으로 복귀한다.
- 근거: WCAG 2.1 2.1.1·2.4.3, KWCAG 2.2 2.1.1·2.1.2. [W3C 모달 대화상자 패턴](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- 수정: 초기 초점과 Tab 경계 계산에서 실제로 표시되고 Tab으로 진입 가능한 요소만 선택한다. MobileMenu의 후보 계산에도 같은 조건을 검토한다.

```ts
const getFocusables = () =>
  Array.from(
    contentRef.value?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
  ).filter(
    (el) =>
      el.tabIndex >= 0 &&
      !el.matches(':disabled, input[type="hidden"]') &&
      !el.closest('[inert], [aria-hidden="true"]') &&
      el.getClientRects().length > 0 &&
      getComputedStyle(el).visibility === 'visible'
  );
```

### 2. 높음 · 스크롤로 화면 밖에 숨긴 Header의 로고 링크가 Tab 초점을 받음

- 위치: `packages/vue/src/components/Header/Header.vue:58`, `packages/vue/vendor/krds-uiux/resources/scss/component/_header.scss:166`
- 재현: Chrome 390px. `#wrap` 안에 Header와 긴 `#container`를 두고 850px 아래로 스크롤한다. 헤더가 사라진 뒤 Tab을 한 번 누르면 로고 링크가 초점을 받는다. 측정 시 링크의 하단 좌표는 −10px였다.
- 근거: WCAG 2.1 2.4.7, KWCAG 2.2 2.1.2. `_header.scss`의 `translateY(-100%)`는 링크를 Tab 순서에 남긴다. [W3C 초점 표시](https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html)
- 수정: 초점을 받는 즉시 헤더를 표시한다.

```scss
#wrap.scroll-down #krds-header:not(.sample) .header-in:focus-within {
  transform: translateY(0);
  transition: none;
}
```

### 3. 높음 · 자식 컨트롤에 id를 지정하면 FormField 레이블 연결이 끊김

- 위치: `packages/vue/src/components/FormField/FormField.vue:36,93`, `packages/vue/src/components/Input/Input.vue:56`, `packages/vue/src/components/Select/Select.vue:60`, `packages/vue/src/components/Textarea/Textarea.vue:47`
- 재현: Chrome 1280px. `<FormField label="이메일"><Input id="email" /></FormField>`를 렌더링한다. `label.htmlFor`는 자동 생성 ID, `input.id`는 `email`, `input.labels.length`는 0이다. 레이블을 클릭해도 입력란에 초점이 가지 않는다. Select와 Textarea도 같은 우선순위로 ID를 결정한다.
- 근거: WCAG 2.1 1.3.1·4.1.2, KWCAG 2.2 3.4.2. [W3C 폼 레이블 연결](https://www.w3.org/WAI/tutorials/forms/labels/)
- 수정: 자식의 명시적 ID를 보존하고 FormField가 실제 컨트롤 ID를 참조하게 한다. SSR에서 초기 HTML의 `for`와 `id`도 일치하는지 검증한다.

```ts
// FormField.vue. context에 controlId를 제공하고 <label :for="labelFor">로 연결
const controlId = ref<string>();
const labelFor = computed(() => controlId.value ?? id.value);

// Input, Select, Textarea. context 타입과 함께 수정
const id = computed(() => props.id ?? field?.id.value);
watchEffect(() => {
  if (field) field.controlId.value = id.value;
});
onBeforeUnmount(() => {
  if (field) field.controlId.value = undefined;
});
```

## 추가 접근성 결함

### 4. 보통 · 외부에서 전달한 aria-invalid가 제거됨

- 위치: `packages/vue/src/components/Input/Input.vue:111,121`, `packages/vue/src/components/Select/Select.vue:98,105`, `packages/vue/src/components/Textarea/Textarea.vue:81,91`
- 재현: Chrome 1280px. 각 컨트롤에 `aria-invalid="true"`를 전달하고 DOM을 검사한다. 세 컨트롤 모두 해당 속성이 빠진다. `v-bind="attrs"` 뒤의 바인딩이 FormField 오류가 없을 때 `undefined`로 덮어쓴다.
- 근거: WCAG 2.1 4.1.2. [W3C ARIA21](https://www.w3.org/WAI/WCAG21/Techniques/aria/ARIA21)
- 수정: FormField의 오류 상태와 호출부의 ARIA 값을 다음과 같이 결합한다.

```vue
:aria-invalid="isInvalid || attrs['aria-invalid']"
```

### 5. 보통 · FileUpload의 서버 상태 변경이 상시 라이브 영역에 반영되지 않음

- 위치: `packages/vue/src/components/FileUpload/FileUpload.vue:152,323,386`
- 재현: Chrome 1280px. 파일 하나를 선택하고 부모에서 항목 상태를 `uploading` → `error`로 갱신한다. 테스트에서는 파일 입력에 `change`를 발생시켰다. 화면에 서버 오류가 표시돼도 상시 라이브 영역은 `파일 1개를 추가했습니다.`로 남는다. 진행 문구는 `role="status"` 요소와 함께 삽입되고 완료·실패 문구는 별도 위치에 렌더링된다.
- 근거: WCAG 2.1 4.1.3. [W3C 상태 메시지](https://www.w3.org/WAI/WCAG21/Understanding/status-messages.html)
- 수정: 기존 상시 라이브 영역으로 파일별 상태 전이를 전달한다. 같은 갱신 주기의 기존 추가·삭제 알림과 상태 메시지를 함께 출력하도록 `announce()`를 조정한다.

```ts
watch(
  () =>
    items.value.map(({ id, name, status, error }) => ({
      id,
      name,
      status,
      error,
    })),
  (next, previous) => {
    const before = new Map(previous.map(({ id, status }) => [id, status]));
    const messages = next.flatMap(({ id, name, status, error }) => {
      if (before.get(id) === status) return [];
      if (status === 'uploading') return [`${name} 업로드 중`];
      if (status === 'done') return [`${name} 업로드 완료`];
      if (status === 'error' && before.has(id))
        return [`${name} 업로드 실패. ${error ?? ''}`];
      return [];
    });
    if (messages.length) void announce(messages.join(' '));
  }
);
```

## KRDS 동작 및 Vue API

### 6. 보통 · MobileMenu가 데스크톱에서 KRDS 숨김 규칙을 덮어씀

- 위치: `packages/vue/src/components/MobileMenu/MobileMenu.vue:133,278,317`
- 재현: Chrome 1280px. 모바일 메뉴 열기 상태를 복원하는 상황처럼, 폭을 바꾸지 않고 `v-model:open`을 `true`로 바꾼다. 메뉴의 계산된 `display`는 `block`이고 `body` 스크롤이 잠긴다. 기존 리스너는 `resize`가 발생할 때만 닫는다.
- 근거: KRDS `_main_menu.scss:1067`, `_breakpoints.scss:28`. 데스크톱 기준은 1024px부터다.
- 수정: 초기 열기와 크기 변경에서 같은 미디어 쿼리를 사용한다. 인라인 표시와 모달 스택 등록 전에 검증한다.

```ts
const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches;

const show = async () => {
  if (isDesktop()) {
    close();
    return;
  }
  // 기존 열기 로직
};

const onResize = () => {
  if (props.open && isDesktop()) close();
};
```

### 7. 보통 · v-model 없는 Tab에서 초점과 선택 상태가 어긋남

- 위치: `packages/vue/src/components/Tab/Tab.vue:95,125`
- 재현: Chrome 1280px. `items` 두 개만 전달한다. Tab으로 첫 탭에 들어가 ArrowRight를 누르면 둘째 탭이 초점을 받지만, `aria-selected="true"`와 `tabindex="0"`은 첫 탭에 남고 패널도 바뀌지 않는다.
- 근거: [W3C APG 탭 패턴](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/). 현 구현은 화살표 이동과 선택을 함께 요청하는 자동 활성화 방식이다.
- 수정: 외부 모델이 생략된 호출에 내부 선택 값을 제공하고 기존 emit을 유지한다. 비활성 탭은 활성 후보에서 제외한다.

```ts
const localValue = ref<string | number>();
const selectedValue = computed(() => props.modelValue ?? localValue.value);

// activeIndex에서
const at = props.items.findIndex(
  (item, i) => !item.disabled && valueOf(item, i) === selectedValue.value
);

// select()에서 disabled 검사 이후
const value = valueOf(item, i);
localValue.value = value;
emit('update:modelValue', value);
```

### 8. 낮음 · 일반 내비게이션 링크 목록을 ARIA 메뉴 팝업으로 알림

- 위치: `packages/vue/src/components/MainMenu/MainMenu.vue:355,391`, `packages/vue/src/components/SideNavigation/SideNavigation.vue:142`
- 재현: Chrome 1280px. 키보드로 하위 항목을 연 뒤 접근성 트리나 DOM을 확인한다. 토글의 `aria-haspopup="true"`는 `menu` 팝업을 뜻하며 실제 하위 목록은 일반 링크 목록이다.
- 근거: WCAG 2.1 4.1.2. [W3C aria-haspopup](https://www.w3.org/TR/wai-aria-1.2/#aria-haspopup) · [W3C 내비게이션 펼침 패턴](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)
- 수정: 해당 토글에서 `aria-haspopup`를 제거하고 상태와 대상 연결을 유지한다.

```vue
<button :aria-expanded="expanded" :aria-controls="panelId" @click="toggle">
  {{ label }}
</button>
```

## 테스트 및 검증 범위

- 보통 · 실제 반응형 레이아웃에서 초점을 검증하는 회귀 테스트가 빠져 있다. `packages/vue/src/components/Header/Header.test.tsx:101`은 클래스 변경을, `packages/vue/src/components/Modal/Modal.test.tsx:327`은 표시된 버튼 사이에서 순환을 검증한다. Chrome에서 1·2번을 자동화하면 WCAG 2.4.3·2.4.7 회귀를 잡을 수 있다.
- Header 테스트 코드 예시:

```ts
await page.setViewportSize({ width: 390, height: 750 });
await page.evaluate(() => window.scrollTo(0, 850));
await expect(page.locator('#wrap')).toHaveClass(/scroll-down/);
await page.keyboard.press('Tab');
await expect(page.locator('#krds-header .logo a')).toBeFocused();
await expect(page.locator('#krds-header .logo a')).toBeInViewport();
```

- 27개 컴포넌트 모두 axe 호출이 있고, 리뷰 당시 Vitest 459개와 Vue 타입 검사가 통과했다. 실제 브라우저 확인에는 Vue 소스와 배포용 CSS를 사용했다.
- Breadcrumb은 Chrome 390px에서 Tab 두 번째에 중간 링크가 표시된다. 기존 `_hanui-fixes.scss:28`의 `:focus-within` 보완이 작동한다. PC MainMenu 자체는 Chrome 1023px에서 `display:none`이었다.
- Pagination의 이전·다음과 Modal 닫기 버튼에는 기본 이름이 있다. Pagination 사용 화면에서 결과 수를 표시한다면, 목록을 실제로 갱신한 뒤 호출부의 상시 `<p role="status">{{ resultCount }}건의 결과</p>`를 갱신한다. [W3C 상태 메시지](https://www.w3.org/WAI/WCAG21/Understanding/status-messages.html)
- NVDA·VoiceOver의 실제 발화와 SSR 렌더링은 리뷰에서 실행하지 않았다. 리뷰 대상 소스에는 변경을 적용하지 않았다.
