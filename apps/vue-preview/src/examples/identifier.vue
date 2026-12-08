<script setup lang="ts">
/**
 * Identifier 미리보기 — 문서의 `/components/identifier` 개요에 들어간다.
 *
 * JS 동작이 없는 순수 마크업이다. 로고는 `<img>`가 아니라 KRDS CSS의
 * **배경 이미지**라서, `base.css` 없이 `identifier.css`만 실으면 로고 자리가
 * 빈 칸이 된다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/identifier.css';

import { Identifier } from '@hanui/vue';
</script>

<template>
  <div class="preview-root">
    <Identifier text="이 누리집은 대한민국 공식 전자정부 누리집입니다." />
  </div>
</template>
