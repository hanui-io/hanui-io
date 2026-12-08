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
  /* 열린 드롭다운이 틀 밖으로 나가지 않게 아래를 비워 둔다.
     좌우·위 24px은 preview.css의 공통 여백이다. */
  padding-bottom: 260px;
}
</style>
