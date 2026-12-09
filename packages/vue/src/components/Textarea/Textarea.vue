<script setup lang="ts">
/**
 * Textarea — KRDS `textarea.krds-input` 래퍼
 *
 * v-model · 글자수 카운트(`.textarea-count`)를 담당한다.
 * 높이는 KRDS CSS가 고정(14.4rem)하므로 rows는 효과가 없다.
 * FormField 안에 있으면 id·aria-describedby·aria-invalid·required·disabled를 자동으로 잇는다.
 * 기준: reference/krds-uiux/html/code/textarea.html, resources/scss/component/_input.scss
 */
import { computed, onBeforeUnmount, ref, useAttrs, useId, watchEffect } from 'vue';
import { useFormField } from '../../composables/useFormField';

export interface TextareaProps {
  modelValue?: string;
  id?: string;
  name?: string;
  placeholder?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  /** 최대 글자수. 지정하면 KRDS `.textarea-count`(현재/최대)를 표시한다 */
  maxlength?: number;
}

const props = withDefaults(defineProps<TextareaProps>(), {
  modelValue: '',
  id: undefined,
  name: undefined,
  placeholder: undefined,
  disabled: false,
  readonly: false,
  required: false,
  maxlength: undefined,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

defineOptions({ inheritAttrs: false });
const attrs = useAttrs();

const field = useFormField();

const generatedId = useId();
const id = computed(() => props.id ?? field?.id.value ?? `hanui-textarea-${generatedId}`);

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
const countId = computed(() => `${id.value}-count`);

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

const showCount = computed(() => props.maxlength !== undefined);
const length = computed(() => Array.from(props.modelValue).length);

const describedBy = computed(() => {
  const ids = [attrs['aria-describedby'] as string | undefined, field?.describedBy.value];
  if (showCount.value) ids.push(countId.value);
  const joined = ids.filter(Boolean).join(' ');
  return joined || undefined;
});

const textareaRef = ref<HTMLTextAreaElement | null>(null);

const onInput = (event: Event) => {
  emit('update:modelValue', (event.target as HTMLTextAreaElement).value);
};

defineExpose({
  /** 실제 textarea 요소 */
  textarea: textareaRef,
  focus: () => textareaRef.value?.focus(),
});
</script>

<template>
  <div class="textarea-wrap">
    <textarea
      :id="id"
      ref="textareaRef"
      v-bind="attrs"
      class="krds-input"
      :name="name"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="isDisabled"
      :readonly="readonly"
      :required="isRequired"
      :maxlength="maxlength"
      :aria-required="isRequired || undefined"
      :aria-invalid="ariaInvalid"
      :aria-labelledby="labelledBy"
      :aria-describedby="describedBy"
      @input="onInput"
    />
    <p v-if="showCount" :id="countId" class="textarea-count">
      <span class="count-now">{{ length }}</span><span class="count-total">/{{ maxlength }}</span>
    </p>
  </div>
</template>
