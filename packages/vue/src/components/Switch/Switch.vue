<script setup lang="ts">
/**
 * Switch — KRDS `.krds-form-toggle-switch > input[type=checkbox] + label` 래퍼
 *
 * 마크업과 클래스는 KRDS `toggle_switch.html` 그대로다. 켜고 끄는 즉시 적용되는
 * 설정에 쓴다 — 저장 버튼을 눌러야 적용되는 값이라면 Checkbox가 맞다.
 *
 * **원본에서 보완한 것**
 *
 * ① **체크박스로 읽힌다.** 원본은 `<input type="checkbox">`뿐이라 화면낭독기가
 *   "체크박스, 선택 안 함"이라고 읽는다. 눈으로는 켬/끔 스위치인데 귀로는 체크
 *   표시다. `role="switch"`를 붙여 "스위치, 켬/끔"으로 읽히게 했다 — ARIA in HTML이
 *   체크박스 입력에 이 역할을 쓰는 것을 허용한다.
 *
 * ② **포커스 표시가 JS에 달려 있었다.** `_hanui-fixes.scss` 14번에서 CSS로 고쳤다.
 *   자세한 내용은 그 주석에 있다. Checkbox의 chip은 Vue에서 `.focus`를 붙이는
 *   방식이라 여기와 다르다(그쪽도 CSS로 옮기는 것은 이슈로 남겼다).
 *
 * ③ **움직임을 줄여 달라는 설정을 무시했다.** 0.4s 전환을 조건 없이 건다.
 *   같은 14번에서 `prefers-reduced-motion`을 받도록 했다.
 *
 * **크기 기본값은 large다.** 원본 SCSS의 기본 블록이 large를 쓰고(`$size: large`),
 * 예제 HTML도 크기 클래스를 적지 않는다. Checkbox의 기본값(medium)과 다르다 —
 * 원본을 따랐다.
 *
 * **전역 등록 이름에 주의한다.** SVG에 `<switch>` 요소가 있어 Vue의
 * `no-reserved-component-names` 규칙이 `Switch`라는 **등록 이름**을 막는다.
 * `import { Switch } from '@hanui/vue'`로 쓰면 아무 문제가 없다. 전역 등록할
 * 때만 다른 이름을 준다 — `app.component('HanuiSwitch', Switch)`.
 *
 * 기준: reference/krds-uiux/html/code/toggle_switch.html, toggle_switch_size.html,
 *       resources/scss/component/_switch.scss,
 *       resources/js/component/ui-script.js (`krds_toggleSwitch`)
 */
import { computed, useId, useSlots } from 'vue';
import { useFormField } from '../../composables/useFormField';

/** KRDS `.krds-form-toggle-switch`의 크기. 기본 large (KRDS 기본값) */
export type SwitchSize = 'medium' | 'large';

export interface SwitchProps {
  /** 켜짐 여부 */
  modelValue?: boolean;
  /** 레이블. 기본 슬롯으로 대신할 수 있다 */
  label?: string;
  size?: SwitchSize;
  id?: string;
  name?: string;
  disabled?: boolean;
}

const props = withDefaults(defineProps<SwitchProps>(), {
  modelValue: false,
  label: undefined,
  size: 'large',
  id: undefined,
  name: undefined,
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  /** 네이티브 change. 원래 이벤트를 그대로 넘긴다 */
  change: [event: Event];
}>();

const slots = useSlots();
const field = useFormField();
const autoId = useId();

/**
 * **FormField의 id를 가져오지 않는다.** 이유는 Checkbox와 같다 — 한 FormField 안에
 * 스위치가 여럿이면 id가 겹친다.
 */
const id = computed(() => props.id ?? autoId);

const isDisabled = computed(() => props.disabled || !!field?.disabled.value);

const onChange = (event: Event) => {
  emit('update:modelValue', (event.target as HTMLInputElement).checked);
  emit('change', event);
};

// 레이블이 없으면 읽을 이름이 없다. 스위치는 모양만으로는 무엇을 켜는지 알 수 없다.
if (import.meta.env.DEV) {
  if (!props.label && !slots.default) {
    console.warn(
      '[hanui] Switch: label 또는 기본 슬롯이 없어 이름을 읽을 수 없습니다.'
    );
  }
}
</script>

<template>
  <div class="krds-form-toggle-switch" :class="size">
    <input
      :id="id"
      type="checkbox"
      role="switch"
      :name="name"
      :checked="modelValue"
      :disabled="isDisabled"
      v-bind="$attrs"
      @change="onChange"
    />
    <label :for="id">
      <span class="switch-toggle"><i></i></span>
      <slot>{{ label }}</slot>
    </label>
  </div>
</template>
