<script setup lang="ts">
/**
 * 단계 표시기 — 민원 신청 흐름.
 *
 * 완료한 단계에는 보조기술용 '완료' 안내가, 현재 단계에는 `aria-current="step"`이
 * 붙는다. 원본에는 둘 다 없다 — 체크 아이콘이 CSS 배경이라 끝난 단계인지 알 수 없었다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/step-indicator.css';

import { ref } from 'vue';
import { StepIndicator } from '@hanui/vue';

const items = [
  { label: '유의 사항 확인' },
  { label: '신청인 정보' },
  { label: '이사 전 살던 곳' },
  { label: '이사 온 곳' },
  { label: '신청 내용 확인' },
];
const current = ref(3);
</script>

<template>
  <div class="preview-root">
    <StepIndicator
      :items="items"
      :current="current"
      label="전입신고 진행 단계"
    />
    <p>
      <button type="button" @click="current = Math.max(1, current - 1)">
        이전 단계
      </button>
      <button type="button" @click="current = Math.min(5, current + 1)">
        다음 단계
      </button>
    </p>
  </div>
</template>
