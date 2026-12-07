<script setup lang="ts">
/**
 * 목록 정렬용 (`variant="sort"`).
 *
 * 테두리가 없고 기본 크기가 medium이다. 게시판 머리에 "최신순 / 조회순"처럼
 * **목록을 다시 그리는 선택**에 쓴다. 폼에 담겨 제출되는 값이 아니다.
 *
 * `completed` 클래스(선택완료 색)는 이 변형에 붙지 않는다 — 정렬 선택은 늘
 * 무언가가 골라져 있어서, 고른 것과 안 고른 것을 색으로 가를 일이 없다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/select.css';

import { ref } from 'vue';
import { Select } from '@hanui/vue';

const sort = ref('latest');
</script>

<template>
  <div class="preview-root bar">
    <p class="total">전체 <b>128</b>건</p>
    <Select
      v-model="sort"
      variant="sort"
      aria-label="목록 정렬 기준"
      :options="[
        { value: 'latest', label: '최신순' },
        { value: 'views', label: '조회순' },
        { value: 'title', label: '제목순' },
      ]"
    />
  </div>
</template>

<style scoped>
.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
}
.total {
  margin: 0;
  font-size: 1.5rem;
}
</style>
