<script setup lang="ts">
/**
 * Breadcrumb 미리보기 — 문서의 `/components/breadcrumb` 개요에 들어간다.
 *
 * JS 동작이 없는 순수 마크업이다. 좁은 화면에서 가운데 항목이 접히는 것도
 * CSS가 한다(`max-width: 767px`) — `width`를 준 미리보기로 아래에서 보여준다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/breadcrumb.css';

import { Breadcrumb } from '@hanui/vue';

const items = [
  { label: '홈', href: '/' },
  { label: '민원·서비스', href: '/civil' },
  { label: '증명서 발급', href: '/civil/certificate' },
  { label: '주민등록등본' },
];
</script>

<template>
  <div class="preview-root">
    <Breadcrumb :items="items" />
  </div>
</template>
