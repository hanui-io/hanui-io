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
 * FormField 안에 있으면 **disabled만** 잇는다. id·required·`aria-describedby`는
 * 잇지 않는다 — 체크박스는 보통 그룹으로 쓰이기 때문이다. 셋 다 "항목 하나"를 가리키는
 * 값이라 그룹에 내려보내면 각각 중복 id·전부 필수·같은 문구 반복이 된다.
 * 자세한 사유는 아래 `id`·`isRequired`의 주석. 그룹 설명과 name은 CheckArea가 맡는다.
 *
 * 기준: reference/krds-uiux/html/code/checkbox.html, checkbox_size.html, checkbox_chip.html,
 *       resources/scss/component/_form_check.scss
 */
import { computed, inject, ref, useId, useSlots } from 'vue';
import { useFormField } from '../../composables/useFormField';
import { CHECK_AREA_KEY } from '../CheckArea/check-area';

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
const area = inject(CHECK_AREA_KEY, undefined);
const autoId = useId();

/**
 * **FormField의 id를 가져오지 않는다.** 전에는 `props.id ?? field?.id.value ?? autoId`였는데,
 * 체크박스는 거의 언제나 여럿이 한 FormField 안에 들어간다 — 그러면 **항목 전부가 같은 id를
 * 갖고**, 문서에 중복 id가 생기고, 각자의 `<label for>`가 전부 첫 항목을 가리킨다.
 * 두 번째 레이블을 눌러도 첫 번째가 켜졌다. Radio가 처음부터 `props.id ?? autoId`였다
 * (`Radio.vue`의 같은 자리) — 셋이 같게 동작해야 한다.
 *
 * FormField의 `<label for>`가 갈 곳을 잃는 것은 Radio도 마찬가지이고, 묶음에는
 * FormField가 아니라 CheckArea(`<fieldset><legend>`)를 쓰라는 것이 이 라이브러리의 안내다.
 */
const id = computed(() => props.id ?? autoId);

/** CheckArea에 한 번 적은 name을 받는다. KRDS checkbox.html도 네 항목이 `name="chk_1"`을 공유한다 */
const groupName = computed(() => props.name ?? area?.name.value);

const isDisabled = computed(() => props.disabled || !!field?.disabled.value);

/**
 * **FormField의 required를 가져오지 않는다.** 체크박스에서 `required`는 "이 항목 하나가
 * 반드시 켜져야 한다"는 뜻이다(라디오처럼 그룹 단위가 아니다). FormField가 required일 때
 * 안쪽 항목마다 붙이면 브라우저가 **전부 체크하라고 막는다.** 묶음의 필수 여부는
 * 사람이 판단할 일이라 항목에 자동으로 내리지 않는다 — `aria-describedby`를 잇지 않는
 * 위 설명과 같은 이유다.
 */
const isRequired = computed(() => props.required);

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
      :name="groupName"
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
