<script setup lang="ts">
/** 목록 위아래에 내용 넣기 — `top`·`bottom` 슬롯. */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/drop-menu.css';

import { DropMenu } from '@hanui/vue';

const items = [
  { label: '나의 신청내역', href: '/my/applications' },
  { label: '알림 설정', href: '/my/notifications' },
];
</script>

<template>
  <div class="preview-root">
    <DropMenu label="나의 GOV" :items="items">
      <template #top>
        <p class="drop-title">홍길동님</p>
      </template>
      <template #bottom>
        <button type="button" class="krds-btn small text">로그아웃</button>
      </template>
    </DropMenu>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px 24px 260px;
}
</style>
