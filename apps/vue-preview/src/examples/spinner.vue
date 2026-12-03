<script setup lang="ts">
/**
 * Spinner 미리보기 — 문서의 `/components/spinner` 개요에 들어간다.
 *
 * 화면에는 회전하는 원만 보인다. 글자는 `sr-only`로 스크린리더만 읽는다
 * (기본값 "로딩 중"). 원 자체는 `.krds-spinner::before`의 CSS 애니메이션이다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/spinner.css';

import { Spinner } from '@hanui/vue';
</script>

<template>
  <div class="preview-root">
    <Spinner />
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
</style>
