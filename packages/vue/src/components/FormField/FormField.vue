<script setup lang="ts">
/**
 * FormField — KRDS `.form-group` 래퍼
 *
 * label · 상태(.is-error/.is-success/.is-information) · 힌트/상태 메시지를 담당하고,
 * 안쪽 컨트롤(Input, Textarea, Select…)에 id·aria-describedby·required·disabled를 provide한다.
 * 기준: reference/krds-uiux/html/code/text_input*.html, resources/scss/component/_form_layout.scss
 */
import { computed, ref, toRef, useId } from 'vue';
import { provideFormField, type FormFieldStatus } from '../../composables/useFormField';

export interface FormFieldProps {
  /** 레이블. `.form-tit > label`로 렌더된다 */
  label: string;
  /** 컨트롤 id. 생략하면 자동 생성 */
  id?: string;
  /** 도움말 (`.form-hint`) */
  hint?: string;
  /** 상태. 컨트롤 래퍼에 `.is-*`가 붙고 `message`가 상태 메시지로 렌더된다 */
  status?: FormFieldStatus;
  /** 상태 메시지 (`.form-hint-invalid` 등). status가 있을 때만 표시 */
  message?: string;
  required?: boolean;
  disabled?: boolean;
}

const props = withDefaults(defineProps<FormFieldProps>(), {
  id: undefined,
  hint: undefined,
  status: undefined,
  message: undefined,
  required: false,
  disabled: false,
});

const generatedId = useId();
const id = computed(() => props.id ?? `hanui-field-${generatedId}`);
const hintId = computed(() => `${id.value}-hint`);
const messageId = computed(() => `${id.value}-message`);

// 컨트롤이 자기 id를 가지면 레이블은 그쪽을 가리켜야 한다. 도움말·메시지 id는
// 위의 `id`에 그대로 매달아 둔다 — `<p :id="hintId">`와 컨트롤의 aria-describedby가
// 같은 값을 봐야 하고, 컨트롤 id가 바뀐다고 그 둘이 따라 움직이면 안 된다.
const controlId = ref<string>();
const labelFor = computed(() => controlId.value ?? id.value);

// 레이블 자신의 id. 서버가 뽑는 첫 HTML에서는 위의 `labelFor`가 아직 자동 id를
// 가리키므로(슬롯보다 레이블이 먼저 그려진다) 컨트롤에 **이름이 없다**.
// 컨트롤이 자기 id를 가진 경우에 한해 `aria-labelledby`로 이 id를 가리키게 해서
// 이름만은 처음부터 서게 한다. 레이블 클릭(for/id)은 물을 준 뒤에 맞춰진다.
const labelId = computed(() => `${id.value}-label`);

const showMessage = computed(() => !!props.status && !!props.message);

const describedBy = computed(() => {
  const ids: string[] = [];
  if (props.hint) ids.push(hintId.value);
  if (showMessage.value) ids.push(messageId.value);
  return ids.length ? ids.join(' ') : undefined;
});

const messageClass = computed(() => {
  switch (props.status) {
    case 'error':
      return 'form-hint-invalid';
    case 'success':
      return 'form-hint-success';
    case 'information':
      return 'form-hint-information';
    default:
      return undefined;
  }
});

const iconWrap = ref(false);
const deletable = ref(false);

const contsClass = computed(() => [
  'form-conts',
  {
    'is-error': props.status === 'error',
    'is-success': props.status === 'success',
    'is-information': props.status === 'information',
    'btn-ico-wrap': iconWrap.value,
  },
]);

provideFormField({
  id,
  labelId,
  setControlId: (value) => {
    controlId.value = value;
  },
  describedBy,
  status: toRef(props, 'status'),
  required: toRef(props, 'required'),
  disabled: toRef(props, 'disabled'),
  setIconWrap: (value, options) => {
    iconWrap.value = value;
    deletable.value = !!options?.deletable;
  },
});
</script>

<template>
  <div class="form-group">
    <div class="form-tit">
      <!-- 필수 표시는 눈으로 보이게(WCAG 3.3.2). 화면낭독기는 컨트롤의 aria-required로 듣으므로 중복 낭독을 피해 숨긴다 -->
      <label :id="labelId" :for="labelFor">{{ label }}<span v-if="required" class="hanui-required" aria-hidden="true"> (필수)</span></label>
    </div>
    <div :class="contsClass" :data-delete="deletable ? 'true' : undefined">
      <slot />
    </div>
    <p v-if="hint" :id="hintId" class="form-hint">{{ hint }}</p>
    <p
      v-if="showMessage"
      :id="messageId"
      :class="messageClass"
      :role="status === 'error' ? 'alert' : undefined"
    >
      {{ message }}
    </p>
  </div>
</template>
