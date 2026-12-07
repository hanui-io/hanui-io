<script setup lang="ts">
/**
 * 상태 메시지가 붙은 FormField.
 *
 * `status`를 주면 컨트롤 래퍼에 `.is-*`가 붙고 `message`가 그 상태의 문구로
 * 렌더된다. **색만으로 알리지 않는다** — 오류든 성공이든 글로도 말한다
 * (WCAG 1.4.1 색에 의존하지 않기).
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/form-field.css';
import '@hanui/vue/styles/input.css';

import { ref } from 'vue';
import { FormField, Input } from '@hanui/vue';

const wrong = ref('hong@');
const right = ref('hong@korea.kr');
</script>

<template>
  <div class="preview-root stack">
    <FormField
      label="이메일"
      status="error"
      message="@ 뒤에 도메인을 적어주세요. 예: hong@korea.kr"
    >
      <Input v-model="wrong" type="email" />
    </FormField>

    <FormField label="이메일" status="success" message="쓸 수 있는 주소입니다.">
      <Input v-model="right" type="email" />
    </FormField>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
}
</style>
