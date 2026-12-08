<script setup lang="ts">
/**
 * Checkbox — KRDS `.krds-form-check > input[type=checkbox] + label` 래퍼
 *
 * 마크업과 클래스는 KRDS checkbox.html 그대로다.
 *
 * 보통 모양(`.krds-form-check`)은 순수 CSS다 — `input:focus ~ label`로 포커스
 * 테두리가 나온다(`_form_check.scss:240`). **chip은 다르다.** chip의 테두리는
 * `.krds-form-chip.focus` 에만 걸려 있고(`_form_chip.scss:168`), 그 클래스는
 * 원본 `ui-script.js`의 `formChipFocus()`가 붙인다. 그래서 chip일 때만
 * 포커스 상태를 들고 클래스를 붙인다 — 이게 없으면 탭으로 들어가도
 * **아무 표시가 안 난다.**
 *
 * v-model 두 가지를 받는다:
 *   boolean  — 단일 체크박스 (동의 여부 등)
 *   배열     — 여러 개 중 고르기. `value`가 배열에 들어가고 빠진다.
 *
 * FormField 안에 있으면 id·disabled·required를 잇는다. 다만 `aria-describedby`는
 * **잇지 않는다** — 체크박스는 보통 그룹으로 쓰여 FormField의 힌트가 항목 하나에만
 * 붙으면 같은 문구를 스크린리더가 항목마다 되풀이한다. 그룹 설명은 CheckArea가 맡는다.
 *
 * 기준: reference/krds-uiux/html/code/checkbox.html, checkbox_size.html, checkbox_chip.html,
 *       resources/scss/component/_form_check.scss
 */
import { computed, ref, useId, useSlots } from 'vue';
import { useFormField } from '../../composables/useFormField';

/** KRDS `.krds-form-check`의 크기. 기본 medium (KRDS 기본값) */
export type CheckboxSize = 'medium' | 'large';

export interface CheckboxProps {
  /** boolean이면 단일, 배열이면 `value`를 담고 빼는 다중 선택 */
  modelValue?: boolean | unknown[];
  /** 배열 v-model일 때 이 항목이 넣고 뺄 값 */
  value?: unknown;
  /** 레이블. 기본 슬롯으로 대신할 수 있다 */
  label?: string;
  /** 레이블 아래 부가 설명 (`.krds-form-check-cnt > .krds-form-check-p`) */
  description?: string;
  size?: CheckboxSize;
  /** 버튼처럼 생긴 선택 (`.krds-form-chip`). 크기·부가설명은 쓰지 않는다 */
  chip?: boolean;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
}

const props = withDefaults(defineProps<CheckboxProps>(), {
  modelValue: undefined,
  value: undefined,
  label: undefined,
  description: undefined,
  size: 'medium',
  chip: false,
  id: undefined,
  name: undefined,
  disabled: false,
  required: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean | unknown[]];
  /** 네이티브 change. 원래 이벤트를 그대로 넘긴다 */
  change: [event: Event];
}>();

const slots = useSlots();
const field = useFormField();
const autoId = useId();

const id = computed(() => props.id ?? field?.id.value ?? autoId);
const isDisabled = computed(() => props.disabled || !!field?.disabled.value);
const isRequired = computed(() => props.required || !!field?.required.value);

/** 배열 v-model이면 포함 여부로, 아니면 boolean 그대로 */
const checked = computed(() =>
  Array.isArray(props.modelValue)
    ? props.modelValue.includes(props.value)
    : !!props.modelValue
);

const onChange = (event: Event) => {
  const next = (event.target as HTMLInputElement).checked;
  if (Array.isArray(props.modelValue)) {
    const list = [...props.modelValue];
    const at = list.indexOf(props.value);
    if (next && at === -1) list.push(props.value);
    if (!next && at !== -1) list.splice(at, 1);
    emit('update:modelValue', list);
  } else {
    emit('update:modelValue', next);
  }
  emit('change', event);
};

// 레이블이 없으면 접근 가능한 이름이 없다. chip은 레이블이 곧 버튼 모양이라 더 그렇다.
if (import.meta.env.DEV) {
  const hasLabel = !!props.label || !!slots.default;
  if (!hasLabel) {
    console.warn(
      '[hanui] Checkbox: label 또는 기본 슬롯이 없어 이름을 읽을 수 없습니다.'
    );
  }
  if (props.chip && props.description) {
    console.warn(
      '[hanui] Checkbox: chip 형태에는 부가 설명(description)이 렌더되지 않습니다.'
    );
  }
}

/**
 * chip의 포커스 테두리는 `.krds-form-chip.focus`에만 걸려 있다.
 * KRDS는 `ui-script.js`의 `formChipFocus()`가 DOM을 훑어 붙이는데,
 * 여기서는 자기 input의 포커스만 보면 된다 — 훑을 필요가 없다.
 */
const focused = ref(false);

const wrapClass = computed(() =>
  props.chip
    ? ['krds-form-chip', { focus: focused.value }]
    : ['krds-form-check', props.size]
);
</script>

<template>
  <div :class="wrapClass">
    <input
      :id="id"
      type="checkbox"
      :class="chip ? 'checkbox' : undefined"
      :name="name"
      :checked="checked"
      :disabled="isDisabled"
      :required="isRequired"
      v-bind="$attrs"
      @change="onChange"
      @focus="focused = true"
      @focusout="focused = false"
    />
    <label :for="id" :class="chip ? 'krds-form-chip-outline' : undefined">
      <slot>{{ label }}</slot>
    </label>

    <div v-if="description && !chip" class="krds-form-check-cnt">
      <p class="krds-form-check-p">{{ description }}</p>
    </div>
  </div>
</template>
