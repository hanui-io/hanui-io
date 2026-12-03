<script setup lang="ts">
/**
 * 화면에 글자를 함께 — 기본 슬롯을 주면 `sr-only` 문구를 **생략한다.**
 *
 * KRDS 원본은 둘을 같이 넣어 스크린리더가 "로딩 중 Loading data.."로 두 번
 * 읽는다(`spinner.html`). 슬롯을 주면 그 글자가 이미 `role="status"` 안에
 * 있으므로 sr-only가 중복이 된다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/spinner.css';

import { Spinner } from '@hanui/vue';
</script>

<template>
  <div class="preview-root">
    <Spinner>통계를 불러오는 중입니다</Spinner>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
</style>
