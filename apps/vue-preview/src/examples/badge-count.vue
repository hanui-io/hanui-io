<script setup lang="ts">
/**
 * 숫자형·점형 Badge.
 *
 * 둘 다 **색과 숫자만으로는 뜻이 전해지지 않는다.** 그래서 `label`로
 * 화면낭독기용 설명을 반드시 붙인다 — 없으면 "12"나 아무것도 읽히지 않는다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/badge.css';

import { Badge } from '@hanui/vue';
</script>

<template>
  <div class="preview-root row">
    <Badge :count="12" label="읽지 않은 알림" />
    <Badge :count="1200" label="읽지 않은 쪽지" />
    <Badge dot color="danger" label="새 글" />
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.6rem;
}
</style>
