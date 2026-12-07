<script setup lang="ts">
/**
 * Button 미리보기 — 문서의 `/components/button` 개요에 들어간다.
 *
 * KRDS 계층 다섯을 한 줄에 늘어놓는다. **기본 크기는 `large`다**(KRDS 기본값).
 * 작게 쓰려면 매번 `size`를 준다 — 여기서 줄이지 않는 이유는, 기본값이
 * 무엇인지가 먼저 보여야 하기 때문이다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/button.css';

import { Button } from '@hanui/vue';
</script>

<template>
  <div class="preview-root row">
    <Button>신청하기</Button>
    <Button variant="secondary">임시저장</Button>
    <Button variant="tertiary">취소</Button>
    <Button variant="text">더보기</Button>
    <Button variant="link" href="#none">관련 서식 내려받기</Button>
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
