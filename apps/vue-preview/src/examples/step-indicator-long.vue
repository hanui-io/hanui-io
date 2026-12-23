<script setup lang="ts">
/**
 * 긴 단계명 — 공공기관 민원 단계명은 길다.
 *
 * 원본은 `.step-tit`에 `white-space: nowrap`이 걸려 있어 768px에서 내용이
 * 컨테이너를 849px/720px로 넘고 **문서 전체에 가로 스크롤이 생겼다**(실측).
 * 1023px 이하에서 줄바꿈을 허용해 막았다. 창을 좁혀 보면 보인다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/step-indicator.css';

import { StepIndicator } from '@hanui/vue';

const items = [
  { label: '유의 사항 및 구비서류 확인' },
  { label: '신청인 기본 정보 입력' },
  { label: '이사 전 살던 곳 주소 확인' },
  { label: '이사 온 곳 주소 입력' },
  { label: '신청 내용 확인 및 제출' },
];
</script>

<template>
  <div class="preview-root">
    <StepIndicator :items="items" :current="3" label="전입신고 진행 단계" />
  </div>
</template>
