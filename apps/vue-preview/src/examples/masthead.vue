<script setup lang="ts">
/**
 * Masthead 미리보기 — 문서의 `/components/masthead` 개요에 들어간다.
 *
 * JS 동작이 없는 순수 마크업이다. 왼쪽 태극기는 `<img>`가 아니라
 * `.nuri-txt::before`의 CSS 아이콘이다(`_masthead.scss`) — 그래서
 * `base.css`(아이콘 세트)가 없으면 글자만 나온다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/masthead.css';

import { Masthead } from '@hanui/vue';
</script>

<template>
  <!-- 여백을 주지 않는다. 이 띠는 화면 맨 위에 가장자리까지 붙는 것이 맞다. -->
  <div class="preview-root">
    <Masthead />
  </div>
</template>

<style scoped>
.preview-root {
  padding: 0;
}
</style>
