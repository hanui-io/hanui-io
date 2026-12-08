<script setup lang="ts">
/**
 * Select — KRDS `select.krds-form-select` / `select.krds-form-select-sort` 래퍼
 *
 * 네이티브 select를 그대로 쓰므로 키보드·스크린리더 동작은 브라우저가 담당한다.
 * 이 컴포넌트는 v-model · 크기 · completed/is-error 클래스 · FormField 연결만 담당한다.
 * FormField 없이 단독으로 쓸 때는 aria-label 로 이름을 준다 (title 만으로는 부족하다).
 * option마다 selected를 붙여 서버 렌더링(SSR) HTML에도 선택 상태가 들어가게 한다
 * (select의 value는 DOM 속성이라 HTML에 남지 않아, JS 실행 전에는 첫 option이 선택돼 보인다).
 * 기준: reference/krds-uiux/html/code/select*.html, resources/scss/component/_select.scss
 */
import { computed, onBeforeUnmount, ref, useAttrs, watchEffect } from 'vue';
import { useFormField } from '../../composables/useFormField';

export type SelectSize = 'small' | 'medium' | 'large';
export type SelectVariant = 'default' | 'sort';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  modelValue?: string;
  /** 옵션 목록. 대신 default 슬롯에 `<option>`을 직접 넣어도 된다 */
  options?: SelectOption[];
  /** 첫 번째에 `<option value="">`로 렌더되는 안내 문구 (예: "선택"). required면 선택 불가 */
  placeholder?: string;
  /** default: 폼용 `.krds-form-select` (기본 large) / sort: 목록 정렬용 `.krds-form-select-sort` (기본 medium, 테두리 없음) */
  variant?: SelectVariant;
  size?: SelectSize;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
}

const props = withDefaults(defineProps<SelectProps>(), {
  modelValue: '',
  options: undefined,
  placeholder: undefined,
  variant: 'default',
  size: undefined,
  id: undefined,
  name: undefined,
  disabled: false,
  required: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

defineOptions({ inheritAttrs: false });
const attrs = useAttrs();

const field = useFormField();

const id = computed(() => props.id ?? field?.id.value);

// 레이블이 이 컨트롤을 가리키게 한다. 쓰는 쪽이 `id="email"`처럼 직접 준 경우
// 알리지 않으면 `label[for]`가 FormField의 자동 id를 가리켜 **연결이 끊긴다**
// (`input.labels.length === 0`). 사유는 useFormField.ts
//
// **SSR 한계.** FormField는 `<label>`을 슬롯보다 **먼저** 그리므로, 서버가 뽑는
// 첫 HTML의 `for`는 아직 자동 id다. 물을 준 뒤(hydration)에 바로잡히지만, 그
// 사이의 HTML은 틀려 있다. SSR에서도 처음부터 맞추려면 **id를 FormField에**
// 주면 된다 — `<FormField id="email" label="이메일"><Input /></FormField>`.
if (field) {
  watchEffect(() => field.setControlId(id.value));
  onBeforeUnmount(() => field.setControlId(undefined));
}

// 컨트롤이 자기 id를 가진 경우에만 레이블을 `aria-labelledby`로도 가리킨다.
// 그 경우 서버가 뽑는 첫 HTML의 `label[for]`가 아직 FormField의 자동 id라
// **이름이 없는 컨트롤**이 되기 때문이다(FormField.vue의 labelId 주석).
// 쓰는 쪽이 이름을 직접 준 경우에는 건드리지 않는다.
const labelledBy = computed(() =>
  field && props.id && !attrs['aria-label'] && !attrs['aria-labelledby']
    ? field.labelId.value
    : undefined
);
const isDisabled = computed(() => props.disabled || !!field?.disabled.value);
const isRequired = computed(() => props.required || !!field?.required.value);
const isInvalid = computed(() => field?.status.value === 'error' || undefined);

// 쓰는 쪽이 직접 준 `aria-invalid`를 합친다. 템플릿에서 이 바인딩이
// `v-bind="attrs"`보다 **뒤에** 오므로, 합치지 않으면 FormField에 오류가
// 없을 때 `undefined`가 쓰는 쪽 값을 **덮어써서 속성이 사라진다**(WCAG 4.1.2).
// 클래스(.is-error)는 FormField의 상태만 따른다 — 그쪽은 KRDS 표시 규칙이다.
type AriaInvalid = boolean | 'true' | 'false' | 'grammar' | 'spelling';
const ariaInvalid = computed<AriaInvalid | undefined>(
  () => isInvalid.value ?? (attrs['aria-invalid'] as AriaInvalid | undefined)
);
// 합친다. 고르지 않는다 — Input.vue의 같은 자리 주석 참고
const describedBy = computed(() => {
  const ids = [attrs['aria-describedby'] as string | undefined, field?.describedBy.value];
  return ids.filter(Boolean).join(' ') || undefined;
});

// KRDS 기본 크기: 폼용은 large, 정렬용은 medium (CSS 기본값과 같으므로 클래스는 지정했을 때만 붙인다)
const classes = computed(() => [
  props.variant === 'sort' ? 'krds-form-select-sort' : 'krds-form-select',
  props.size,
  {
    // 값이 선택된 상태 (KRDS "선택완료" 색). 안내 문구(placeholder) 옵션이 없으면 보이는 옵션은 늘 실제 선택지(예: 값이 빈 "전체")이므로 선택된 상태로 본다
    completed: props.variant === 'default' && (props.modelValue !== '' || props.placeholder === undefined),
    'is-error': props.variant === 'default' && isInvalid.value,
  },
]);

const selectRef = ref<HTMLSelectElement | null>(null);

const onChange = (event: Event) => {
  emit('update:modelValue', (event.target as HTMLSelectElement).value);
};

defineExpose({
  /** 실제 select 요소 */
  select: selectRef,
  focus: () => selectRef.value?.focus(),
});
</script>

<template>
  <select
    :id="id"
    ref="selectRef"
    v-bind="attrs"
    :class="classes"
    :name="name"
    :value="modelValue"
    :disabled="isDisabled"
    :required="isRequired"
    :aria-required="isRequired || undefined"
    :aria-invalid="ariaInvalid"
    :aria-labelledby="labelledBy"
    :aria-describedby="describedBy"
    @change="onChange"
  >
    <option
      v-if="placeholder !== undefined"
      value=""
      :disabled="isRequired"
      :selected="modelValue === ''"
    >
      {{ placeholder }}
    </option>
    <template v-if="options">
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :disabled="option.disabled"
        :selected="option.value === modelValue"
      >
        {{ option.label }}
      </option>
    </template>
    <slot />
  </select>
</template>
