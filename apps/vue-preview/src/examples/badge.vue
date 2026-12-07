<script setup lang="ts">
/**
 * Badge 미리보기 — 문서의 `/components/badge` 개요에 들어간다.
 *
 * JS 동작이 없는 순수 마크업이다. 세 가지 꼴(`outline`·`bg`·`bg-light`)을
 * 한 줄에 늘어놓아 차이를 바로 보게 한다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/badge.css';

import { Badge } from '@hanui/vue';
</script>

<template>
  <div class="preview-root row">
    <Badge variant="bg">접수중</Badge>
    <Badge variant="bg-light" color="success">완료</Badge>
    <Badge variant="outline" color="danger">마감</Badge>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.8rem;
}
</style>
