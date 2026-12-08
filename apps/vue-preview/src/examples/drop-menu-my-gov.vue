<script setup lang="ts">
/** 나의 GOV 메뉴 — `wrap-class`로 KRDS 래퍼 클래스를 바꾼다. */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/drop-menu.css';

import { DropMenu } from '@hanui/vue';

const items = [
  { label: '나의 신청내역', href: '/my/applications' },
  { label: '알림 설정', href: '/my/notifications' },
  { label: '회원정보 수정', href: '/my/profile' },
];
</script>

<template>
  <div class="preview-root">
    <DropMenu label="나의 GOV" :items="items" wrap-class="my-drop" />
  </div>
</template>

<style scoped>
.preview-root {
  /* 열린 드롭다운이 틀 밖으로 나가지 않게 아래를 비워 둔다.
     좌우·위 24px은 preview.css의 공통 여백이다. */
  padding-bottom: 240px;
}
</style>
