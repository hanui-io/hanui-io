<script setup lang="ts">
/**
 * DropMenu 개요 — 눌러서 펼치는 KRDS 드롭다운.
 *
 * **아래 여백을 크게 둔다.** 펼쳐지는 패널(`.krds-drop-wrap .drop-menu`)이
 * `position: absolute`라, 열려도 문서 높이가 늘지 않는다. 미리보기 틀은 내용
 * 높이에 맞춰 커지므로 여백이 없으면 펼친 목록이 잘린다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/drop-menu.css';

import { DropMenu } from '@hanui/vue';

const items = [
  { label: '로그인', href: '/login' },
  { label: '회원가입', href: '/signup' },
  { label: '고객센터', href: '/help' },
];
</script>

<template>
  <div class="preview-root">
    <DropMenu label="전체 서비스" :items="items" />
  </div>
</template>

<style scoped>
.preview-root {
  /* 열린 드롭다운이 틀 밖으로 나가지 않게 아래를 비워 둔다.
     좌우·위 24px은 preview.css의 공통 여백이다. */
  padding-bottom: 240px;
}
</style>
