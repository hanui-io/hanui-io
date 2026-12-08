<script setup lang="ts">
/**
 * 버튼 모양 바꾸기 — `button-class`와 `:toggle-icon="false"`.
 * 기본값(`krds-btn small text`)과 나란히 둬 차이를 본다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/drop-menu.css';

import { DropMenu } from '@hanui/vue';

const items = [
  { label: '최신순', active: true },
  { label: '조회순' },
  { label: '이름순' },
];
</script>

<template>
  <div class="preview-root">
    <p class="caption">기본 — krds-btn small text</p>
    <DropMenu label="정렬" :items="items" />

    <p class="caption">button-class 바꾸고 토글 아이콘 끄기</p>
    <DropMenu
      label="정렬"
      :items="items"
      button-class="krds-btn medium secondary"
      :toggle-icon="false"
    />
  </div>
</template>

<style scoped>
.preview-root {
  /* 열린 드롭다운이 틀 밖으로 나가지 않게 아래를 비워 둔다.
     좌우·위 24px은 preview.css의 공통 여백이다. */
  padding-bottom: 240px;
}
/* 미리보기용 설명. KRDS 컴포넌트의 일부가 아니다 */
.caption {
  margin: 0 0 8px;
  font-size: 13px;
  color: #6d7882;
}
.caption:not(:first-child) {
  margin-top: 28px;
}
</style>
