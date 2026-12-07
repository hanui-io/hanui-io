<script setup lang="ts">
/**
 * 좁은 화면의 Breadcrumb.
 *
 * KRDS는 **767px 이하에서 가운데 항목을 숨긴다**(`_breadcrumb.scss`).
 * 홈과 현재 위치만 남아 한 줄로 유지된다 — 경로가 깊어도 줄바꿈되지 않는다.
 *
 * 숨은 링크도 **Tab 초점은 받는다**는 것이 KRDS 원본의 결함이었다.
 * hanui는 `_hanui-fixes.scss`로 **초점이 들어온 항목만 다시 보이게** 했다.
 * 틀 안을 누르고 Tab을 눌러 보면 감춰져 있던 항목이 나타난다.
 * 기록: docs/project-notes/krds-source-audit.md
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
