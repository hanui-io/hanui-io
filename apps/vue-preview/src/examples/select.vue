<script setup lang="ts">
/**
 * Select 미리보기 — 문서의 `/components/select` 개요에 들어간다.
 *
 * 네이티브 `<select>`를 그대로 쓴다. 그래서 키보드·화면낭독기·모바일 선택기는
 * **브라우저가 맡는다** — 직접 만든 드롭다운이 늘 놓치는 부분이다.
 *
 * `placeholder`를 주면 맨 앞에 `<option value="">`가 생긴다. `required`면 그
 * 항목은 고를 수 없게 되어, 안내 문구를 남겨 둔 채로는 제출되지 않는다.
 *
 * **단독으로 쓸 때는 `aria-label`로 이름을 준다.** FormField 안이면 레이블이
 * 이름이 되므로 적지 않아도 된다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/select.css';

import { ref } from 'vue';
import { Select } from '@hanui/vue';

const sido = ref('');
const options = [
  { value: 'seoul', label: '서울특별시' },
  { value: 'busan', label: '부산광역시' },
  { value: 'sejong', label: '세종특별자치시' },
  { value: 'jeju', label: '제주특별자치도' },
  { value: 'dokdo', label: '울릉군 (접수 마감)', disabled: true },
];
</script>

<template>
  <div class="preview-root">
    <Select
      v-model="sido"
      aria-label="시·도"
      placeholder="시·도를 고르세요"
      :options="options"
      required
    />
    <p class="state">
      고른 값 <b>{{ sido || '(없음)' }}</b>
    </p>
  </div>
</template>

<style scoped>
.state {
  margin: 1.6rem 0 0;
  font-size: 1.5rem;
}
</style>
