<script setup lang="ts">
/**
 * Radio — KRDS `.krds-form-check > input[type=radio] + label` 래퍼
 *
 * 마크업은 Checkbox와 **완전히 같다** — KRDS 원본에서도 `type`만 다르다
 * (checkbox.html과 radio_button.html의 클래스 구성이 동일).
 *
 * 보통 모양은 순수 CSS지만 **chip은 다르다.** chip의 포커스 테두리는
 * `.krds-form-chip.focus` 에만 걸려 있고(`_form_chip.scss:168`), 그 클래스는
 * 원본 `ui-script.js`의 `formChipFocus()`가 붙인다. 그래서 chip일 때만
 * 포커스 상태를 들고 클래스를 붙인다.
 *
 * v-model은 고른 값 하나다. `value`가 그 값이 된다.
 *
 * **`name`은 라디오 그룹을 묶는 유일한 수단이다.** 같은 그룹의 Radio는 같은 name을
 * 써야 키보드 방향키가 그룹 안에서만 돌고, 하나만 선택된다. CheckArea 안에 두면
 * CheckArea가 name을 내려주므로 각 Radio에 적지 않아도 된다.
 *
 * 기준: reference/krds-uiux/html/code/radio_button.html, radio_size.html, radio_chip.html,
 *       resources/scss/component/_form_check.scss
 */
import { computed, inject, ref, useId, useSlots } from 'vue';
import { useFormField } from '../../composables/useFormField';
import { CHECK_AREA_KEY } from '../CheckArea/check-area';

export type RadioSize = 'medium' | 'large';

export interface RadioProps {
  /** 그룹에서 고른 값 */
  modelValue?: unknown;
  /** 이 항목의 값 */
  value?: unknown;
  label?: string;
  /** 레이블 아래 부가 설명 (`.krds-form-check-cnt > .krds-form-check-p`) */
  description?: string;
  size?: RadioSize;
  /** 버튼처럼 생긴 선택 (`.krds-form-chip`) */
  chip?: boolean;
  id?: string;
  /** 그룹 이름. CheckArea 안에서는 생략할 수 있다 */
  name?: string;
  disabled?: boolean;
  required?: boolean;
}

const props = withDefaults(defineProps<RadioProps>(), {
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
  'update:modelValue': [value: unknown];
  change: [event: Event];
}>();

const slots = useSlots();
const field = useFormField();
const area = inject(CHECK_AREA_KEY, undefined);
const autoId = useId();

const id = computed(() => props.id ?? autoId);
const groupName = computed(() => props.name ?? area?.name.value ?? field?.id.value);
const isDisabled = computed(() => props.disabled || !!field?.disabled.value);
const isRequired = computed(() => props.required || !!field?.required.value);

const checked = computed(() => props.modelValue === props.value);

const onChange = (event: Event) => {
  emit('update:modelValue', props.value);
  emit('change', event);
};

if (import.meta.env.DEV) {
  if (!props.label && !slots.default) {
    console.warn('[hanui] Radio: label 또는 기본 슬롯이 없어 이름을 읽을 수 없습니다.');
  }
  if (!groupName.value) {
    console.warn(
      '[hanui] Radio: name이 없습니다. 같은 그룹끼리 묶이지 않아 방향키 이동과 ' +
        '단일 선택이 동작하지 않습니다. name을 주거나 CheckArea로 감싸세요.'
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
      type="radio"
      :class="chip ? 'radio' : undefined"
      :name="groupName"
      :value="value"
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
