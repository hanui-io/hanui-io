<script setup lang="ts">
/**
 * Input 미리보기 — 문서의 `/components/input` 개요에 들어간다.
 *
 * `type`은 네이티브 그대로 넘어간다. 모바일에서 **자판이 달라지는 것**이
 * 여기서 제일 큰 차이다 — `tel`은 숫자판, `email`은 `@`가 있는 자판이 뜬다.
 * 글자만 맞으면 되는 게 아니라 입력이 쉬워진다.
 *
 * 기본 크기는 `large`다(KRDS 기본값). `small`은 표 안처럼 자리가 좁을 때만 쓴다.
 *
 * 단독으로 쓸 때는 `aria-label`로 이름을 준다. 실제 폼에서는 FormField로
 * 감싸 레이블을 다는 쪽이 낫다 — 그러면 레이블을 눌러도 입력칸에 초점이 간다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/input.css';

import { ref } from 'vue';
import { Input } from '@hanui/vue';

const name = ref('');
const tel = ref('');
const small = ref('');
</script>

<template>
  <div class="preview-root stack">
    <Input v-model="name" aria-label="이름" placeholder="홍길동" />
    <Input v-model="tel" type="tel" aria-label="연락처" placeholder="010-0000-0000" />
    <Input v-model="small" size="small" aria-label="쪽수" placeholder="small" />
    <Input aria-label="읽기 전용 예시" model-value="자동으로 채워진 값" readonly />
    <Input aria-label="사용 불가 예시" placeholder="disabled" disabled />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
}
</style>
