<script setup lang="ts">
/**
 * FormField 미리보기 — 문서의 `/components/form-field` 개요에 들어간다.
 *
 * `label`과 컨트롤을 `id`로 잇고, `hint`를 `aria-describedby`로 연결한다.
 * **쓰는 쪽은 id를 적지 않아도 된다** — 생략하면 자동 생성한다.
 *
 * `input.css`를 함께 싣는다. FormField는 틀(`.form-group`)만 갖고 있고
 * 안쪽 입력칸 모양은 `_input.scss`에 있다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/form-field.css';
import '@hanui/vue/styles/input.css';

import { ref } from 'vue';
import { FormField, Input } from '@hanui/vue';

const name = ref('');
</script>

<template>
  <div class="preview-root">
    <FormField label="신청인 성명" hint="주민등록상 이름을 적어주세요." required>
      <Input v-model="name" placeholder="홍길동" />
    </FormField>
  </div>
</template>
