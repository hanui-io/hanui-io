<script setup lang="ts">
/**
 * Input — KRDS `input.krds-input` 래퍼
 *
 * v-model · 크기 · 비밀번호 보기/내용 삭제 버튼을 담당한다.
 * FormField 안에 있으면 id·aria-describedby·aria-invalid·required·disabled를 자동으로 잇는다.
 * 기준: reference/krds-uiux/html/code/text_input*.html, resources/scss/component/_input.scss
 */
import { computed, onBeforeUnmount, ref, useAttrs, watchEffect } from 'vue';
import { useFormField } from '../../composables/useFormField';

export type InputSize = 'small' | 'medium' | 'large' | 'xlarge';
export type InputType = 'text' | 'password' | 'email' | 'tel' | 'url' | 'search' | 'number';

export interface InputProps {
  modelValue?: string;
  type?: InputType;
  /** KRDS 크기. 기본 large (KRDS 기본값) */
  size?: InputSize;
  id?: string;
  name?: string;
  placeholder?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  /** 값이 있을 때 내용 삭제 버튼 표시 (FormField 안에서만 KRDS 위치 스타일이 적용된다) */
  clearable?: boolean;
  /** type=password일 때 비밀번호 보기/가리기 버튼 표시 */
  passwordToggle?: boolean;
}

const props = withDefaults(defineProps<InputProps>(), {
  modelValue: '',
  type: 'text',
  size: 'large',
  id: undefined,
  name: undefined,
  placeholder: undefined,
  disabled: false,
  readonly: false,
  required: false,
  clearable: false,
  passwordToggle: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  clear: [];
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
// **합친다. 고르지 않는다.** `??`로 두면 쓰는 쪽이 직접 준 id가 FormField의
// 도움말·오류 id를 **덮어써서** 화면낭독기가 그것을 더 이상 읽지 않는다.
// Textarea가 처음부터 합치는 쪽이었다 — 셋이 같게 동작해야 한다.
const describedBy = computed(() => {
  const ids = [attrs['aria-describedby'] as string | undefined, field?.describedBy.value];
  return ids.filter(Boolean).join(' ') || undefined;
});
const isInvalid = computed(() => field?.status.value === 'error' || undefined);

// 쓰는 쪽이 직접 준 `aria-invalid`를 합친다. 템플릿에서 이 바인딩이
// `v-bind="attrs"`보다 **뒤에** 오므로, 합치지 않으면 FormField에 오류가
// 없을 때 `undefined`가 쓰는 쪽 값을 **덮어써서 속성이 사라진다**(WCAG 4.1.2).
// 클래스(.is-error)는 FormField의 상태만 따른다 — 그쪽은 KRDS 표시 규칙이다.
type AriaInvalid = boolean | 'true' | 'false' | 'grammar' | 'spelling';
const ariaInvalid = computed<AriaInvalid | undefined>(
  () => isInvalid.value ?? (attrs['aria-invalid'] as AriaInvalid | undefined)
);

const classes = computed(() => ['krds-input', props.size]);

// ---- 비밀번호 보기 ----
const revealed = ref(false);
const showPasswordToggle = computed(() => props.type === 'password' && props.passwordToggle);
const inputType = computed(() =>
  showPasswordToggle.value && revealed.value ? 'text' : props.type
);

// ---- 내용 삭제 ----
const inputRef = ref<HTMLInputElement | null>(null);
const showClear = computed(
  () => props.clearable && !isDisabled.value && !props.readonly && props.modelValue !== ''
);
const clear = () => {
  emit('update:modelValue', '');
  emit('clear');
  inputRef.value?.focus();
};

const hasIconButtons = computed(() => props.clearable || showPasswordToggle.value);

// FormField의 .form-conts에 .btn-ico-wrap / data-delete를 붙이게 한다
watchEffect(() => {
  field?.setIconWrap(hasIconButtons.value, { deletable: props.clearable });
});
onBeforeUnmount(() => field?.setIconWrap(false));

const onInput = (event: Event) => {
  emit('update:modelValue', (event.target as HTMLInputElement).value);
};

defineExpose({
  /** 실제 input 요소 */
  input: inputRef,
  focus: () => inputRef.value?.focus(),
});
</script>

<template>
  <input
    :id="id"
    ref="inputRef"
    v-bind="attrs"
    :class="classes"
    :type="inputType"
    :name="name"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="isDisabled"
    :readonly="readonly"
    :required="isRequired"
    :aria-required="isRequired || undefined"
    :aria-invalid="ariaInvalid"
    :aria-labelledby="labelledBy"
    :aria-describedby="describedBy"
    @input="onInput"
  />
  <template v-if="hasIconButtons">
    <!-- 버튼이 둘이면 KRDS처럼 .btn-group으로 묶는다 -->
    <div v-if="clearable && showPasswordToggle" class="btn-group">
      <button
        v-show="showClear"
        type="button"
        class="krds-btn medium icon pure btn-delete-input"
        :disabled="isDisabled"
        @click="clear"
      >
        <span class="sr-only">내용 삭제</span>
        <i class="svg-icon ico-delete-fill" />
      </button>
      <button
        type="button"
        class="krds-btn medium icon"
        :aria-pressed="revealed"
        :disabled="isDisabled"
        @click="revealed = !revealed"
      >
        <span class="sr-only">{{ revealed ? '입력한 비밀번호 가리기' : '입력한 비밀번호 보기' }}</span>
        <i :class="['svg-icon', revealed ? 'ico-pw-visible-on' : 'ico-pw-visible']" />
      </button>
    </div>
    <button
      v-else-if="clearable"
      v-show="showClear"
      type="button"
      class="krds-btn medium icon pure btn-delete-input"
      :disabled="isDisabled"
      @click="clear"
    >
      <span class="sr-only">내용 삭제</span>
      <i class="svg-icon ico-delete-fill" />
    </button>
    <button
      v-else
      type="button"
      class="krds-btn medium icon"
      :aria-pressed="revealed"
      :disabled="isDisabled"
      @click="revealed = !revealed"
    >
      <span class="sr-only">{{ revealed ? '입력한 비밀번호 가리기' : '입력한 비밀번호 보기' }}</span>
      <i :class="['svg-icon', revealed ? 'ico-pw-visible-on' : 'ico-pw-visible']" />
    </button>
  </template>
</template>
